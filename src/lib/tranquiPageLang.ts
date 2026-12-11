"use client";

import { useEffect, useSyncExternalStore } from "react";

export type TranquiLang = "es" | "en";

let cached: TranquiLang | null = null;

/**
 * Language for the Tranqui account pages: the email link's ?lang= (set from the
 * user's saved locale), else the browser's language, else Spanish. Read once,
 * because these pages strip their tokens from the address right after loading.
 */
function detect(): TranquiLang {
  if (cached) return cached;
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "en" || param === "es") cached = param;
  else cached = navigator.language.toLowerCase().startsWith("en") ? "en" : "es";
  return cached;
}

const noop = () => () => {};

/** null during the static render; the detected language once in the browser. */
export function useTranquiLang(): TranquiLang | null {
  const lang = useSyncExternalStore(noop, detect, () => null);
  useEffect(() => {
    if (!lang) return;
    // The site layout declares lang="en"; correct it so browsers don't offer to
    // translate the page (which turns "Tranqui" into "Relax").
    document.documentElement.lang = lang;
  }, [lang]);
  return lang;
}

/** Strips tokens from the address bar but keeps ?lang= so a reload stays in the same language. */
export function clearTokensFromAddress() {
  const lang = new URLSearchParams(window.location.search).get("lang");
  const keep = lang === "en" || lang === "es" ? `?lang=${lang}` : "";
  window.history.replaceState({}, document.title, window.location.pathname + keep);
}
