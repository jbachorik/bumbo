/**
 * Content script. Runs only on the hosts listed in sites.ts (the manifest's
 * match patterns are generated from that file).
 *
 * It mounts the launcher and nothing else. Its only extension API use is
 * reading the keyboard-shortcut setting from storage.local (see settings.ts).
 * It reads no page content and sends nothing anywhere.
 */
import { mountCompanion } from "../engine/companion.ts";
import { loadShortcut, onShortcutChange } from "./settings.ts";

declare global {
  interface Window {
    __bumboMounted?: boolean;
  }
}

function start(): void {
  if (window.top !== window || window.__bumboMounted) return;
  window.__bumboMounted = true;

  // No shortcut until the setting is read, so a user who turned it off
  // never has it active.
  const companion = mountCompanion(document, { shortcut: null });
  loadShortcut((s) => companion.setShortcut(s));
  onShortcutChange((s) => companion.setShortcut(s));

  // Single-page apps sometimes replace <body> or wipe its children. Watch
  // only the direct child lists of <html> and <body> (no subtree, no text)
  // and put the host back if it was removed.
  const reattach = (): void => {
    if (!companion.host.isConnected && document.body) document.body.appendChild(companion.host);
    if (document.body && observed !== document.body) {
      observed = document.body;
      observer.observe(document.body, { childList: true });
    }
  };
  let observed: HTMLElement | null = null;
  const observer = new MutationObserver(reattach);
  observer.observe(document.documentElement, { childList: true });
  reattach();
}

start();
