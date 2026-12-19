/**
 * Keyboard activation. The default is Ctrl+' (Control on a Mac too); users
 * can pick another combination or turn it off on the extension's info page.
 * After the shortcut, pressing 1-6 within ARM_MS picks that attack, pressing
 * nothing plays a random one, and any other key cancels and is typed as usual.
 *
 * The default was chosen to be the least likely to clash with anything:
 *  - Chromium binds nothing to the apostrophe key, with any modifier, in its
 *    Windows/Linux or Mac shortcut tables (chrome/browser/ui/accelerator_table.cc,
 *    chrome/browser/ui/cocoa/accelerators_cocoa.mm).
 *  - Firefox binds no apostrophe key in browser/locales/en-US/browser/browserSets.ftl.
 *  - On macOS it is not one of the Control editing keys of text fields, and
 *    web apps there rarely use Control at all.
 * Not checked: the chat sites' own shortcuts, which could not be loaded.
 *
 * Shortcuts match the physical key (KeyboardEvent.code), so they stay on the
 * same key whatever the keyboard layout types there.
 */
export interface Shortcut {
  /** KeyboardEvent.code of the main key, e.g. "Quote" or "KeyK". */
  readonly code: string;
  readonly ctrl: boolean;
  readonly alt: boolean;
  readonly shift: boolean;
  readonly meta: boolean;
}

/** A stored setting: a shortcut, or null when the user turned it off. */
export type ShortcutSetting = Shortcut | null;

export const DEFAULT_SHORTCUT: Shortcut = Object.freeze({ code: "Quote", ctrl: true, alt: false, shift: false, meta: false });

/** Key in extension storage. Absent means the default; "off" means turned off. */
export const STORAGE_KEY = "shortcut";
export const STORED_OFF = "off";

/**
 * How long after the shortcut a 1-6 key still picks an attack, before a
 * random one plays. Long enough to let go of the modifiers and reach a number key.
 */
export const ARM_MS = 1200;

type Keys = Pick<KeyboardEvent, "code" | "ctrlKey" | "metaKey" | "altKey" | "shiftKey">;

export function matchesShortcut(s: Shortcut, e: Keys): boolean {
  return e.code === s.code && e.ctrlKey === s.ctrl && e.altKey === s.alt && e.shiftKey === s.shift && e.metaKey === s.meta;
}

/** Keys that are only modifiers: pressing or releasing them keeps the shortcut armed. */
export const MODIFIER_KEYS: ReadonlySet<string> = new Set(["Control", "Meta", "Alt", "Shift", "AltGraph", "CapsLock", "Fn", "OS", "Hyper", "Super"]);

const MODIFIER_CODES = /^(Control|Shift|Alt|Meta|OS)(Left|Right)$|^(CapsLock|Fn|FnLock|NumLock|ScrollLock)$/;

const CODE_LABELS: Readonly<Record<string, string>> = {
  Quote: "'",
  Semicolon: ";",
  Comma: ",",
  Period: ".",
  Slash: "/",
  Backslash: "\\",
  IntlBackslash: "\\",
  BracketLeft: "[",
  BracketRight: "]",
  Backquote: "`",
  Minus: "-",
  Equal: "=",
  Space: "Space",
  Enter: "Enter",
  Tab: "Tab",
  Backspace: "Backspace",
  Delete: "Delete",
  Insert: "Insert",
  Home: "Home",
  End: "End",
  PageUp: "Page Up",
  PageDown: "Page Down",
  ArrowUp: "↑",
  ArrowDown: "↓",
  ArrowLeft: "←",
  ArrowRight: "→",
};

/** A readable name for a physical key, as printed on a US keyboard. */
export function keyLabel(code: string): string {
  const m = /^Key([A-Z])$/.exec(code) ?? /^Digit(\d)$/.exec(code);
  if (m) return m[1]!;
  const num = /^Numpad(\d)$/.exec(code);
  if (num) return `Num ${num[1]}`;
  return CODE_LABELS[code] ?? code;
}

/** The parts to print, e.g. ["Ctrl", "'"]. `mac` picks Option/Cmd over Alt/Meta. */
export function shortcutParts(s: Shortcut, mac: boolean): string[] {
  const parts: string[] = [];
  if (s.ctrl) parts.push("Ctrl");
  if (s.alt) parts.push(mac ? "Option" : "Alt");
  if (s.shift) parts.push("Shift");
  if (s.meta) parts.push(mac ? "Cmd" : "Meta");
  parts.push(keyLabel(s.code));
  return parts;
}

export function shortcutLabel(s: Shortcut, mac: boolean): string {
  return shortcutParts(s, mac).join("+");
}

/** Value for the aria-keyshortcuts attribute (WAI-ARIA modifier names). */
export function shortcutAria(s: Shortcut): string {
  const parts: string[] = [];
  if (s.ctrl) parts.push("Control");
  if (s.alt) parts.push("Alt");
  if (s.shift) parts.push("Shift");
  if (s.meta) parts.push("Meta");
  const key = keyLabel(s.code);
  parts.push(key === "Space" ? "Space" : key);
  return parts.join("+");
}

export function isMacPlatform(nav: Pick<Navigator, "platform" | "userAgent">): boolean {
  return /Mac|iPhone|iPad|iPod/.test(nav.platform || nav.userAgent);
}

/**
 * Turns a keydown into a shortcut, for the recorder on the info page.
 * Returns null while only modifiers are held (keep waiting).
 */
export function recordShortcut(e: Keys & Pick<KeyboardEvent, "key">): { ok: true; shortcut: Shortcut } | { ok: false; reason: string } | null {
  if (MODIFIER_KEYS.has(e.key) || MODIFIER_CODES.test(e.code)) return null;
  if (!e.code || e.code === "Unidentified") return { ok: false, reason: "That key can't be told apart from others. Try another one." };
  if (!e.ctrlKey && !e.altKey && !e.metaKey) {
    return { ok: false, reason: "Hold Ctrl, Alt (Option) or Cmd too, so the shortcut never types into the chat." };
  }
  return { ok: true, shortcut: { code: e.code, ctrl: e.ctrlKey, alt: e.altKey, shift: e.shiftKey, meta: e.metaKey } };
}

/** Reads a stored value. Missing or malformed values give the default. */
export function parseSetting(v: unknown): ShortcutSetting {
  if (v === STORED_OFF) return null;
  if (typeof v !== "object" || v === null) return DEFAULT_SHORTCUT;
  const o = v as Record<string, unknown>;
  const flags = ["ctrl", "alt", "shift", "meta"] as const;
  if (typeof o.code !== "string" || !/^[A-Za-z0-9]{1,32}$/.test(o.code) || MODIFIER_CODES.test(o.code)) return DEFAULT_SHORTCUT;
  if (!flags.every((f) => typeof o[f] === "boolean")) return DEFAULT_SHORTCUT;
  if (!o.ctrl && !o.alt && !o.meta) return DEFAULT_SHORTCUT;
  return { code: o.code, ctrl: o.ctrl as boolean, alt: o.alt as boolean, shift: o.shift as boolean, meta: o.meta as boolean };
}

export function sameShortcut(a: ShortcutSetting, b: ShortcutSetting): boolean {
  if (a === null || b === null) return a === b;
  return a.code === b.code && a.ctrl === b.ctrl && a.alt === b.alt && a.shift === b.shift && a.meta === b.meta;
}
