/**
 * Runs scripts/cws-upload.sh against a local stand-in for Google's token
 * endpoint and the Chrome Web Store V2 API. This checks the script's request
 * sequence and error handling. It does not prove the real API accepts it.
 */
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, before, beforeEach, test } from "node:test";
import { fileURLToPath } from "node:url";

const script = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "scripts", "cws-upload.sh");
const ZIP = Buffer.from("PK\u0003\u0004 pretend zip \u0000\u0001\u0002 bytes");

interface Seen {
  method: string;
  url: string;
  auth: string | undefined;
  body: Buffer;
}
let server: Server;
let base = "";
let dir = "";
let zip = "";
let seen: Seen[] = [];
/** Replies keyed by "METHOD path"; an array is consumed one reply per request. */
let replies: Record<string, [number, unknown] | [number, unknown][]> = {};

before(async () => {
  dir = await mkdtemp(join(tmpdir(), "bumbo-cws-"));
  zip = join(dir, "ext.zip");
  await writeFile(zip, ZIP);
  server = createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on("data", (c: Buffer) => chunks.push(c));
    req.on("end", () => {
      seen.push({ method: req.method ?? "", url: req.url ?? "", auth: req.headers.authorization, body: Buffer.concat(chunks) });
      const entry = replies[`${req.method} ${req.url}`];
      const reply = Array.isArray(entry?.[0]) ? (entry as [number, unknown][]).shift() : (entry as [number, unknown] | undefined);
      const [status, body] = reply ?? [404, { error: "no such route in the stand-in" }];
      res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
    });
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
after(async () => {
  server.close();
  await rm(dir, { recursive: true, force: true });
});
beforeEach(() => {
  seen = [];
  replies = { "POST /token": [200, { access_token: "tok-123", expires_in: 3600 }] };
});

const ITEM = "publishers/pub-1/items/ext-abc";
const CREDS = { CWS_CLIENT_ID: "cid", CWS_CLIENT_SECRET: "csecret", CWS_REFRESH_TOKEN: "rtoken", CWS_PUBLISHER_ID: "pub-1", CWS_EXTENSION_ID: "ext-abc" };

function run(env: Record<string, string>): Promise<{ code: number; out: string }> {
  return new Promise((resolve) => {
    execFile(
      "bash",
      [script, zip],
      { env: { PATH: process.env.PATH ?? "", NO_PROXY: "127.0.0.1", CWS_TOKEN_URL: `${base}/token`, CWS_API_BASE: base, CWS_POLL_SECONDS: "0", ...env } },
      (err, stdout, stderr) => resolve({ code: err ? ((err as { code?: number }).code ?? 1) : 0, out: stdout + stderr }),
    );
  });
}

test("skips with a notice and exit 0 when credentials are missing, contacting nothing", async () => {
  const { CWS_REFRESH_TOKEN: _omit, ...partial } = CREDS;
  const r = await run(partial);
  assert.equal(r.code, 0);
  assert.match(r.out, /::notice::Skipping the Chrome Web Store upload; not set: CWS_REFRESH_TOKEN/);
  assert.equal(seen.length, 0);
});

test("uploads the exact zip bytes with the bearer token and stops at a draft by default", async () => {
  replies[`POST /upload/v2/${ITEM}:upload`] = [200, { uploadState: "SUCCEEDED" }];
  const r = await run(CREDS);
  assert.equal(r.code, 0, r.out);
  assert.deepEqual(seen.map((s) => `${s.method} ${s.url}`), ["POST /token", `POST /upload/v2/${ITEM}:upload`]);
  const form = new URLSearchParams(seen[0]!.body.toString());
  assert.deepEqual(Object.fromEntries(form), { client_id: "cid", client_secret: "csecret", refresh_token: "rtoken", grant_type: "refresh_token" });
  assert.equal(seen[1]!.auth, "Bearer tok-123");
  assert.ok(seen[1]!.body.equals(ZIP), "the uploaded body is the zip, byte for byte");
  assert.match(r.out, /as a draft/);
  for (const secret of ["csecret", "rtoken"]) assert.ok(!r.out.includes(secret), "credentials are not echoed");
});

test("polls while the upload is in progress, then publishes when CWS_PUBLISH=true", async () => {
  replies[`POST /upload/v2/${ITEM}:upload`] = [200, { uploadState: "IN_PROGRESS" }];
  replies[`GET /v2/${ITEM}:fetchStatus`] = [
    [200, { lastAsyncUploadState: "IN_PROGRESS" }],
    [200, { lastAsyncUploadState: "SUCCEEDED" }],
  ];
  replies[`POST /v2/${ITEM}:publish`] = [200, { state: "PENDING_REVIEW" }];
  const r = await run({ ...CREDS, CWS_PUBLISH: "true" });
  assert.equal(r.code, 0, r.out);
  assert.deepEqual(seen.map((s) => `${s.method} ${s.url}`), [
    "POST /token",
    `POST /upload/v2/${ITEM}:upload`,
    `GET /v2/${ITEM}:fetchStatus`,
    `GET /v2/${ITEM}:fetchStatus`,
    `POST /v2/${ITEM}:publish`,
  ]);
  assert.match(r.out, /Submitted\. State: PENDING_REVIEW/);
});

test("fails, without publishing, when the store rejects the package", async () => {
  replies[`POST /upload/v2/${ITEM}:upload`] = [400, { error: { message: "version must be greater" } }];
  replies[`POST /v2/${ITEM}:publish`] = [200, {}];
  const r = await run({ ...CREDS, CWS_PUBLISH: "true" });
  assert.notEqual(r.code, 0);
  assert.match(r.out, /::error::Chrome Web Store upload failed with HTTP 400: .*version must be greater/);
  assert.ok(!seen.some((s) => s.url.endsWith(":publish")));
});

test("fails when the upload finishes in a state other than SUCCEEDED", async () => {
  replies[`POST /upload/v2/${ITEM}:upload`] = [200, { uploadState: "FAILED" }];
  const r = await run({ ...CREDS, CWS_PUBLISH: "true" });
  assert.notEqual(r.code, 0);
  assert.match(r.out, /Upload state is 'FAILED'/);
  assert.ok(!seen.some((s) => s.url.endsWith(":publish")));
});

test("fails before uploading when the token exchange is refused", async () => {
  replies["POST /token"] = [401, { error: "invalid_client" }];
  const r = await run(CREDS);
  assert.notEqual(r.code, 0);
  assert.match(r.out, /token exchange failed with HTTP 401/);
  assert.equal(seen.length, 1);
});
