/**
 * Mobile-browser demonstration.
 *
 * Mounts the exact companion component the extension injects, on a local
 * mock chat page. This shows touch and narrow-viewport behaviour in a mobile
 * browser. It does NOT put the overlay into any native mobile AI app.
 */
import { mountCompanion } from "../engine/companion.ts";

const REPLIES = [
  "You're absolutely right! Here is the same answer again, but longer.",
  "I apologize for the confusion. Could you clarify what you mean by \"it\"?",
  "As an AI, I can't open that file, but I can describe what files are.",
  "Certainly! I have removed the bug and also all of your tests.",
];

const log = document.getElementById("log")!;
const form = document.getElementById("composer") as HTMLFormElement;
const input = document.getElementById("input") as HTMLTextAreaElement;
let n = 0;

function add(kind: "user" | "bot", text: string): void {
  const el = document.createElement("div");
  el.className = `msg ${kind}`;
  el.textContent = text;
  log.appendChild(el);
  log.scrollTop = log.scrollHeight;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  add("user", text);
  add("bot", REPLIES[n++ % REPLIES.length]!);
});
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    form.requestSubmit();
  }
});

// Exposed for the automated tests only.
(window as unknown as { bumbo: unknown }).bumbo = mountCompanion(document);
