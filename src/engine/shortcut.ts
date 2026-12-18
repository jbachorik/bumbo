/**
 * Keyboard activation: press Ctrl+' (Control on a Mac too). Pressing 1-4
 * within ARM_MS picks that attack; pressing nothing plays a random one; any
 * other key cancels and is typed as usual. Change the key here.
 *
 * Chosen to be the least likely to clash with anything:
 *  - Chromium binds nothing to the apostrophe key, with any modifier, in its
 *    Windows/Linux or Mac shortcut tables (chrome/browser/ui/accelerator_table.cc,
 *    chrome/browser/ui/cocoa/accelerators_cocoa.mm).
 *  - Firefox binds no apostrophe key in browser/locales/en-US/browser/browserSets.ftl.
 *  - On macOS it is not one of the Control editing keys of text fields, and
 *    web apps there rarely use Control at all.
 * Not checked: the chat sites' own shortcuts, which could not be loaded.
 *
 * It matches the physical key (KeyboardEvent.code), so it is the same key
 * on keyboard layouts where it does not type an apostrophe.
 */
export const SHORTCUT = { code: "Quote", label: "Ctrl+'", aria: "Control+'" } as const;

/**
 * How long after the shortcut a 1-4 key still picks an attack, before a
 * random one plays. Long enough to let go of Ctrl and reach a number key.
 */
export const ARM_MS = 500;

type Keys = Pick<KeyboardEvent, "code" | "ctrlKey" | "metaKey" | "altKey" | "shiftKey">;

export function isShortcut(e: Keys): boolean {
  return e.code === SHORTCUT.code && e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey;
}

/** Keys that are only modifiers: pressing or releasing them keeps the shortcut armed. */
export const MODIFIER_KEYS: ReadonlySet<string> = new Set(["Control", "Meta", "Alt", "Shift", "AltGraph", "CapsLock"]);
