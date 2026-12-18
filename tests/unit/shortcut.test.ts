import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_SHORTCUT,
  STORED_OFF,
  keyLabel,
  matchesShortcut,
  parseSetting,
  recordShortcut,
  sameShortcut,
  shortcutAria,
  shortcutLabel,
} from "../../src/engine/shortcut.ts";

type Mods = Partial<Record<"ctrlKey" | "metaKey" | "altKey" | "shiftKey", boolean>>;
const key = (code: string, mods: Mods = {}, k = "x") => ({ code, key: k, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, ...mods });

test("default shortcut is Ctrl+' with no other modifier", () => {
  assert.equal(matchesShortcut(DEFAULT_SHORTCUT, key("Quote", { ctrlKey: true })), true);
});

test("default shortcut rejects near misses", () => {
  const s = DEFAULT_SHORTCUT;
  assert.equal(matchesShortcut(s, key("Quote")), false, "plain apostrophe is typing");
  assert.equal(matchesShortcut(s, key("Quote", { metaKey: true })), false, "Cmd+'");
  assert.equal(matchesShortcut(s, key("Quote", { ctrlKey: true, shiftKey: true })), false, "Ctrl+Shift+'");
  assert.equal(matchesShortcut(s, key("Quote", { ctrlKey: true, altKey: true })), false, "Ctrl+Alt is AltGr on Windows");
  assert.equal(matchesShortcut(s, key("Quote", { ctrlKey: true, metaKey: true })), false);
  assert.equal(matchesShortcut(s, key("Semicolon", { ctrlKey: true })), false);
  assert.equal(matchesShortcut(s, key("Digit1", { ctrlKey: true })), false);
});

test("a custom shortcut matches exactly its modifiers", () => {
  const s = { code: "KeyK", ctrl: false, alt: true, shift: true, meta: false };
  assert.equal(matchesShortcut(s, key("KeyK", { altKey: true, shiftKey: true })), true);
  assert.equal(matchesShortcut(s, key("KeyK", { altKey: true })), false);
  assert.equal(matchesShortcut(s, key("KeyK", { altKey: true, shiftKey: true, ctrlKey: true })), false);
});

test("labels use readable key names and platform modifier names", () => {
  assert.equal(shortcutLabel(DEFAULT_SHORTCUT, false), "Ctrl+'");
  assert.equal(shortcutLabel(DEFAULT_SHORTCUT, true), "Ctrl+'");
  const s = { code: "KeyK", ctrl: false, alt: true, shift: true, meta: true };
  assert.equal(shortcutLabel(s, false), "Alt+Shift+Meta+K");
  assert.equal(shortcutLabel(s, true), "Option+Shift+Cmd+K");
  assert.equal(shortcutAria(s), "Alt+Shift+Meta+K");
  assert.equal(shortcutAria(DEFAULT_SHORTCUT), "Control+'");
  assert.equal(keyLabel("Digit7"), "7");
  assert.equal(keyLabel("BracketLeft"), "[");
  assert.equal(keyLabel("F5"), "F5");
});

test("recorder waits through modifiers, demands one, and stores the physical key", () => {
  assert.equal(recordShortcut(key("ControlLeft", { ctrlKey: true }, "Control")), null);
  assert.equal(recordShortcut(key("ShiftRight", { shiftKey: true }, "Shift")), null);
  const plain = recordShortcut(key("KeyK", {}, "k"));
  assert.ok(plain && !plain.ok, "a bare key would type into the chat");
  const shiftOnly = recordShortcut(key("KeyK", { shiftKey: true }, "K"));
  assert.ok(shiftOnly && !shiftOnly.ok, "Shift alone still types");
  const bad = recordShortcut(key("", { ctrlKey: true }, "Unidentified"));
  assert.ok(bad && !bad.ok);
  // Option+K on a Mac types "˚": the code, not the character, is kept.
  assert.deepEqual(recordShortcut(key("KeyK", { altKey: true }, "˚")), {
    ok: true,
    shortcut: { code: "KeyK", ctrl: false, alt: true, shift: false, meta: false },
  });
});

test("stored values: missing or malformed give the default, 'off' gives none", () => {
  assert.equal(parseSetting(undefined), DEFAULT_SHORTCUT);
  assert.equal(parseSetting(STORED_OFF), null);
  for (const v of [null, 42, "Ctrl+K", {}, { code: "KeyK" }, { code: "KeyK", ctrl: "yes", alt: false, shift: false, meta: false }]) {
    assert.equal(parseSetting(v), DEFAULT_SHORTCUT, JSON.stringify(v));
  }
  assert.equal(parseSetting({ code: "KeyK", ctrl: false, alt: false, shift: true, meta: false }), DEFAULT_SHORTCUT, "no Shift-only");
  assert.equal(parseSetting({ code: "ShiftLeft", ctrl: true, alt: false, shift: false, meta: false }), DEFAULT_SHORTCUT, "modifier as key");
  assert.equal(parseSetting({ code: "<img>", ctrl: true, alt: false, shift: false, meta: false }), DEFAULT_SHORTCUT);
  const ok = { code: "KeyB", ctrl: true, alt: true, shift: false, meta: false };
  assert.deepEqual(parseSetting({ ...ok, extra: 1 }), ok);
  assert.ok(sameShortcut(parseSetting(ok), ok));
  assert.ok(!sameShortcut(null, DEFAULT_SHORTCUT));
  assert.ok(sameShortcut(null, null));
});
