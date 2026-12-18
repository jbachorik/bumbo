/**
 * All overlay CSS. It is applied inside a shadow root (via a constructable
 * stylesheet where available), so it neither leaks into the host page nor
 * depends on it. `:host { all: initial }` stops inherited page styles.
 */
export const CSS = `
:host { all: initial; }
*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }

.root {
  --ink: #161b2e;
  --paper: #fff7e6;
  --accent: #ffd84d;
  font-family: ui-rounded, "SF Pro Rounded", "Nunito", "Segoe UI", system-ui, -apple-system, sans-serif;
  font-size: 16px;
  line-height: 1.2;
  color: var(--ink);
  -webkit-text-size-adjust: 100%;
}

button {
  font: inherit;
  color: inherit;
  margin: 0;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
}
button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; box-shadow: 0 0 0 6px var(--ink); }

/* ---------- launcher ---------- */
.launcher {
  position: fixed;
  right: max(12px, env(safe-area-inset-right));
  bottom: calc(max(12px, env(safe-area-inset-bottom)) + 112px);
  z-index: 2147483646;
  width: 44px;
  height: 44px;
  padding: 5px;
  border: 2.5px solid var(--ink);
  border-radius: 50%;
  background: var(--paper);
  box-shadow: 0 3px 0 var(--ink);
  opacity: .72;
  transition: opacity .15s, transform .15s;
}
.launcher:hover, .launcher:focus-visible { opacity: 1; transform: scale(1.08); }
.launcher:active { transform: translateY(2px); box-shadow: 0 1px 0 var(--ink); }
.launcher svg { display: block; width: 100%; height: 100%; }

/* ---------- overlay ---------- */
.overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  overflow: hidden;
  background: radial-gradient(ellipse at 50% 45%, rgba(48, 58, 110, .93), rgba(13, 16, 34, .96));
  color: #fff;
  padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  animation: fade-in .16s ease-out;
}
@keyframes fade-in { from { opacity: 0; } }

.topbar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px 0;
  position: relative;
  z-index: 3;
}
.title { margin: 0; font-size: 18px; font-weight: 800; letter-spacing: .02em; }
.combo {
  font-size: 15px;
  font-weight: 900;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--accent);
  color: var(--ink);
  border: 2.5px solid var(--ink);
  transform: rotate(-4deg);
}
.spacer { flex: 1; }
.close {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2.5px solid var(--ink);
  background: var(--paper);
  color: var(--ink);
  font-size: 22px;
  font-weight: 900;
  line-height: 1;
  box-shadow: 0 3px 0 var(--ink);
}
.close:active { transform: translateY(2px); box-shadow: 0 1px 0 var(--ink); }

.arena {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 0;
}

/* ---------- stage (engine) ---------- */
.stage {
  position: relative;
  width: 30em;
  height: 30em;
  font-size: clamp(5px, min(3.1vw, 1.9vh), 15px);
  flex: none;
}
.shaker { position: absolute; inset: 0; }
.actor, .weapon, .burst, .ground-shadow {
  position: absolute;
  inset: 0;
  margin: auto;
  pointer-events: none;
}
.actor { width: 18em; height: 18em; will-change: transform; }
.bob { width: 100%; height: 100%; animation: bob 2.6s ease-in-out infinite; }
.stage:not([data-phase="idle"]) .bob { animation: none; }
@keyframes bob { 50% { transform: translateY(-.7em) rotate(1.2deg); } }
.char { display: block; width: 100%; height: 100%; overflow: visible; cursor: pointer; pointer-events: auto; }
.face { display: none; }
.char[data-face="smug"] .face-smug,
.char[data-face="scared"] .face-scared,
.char[data-face="hit"] .face-hit,
.char[data-face="dizzy"] .face-dizzy,
.char[data-face="sorry"] .face-sorry { display: inline; }
.tw { transform-box: fill-box; transform-origin: center; animation: twinkle .7s ease-in-out infinite; }
.tw2 { animation-delay: -.23s; }
.tw3 { animation-delay: -.46s; }
@keyframes twinkle { 50% { transform: scale(.55) rotate(40deg); opacity: .6; } }

.ground-shadow {
  width: 12em; height: 2em; top: 21em;
  border-radius: 50%;
  background: rgba(0, 0, 0, .32);
}
.weapon { width: 13em; height: 13em; opacity: 0; will-change: transform, opacity; }
.weapon-art, .burst-art { display: block; width: 100%; height: 100%; overflow: visible; }
.burst { width: 12em; height: 12em; opacity: 0; display: grid; place-items: center; }
.burst-art { position: absolute; inset: 0; }
.burst-word {
  position: relative;
  font-size: 1.8em;
  font-weight: 900;
  font-style: italic;
  color: #e11d48;
  -webkit-text-stroke: .05em var(--ink);
  letter-spacing: -.02em;
  white-space: nowrap;
  transform: rotate(-8deg);
}
.quip {
  position: absolute;
  left: 50%;
  top: -1.2em;
  transform: translateX(-50%);
  max-width: min(92vw, 30em);
  width: max-content;
  padding: .55em .9em;
  font-size: max(15px, 1.35em);
  font-weight: 800;
  text-align: center;
  color: var(--ink);
  background: #fff;
  border: 2.5px solid var(--ink);
  border-radius: 1.1em;
  box-shadow: 0 3px 0 var(--ink);
  z-index: 2;
}
.quip::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -9px;
  width: 14px; height: 14px;
  background: #fff;
  border-right: 2.5px solid var(--ink);
  border-bottom: 2.5px solid var(--ink);
  transform: translateX(-50%) rotate(45deg);
}

/* ---------- controls ---------- */
.bottom { position: relative; z-index: 3; padding: 0 10px 8px; }
.controls {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  max-width: 560px;
  margin: 0 auto;
}
.attack {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-height: 64px;
  padding: 6px 2px;
  border: 2.5px solid var(--ink);
  border-radius: 16px;
  background: var(--accent);
  color: var(--ink);
  box-shadow: 0 4px 0 var(--ink);
  font-weight: 900;
  font-size: 14px;
  position: relative;
  container-type: inline-size;
}
/* Sized from the button's own width, so the longest label ("Uppercut") fits
   whatever font the system falls back to. 14px is the cap on wide buttons. */
.attack .label { font-size: min(14px, 15cqw); white-space: nowrap; }
.attack:hover { background: #ffe27a; }
.attack:active, .attack.pressed { transform: translateY(3px); box-shadow: 0 1px 0 var(--ink); }
.attack .icon { width: 30px; height: 30px; }
.attack .icon svg { display: block; width: 100%; height: 100%; overflow: visible; }
.attack kbd {
  position: absolute;
  top: 4px; right: 6px;
  font: inherit;
  font-size: 11px;
  opacity: .6;
}
@media (hover: none) { .attack kbd { display: none; } }
.note {
  margin: 8px auto 0;
  max-width: 560px;
  font-size: 11px;
  line-height: 1.3;
  text-align: center;
  color: rgba(255, 255, 255, .78);
}
.sr {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip-path: inset(50%); white-space: nowrap;
}

@media (max-height: 460px) {
  .attack { min-height: 48px; flex-direction: row; gap: 6px; }
  .attack .icon { width: 24px; height: 24px; }
  .note { display: none; }
  .title { font-size: 15px; }
}

@media (prefers-reduced-motion: reduce) {
  .overlay, .bob, .tw { animation: none; }
  .launcher, .attack, .close { transition: none; }
  .launcher:hover, .launcher:focus-visible { transform: none; }
}
`;
