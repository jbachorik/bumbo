import assert from "node:assert/strict";
import { test } from "node:test";
import { AttackSequencer, ComboCounter, FOLLOW_THROUGH_MS, type SequencedAttack } from "../../src/engine/sequencer.ts";

/** Deterministic timer: `advance` fires due callbacks in time order. */
function fakeClock() {
  let now = 0;
  let seq = 0;
  const pending = new Map<number, { at: number; fn: () => void }>();
  return {
    api: {
      setTimeout(fn: () => void, ms: number) {
        pending.set(++seq, { at: now + ms, fn });
        return seq;
      },
      clearTimeout(h: unknown) {
        pending.delete(h as number);
      },
    },
    advance(ms: number) {
      const end = now + ms;
      for (;;) {
        const due = [...pending.entries()].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0];
        if (!due) break;
        pending.delete(due[0]);
        now = due[1].at;
        due[1].fn();
      }
      now = end;
    },
    get pendingCount() {
      return pending.size;
    },
  };
}

const A: SequencedAttack = { id: "a", impactAt: 100, duration: 500 };
const B: SequencedAttack = { id: "b", impactAt: 200, duration: 800 };
const C: SequencedAttack = { id: "c", impactAt: 50, duration: 300 };

function setup() {
  const clock = fakeClock();
  const log: string[] = [];
  const seq = new AttackSequencer<SequencedAttack>(
    {
      onStart: (a) => log.push(`start:${a.id}`),
      onImpact: (a) => log.push(`impact:${a.id}`),
      onEnd: (a) => log.push(`end:${a.id}`),
      onCancel: (a) => log.push(`cancel:${a.id}`),
    },
    clock.api,
  );
  return { clock, log, seq };
}

test("a single attack runs start, impact, end and returns to idle", () => {
  const { clock, log, seq } = setup();
  assert.equal(seq.request(A), "started");
  assert.equal(seq.phase, "anticipation");
  clock.advance(100);
  assert.equal(seq.phase, "recovery");
  clock.advance(400);
  assert.deepEqual(log, ["start:a", "impact:a", "end:a"]);
  assert.equal(seq.phase, "idle");
  assert.equal(clock.pendingCount, 0);
});

test("input during anticipation is buffered; the first hit still lands, then the buffered attack starts", () => {
  const { clock, log, seq } = setup();
  seq.request(A);
  clock.advance(40);
  assert.equal(seq.request(B), "buffered");
  assert.deepEqual(log, ["start:a"]);
  clock.advance(60);
  assert.deepEqual(log, ["start:a", "impact:a"]);
  clock.advance(FOLLOW_THROUGH_MS);
  assert.deepEqual(log, ["start:a", "impact:a", "cancel:a", "start:b"]);
  clock.advance(800);
  assert.deepEqual(log.slice(-2), ["impact:b", "end:b"]);
  assert.ok(!log.includes("end:a"), "the replaced attack never reports a natural end");
});

test("the buffer holds one attack and the latest request wins", () => {
  const { clock, log, seq } = setup();
  seq.request(A);
  seq.request(B);
  seq.request(C);
  assert.equal(seq.pending, C);
  clock.advance(100 + FOLLOW_THROUGH_MS);
  assert.equal(log.at(-1), "start:c");
  assert.equal(seq.pending, null);
  assert.ok(!log.includes("start:b"));
});

test("input after impact interrupts immediately", () => {
  const { clock, log, seq } = setup();
  seq.request(A);
  clock.advance(150);
  assert.equal(seq.request(B), "interrupted");
  assert.deepEqual(log, ["start:a", "impact:a", "cancel:a", "start:b"]);
  clock.advance(5000);
  assert.deepEqual(log.slice(-2), ["impact:b", "end:b"]);
});

test("mashing one button yields one impact per started attack and no backlog", () => {
  const { clock, log, seq } = setup();
  for (let i = 0; i < 60; i++) {
    seq.request(A);
    clock.advance(25);
  }
  const starts = log.filter((l) => l === "start:a").length;
  const impacts = log.filter((l) => l === "impact:a").length;
  assert.ok(impacts >= 5, `expected a chain of impacts, got ${impacts}`);
  assert.ok(starts - impacts <= 1, "every started attack reaches its impact");
  // After the user stops, at most the in-flight attack and one buffered attack play out.
  const before = log.filter((l) => l.startsWith("start")).length;
  clock.advance(10_000);
  assert.ok(log.filter((l) => l.startsWith("start")).length - before <= 1);
  assert.equal(seq.phase, "idle");
  assert.equal(clock.pendingCount, 0);
});

test("dispose cancels the running attack, drops the buffer and leaves no timers", () => {
  const { clock, log, seq } = setup();
  seq.request(A);
  seq.request(B);
  seq.dispose();
  assert.deepEqual(log, ["start:a", "cancel:a"]);
  assert.equal(clock.pendingCount, 0);
  clock.advance(5000);
  assert.deepEqual(log, ["start:a", "cancel:a"]);
  assert.equal(seq.request(A), "ignored");
});

test("combo counts hits inside the window and resets after a pause", () => {
  const c = new ComboCounter(1000);
  assert.equal(c.hit(0), 1);
  assert.equal(c.hit(900), 2);
  assert.equal(c.hit(1900), 3);
  assert.equal(c.hit(2901), 1);
});
