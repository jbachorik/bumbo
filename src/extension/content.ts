/**
 * Content script. Runs only on the hosts listed in sites.ts (the manifest's
 * match patterns are generated from that file).
 *
 * It mounts the launcher and nothing else. It uses no extension APIs, reads
 * no page content, and sends nothing anywhere, which is also why the same
 * bundle can be reused unchanged by other WebExtension browsers later.
 */
import { mountCompanion } from "../engine/companion.ts";

declare global {
  interface Window {
    __bumboMounted?: boolean;
  }
}

function start(): void {
  if (window.top !== window || window.__bumboMounted) return;
  window.__bumboMounted = true;

  const companion = mountCompanion(document);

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
