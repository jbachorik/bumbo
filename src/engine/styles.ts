/**
 * All companion CSS. It is applied inside a shadow root (via a constructable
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

/* ---------- dock: launcher + radial attack menu ---------- */
.dock {
  position: fixed;
  right: max(12px, env(safe-area-inset-right));
  bottom: calc(max(12px, env(safe-area-inset-bottom)) + 112px);
  width: 44px;
  height: 44px;
  z-index: 2;
}
.launcher {
  position: absolute;
  inset: 0;
  z-index: 1;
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
.launcher:hover, .launcher:focus-visible, .dock[data-open="true"] .launcher { opacity: 1; }
.launcher:hover, .launcher:focus-visible { transform: scale(1.08); }
.launcher:active { transform: translateY(2px); box-shadow: 0 1px 0 var(--ink); }
.launcher svg { display: block; width: 100%; height: 100%; }
/* The shortcut, printed under the launcher. Never blocks the page. */
.key-hint {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  padding: 2px 5px;
  border-radius: 6px;
  background: var(--ink);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
  pointer-events: none;
  opacity: .72;
  transition: opacity .15s;
}
.key-hint[hidden] { display: none; }
.dock:hover .key-hint, .dock:focus-within .key-hint { opacity: 1; }
/* The open menu replaces the hint; touch-only devices have no keyboard. */
.dock[data-open="true"] .key-hint { opacity: 0; }
@media (hover: none) and (pointer: coarse) { .key-hint { display: none; } }

/* Each item sits on the launcher when closed and flies out to (--x, --y). */
.item {
  position: absolute;
  left: 0;
  top: 0;
  width: 44px;
  height: 44px;
  padding: 7px;
  border: 2.5px solid var(--ink);
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 3px 0 var(--ink);
  opacity: 0;
  visibility: hidden;
  transform: translate(0, 0) scale(.4);
  transition: transform .16s ease-in, opacity .14s ease-in, visibility 0s linear .16s;
}
.dock[data-open="true"] .item {
  opacity: 1;
  visibility: visible;
  transform: translate(var(--x), var(--y));
  transition: transform .22s cubic-bezier(.3, 1.6, .5, 1), opacity .12s, visibility 0s;
  transition-delay: calc(var(--i) * 28ms), calc(var(--i) * 28ms), 0s;
}
.dock[data-open="true"] .item:hover,
.dock[data-open="true"] .item:focus-visible {
  transform: translate(var(--x), var(--y)) scale(1.12);
  background: #ffe27a;
  transition-delay: 0s;
}
.dock[data-open="true"] .item:active {
  transform: translate(var(--x), calc(var(--y) + 2px));
  box-shadow: 0 1px 0 var(--ink);
  transition-delay: 0s;
}
.dock[data-snap] .item, .dock[data-snap] .tip { transition: none; }
.item svg { display: block; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.tip {
  position: absolute;
  right: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font-size: 12px;
  font-weight: 800;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity .12s;
}
.tip-up .tip { right: 0; top: auto; bottom: calc(100% + 8px); transform: none; }
.item:hover .tip, .item:focus-visible .tip,
.dock[data-armed="true"] .tip { opacity: 1; }

/* ---------- layer: the character, over the page, never blocking it ---------- */
.layer {
  position: fixed;
  inset: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: transparent;
  pointer-events: none;
}
.scene { position: relative; }
.combo {
  position: absolute;
  top: 14%;
  right: 4%;
  z-index: 3;
  padding: 3px 10px;
  border: 2.5px solid var(--ink);
  border-radius: 999px;
  background: var(--accent);
  color: var(--ink);
  font-size: 15px;
  font-weight: 900;
  transform: rotate(-6deg);
}
.caption {
  position: absolute;
  left: 50%;
  bottom: 9%;
  width: max-content;
  max-width: 92vw;
  margin: 0;
  padding: 2px 9px;
  transform: translateX(-50%);
  border-radius: 999px;
  background: rgba(255, 255, 255, .88);
  color: var(--ink);
  font-size: 11px;
  font-weight: 600;
  text-align: center;
}

/* ---------- stage (engine) ---------- */
.stage {
  position: relative;
  width: 30em;
  height: 30em;
  font-size: clamp(5px, min(3.1vw, 1.9vh), 15px);
  flex: none;
}
.shaker, .rig { position: absolute; inset: 0; }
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
.char { display: block; width: 100%; height: 100%; overflow: visible; }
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
  background: rgba(0, 0, 0, .22);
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

.sr {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip-path: inset(50%); white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .bob, .tw { animation: none; }
  .launcher, .item, .dock[data-open="true"] .item, .tip, .key-hint { transition: none; }
  .launcher:hover, .launcher:focus-visible { transform: none; }
  .dock[data-open="true"] .item:hover, .dock[data-open="true"] .item:focus-visible { transform: translate(var(--x), var(--y)); }
}
`;
