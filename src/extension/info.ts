/**
 * Script of the info page (popup and options page): shows the keyboard
 * shortcut and lets the user record another one, turn it off, or reset it.
 * The page works without it; the static HTML shows the default shortcut.
 */
import {
  DEFAULT_SHORTCUT,
  isMacPlatform,
  recordShortcut,
  sameShortcut,
  shortcutParts,
  type ShortcutSetting,
} from "../engine/shortcut.ts";
import { loadShortcut, onShortcutChange, saveShortcut } from "./settings.ts";

const mac = isMacPlatform(navigator);
const current = document.getElementById("sc-current")!;
const help = document.getElementById("kb-help")!;
const change = document.getElementById("sc-change") as HTMLButtonElement;
const off = document.getElementById("sc-off") as HTMLButtonElement;
const reset = document.getElementById("sc-reset") as HTMLButtonElement;
const status = document.getElementById("sc-status")!;

let setting: ShortcutSetting = DEFAULT_SHORTCUT;
let recording = false;

function renderKeys(el: Element, s: ShortcutSetting): void {
  el.replaceChildren();
  if (!s) {
    const span = document.createElement("span");
    span.className = "sc-off";
    span.textContent = "Off";
    el.appendChild(span);
    return;
  }
  shortcutParts(s, mac).forEach((part, i) => {
    if (i > 0) el.appendChild(document.createTextNode("+"));
    const kbd = document.createElement("kbd");
    kbd.textContent = part;
    el.appendChild(kbd);
  });
}

function say(text: string, error = false): void {
  status.textContent = text;
  status.classList.toggle("err", error);
}

function render(): void {
  renderKeys(current, setting);
  for (const el of help.querySelectorAll(".sc-keys")) renderKeys(el, setting);
  help.hidden = setting === null;
  off.disabled = setting === null;
  reset.disabled = sameShortcut(setting, DEFAULT_SHORTCUT);
  change.setAttribute("aria-pressed", String(recording));
  change.textContent = recording ? "Cancel" : "Change";
}

function stopRecording(): void {
  if (!recording) return;
  recording = false;
  window.removeEventListener("keydown", onRecordKey, true);
  render();
}

function onRecordKey(e: KeyboardEvent): void {
  // While recording, every key is a candidate, not a page action.
  e.preventDefault();
  e.stopPropagation();
  if (e.key === "Escape" && !e.ctrlKey && !e.altKey && !e.metaKey && !e.shiftKey) {
    stopRecording();
    say("Not changed.");
    return;
  }
  if (e.repeat) return;
  const r = recordShortcut(e);
  if (r === null) return; // only modifiers so far
  if (!r.ok) {
    say(r.reason, true);
    return;
  }
  stopRecording();
  const next = r.shortcut;
  if (sameShortcut(next, setting)) {
    say("That is already the shortcut.");
    return;
  }
  setting = next;
  render();
  saveShortcut(next);
  const altGr = next.ctrl && next.alt && !mac ? " Note: on Windows, Ctrl+Alt also works as AltGr and may type a character on some keyboard layouts." : "";
  say(`Saved: ${shortcutParts(next, mac).join("+")}.${altGr}`);
}

change.addEventListener("click", () => {
  if (recording) {
    stopRecording();
    say("Not changed.");
    return;
  }
  recording = true;
  window.addEventListener("keydown", onRecordKey, true);
  render();
  say("Press the new shortcut now. Esc cancels.");
});

off.addEventListener("click", () => {
  stopRecording();
  setting = null;
  render();
  saveShortcut(null);
  say("Keyboard shortcut turned off. The Bumbo button still works.");
});

reset.addEventListener("click", () => {
  stopRecording();
  setting = DEFAULT_SHORTCUT;
  render();
  saveShortcut("default");
  say(`Reset to ${shortcutParts(DEFAULT_SHORTCUT, mac).join("+")}.`);
});

loadShortcut((s) => {
  setting = s;
  render();
});
onShortcutChange((s) => {
  // Another open info page changed it.
  if (sameShortcut(s, setting)) return;
  setting = s;
  render();
});
render();
