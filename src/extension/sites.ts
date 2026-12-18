/**
 * Single source of truth for the websites the extension runs on.
 *
 * The build script turns `matches` into the manifest's content-script match
 * patterns, and the info screen lists `label`. To add or change a site, edit
 * this file only and rebuild.
 *
 * Labels are plain-text product names used descriptively (nominative use).
 * No logos or brand artwork are bundled. Bumbo is not affiliated with any of
 * these providers.
 */
export interface SupportedSite {
  /** Stable identifier, used in tests and docs. */
  readonly id: string;
  /** Plain-text name shown on the info screen. */
  readonly label: string;
  /** Chrome match patterns (https only, one host each). */
  readonly matches: readonly string[];
}

export const SUPPORTED_SITES: readonly SupportedSite[] = [
  { id: "chatgpt", label: "ChatGPT", matches: ["https://chatgpt.com/*"] },
  { id: "claude", label: "Claude", matches: ["https://claude.ai/*"] },
  { id: "gemini", label: "Gemini", matches: ["https://gemini.google.com/*"] },
  { id: "grok", label: "Grok", matches: ["https://grok.com/*"] },
  { id: "deepseek", label: "DeepSeek", matches: ["https://chat.deepseek.com/*"] },
  { id: "meta-ai", label: "Meta AI", matches: ["https://www.meta.ai/*", "https://meta.ai/*"] },
];

export function allMatchPatterns(): string[] {
  return SUPPORTED_SITES.flatMap((s) => [...s.matches]);
}
