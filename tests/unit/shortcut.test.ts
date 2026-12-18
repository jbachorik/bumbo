import assert from "node:assert/strict";
import { test } from "node:test";
import { isShortcut } from "../../src/engine/shortcut.ts";

const key = (code: string, mods: Partial<Record<"ctrlKey" | "metaKey" | "altKey" | "shiftKey", boolean>> = {}) => ({
  code,
  ctrlKey: false,
  metaKey: false,
  altKey: false,
  shiftKey: false,
  ...mods,
});

test("the shortcut is exactly Control plus the apostrophe key", () => {
  assert.equal(isShortcut(key("Quote", { ctrlKey: true })), true);
});

test("other combinations on that key are left to the page and the browser", () => {
  assert.equal(isShortcut(key("Quote")), false, "plain apostrophe is typing");
  assert.equal(isShortcut(key("Quote", { metaKey: true })), false, "Cmd+'");
  assert.equal(isShortcut(key("Quote", { ctrlKey: true, shiftKey: true })), false, "Ctrl+Shift+'");
  assert.equal(isShortcut(key("Quote", { ctrlKey: true, altKey: true })), false, "Ctrl+Alt is AltGr on Windows");
  assert.equal(isShortcut(key("Quote", { ctrlKey: true, metaKey: true })), false);
  assert.equal(isShortcut(key("Semicolon", { ctrlKey: true })), false);
  assert.equal(isShortcut(key("Digit1", { ctrlKey: true })), false);
});
