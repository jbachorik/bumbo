/**
 * The extension's only stored data: the keyboard-shortcut choice, in
 * `storage.local` (on this device, not synced, removed with the extension).
 *
 * Callback-style `chrome.*` calls work in both Chromium and Firefox.
 */
import { STORAGE_KEY, STORED_OFF, parseSetting, type ShortcutSetting } from "../engine/shortcut.ts";

interface StorageChange {
  newValue?: unknown;
}
interface ChromeLike {
  runtime?: { lastError?: unknown };
  storage?: {
    local: {
      get(key: string, cb: (items: Record<string, unknown>) => void): void;
      set(items: Record<string, unknown>, cb?: () => void): void;
      remove(key: string, cb?: () => void): void;
    };
    onChanged: { addListener(cb: (changes: Record<string, StorageChange>, area: string) => void): void };
  };
}

function api(): ChromeLike | undefined {
  return (globalThis as { chrome?: ChromeLike }).chrome;
}

/** Calls back once with the stored setting (the default if none or unreadable). */
export function loadShortcut(cb: (s: ShortcutSetting) => void): void {
  const c = api();
  if (!c?.storage) {
    cb(parseSetting(undefined));
    return;
  }
  try {
    c.storage.local.get(STORAGE_KEY, (items) => {
      cb(c.runtime?.lastError ? parseSetting(undefined) : parseSetting(items?.[STORAGE_KEY]));
    });
  } catch {
    cb(parseSetting(undefined));
  }
}

/** "default" clears the stored value, so later default changes apply. */
export function saveShortcut(s: ShortcutSetting | "default", done?: () => void): void {
  const local = api()?.storage?.local;
  if (!local) return;
  if (s === "default") local.remove(STORAGE_KEY, done);
  else local.set({ [STORAGE_KEY]: s === null ? STORED_OFF : s }, done);
}

/** Calls back whenever the setting changes, e.g. from the info page in another tab. */
export function onShortcutChange(cb: (s: ShortcutSetting) => void): void {
  try {
    api()?.storage?.onChanged.addListener((changes, area) => {
      const change = changes[STORAGE_KEY];
      if (area === "local" && change) cb(parseSetting(change.newValue));
    });
  } catch {
    // Extension context gone (extension reloaded): keep the current shortcut.
  }
}
