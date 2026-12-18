"use client";

import { useEffect } from "react";
import { getIncludedLanguages, getStoredLanguage, hasStoredLanguage } from "@/lib/googleTranslate";

const TRANSLATE_SCRIPT_ID = "google-translate-script";
const TRANSLATE_SCRIPT_SRC = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";

function defineTranslateInit() {
  if (window.googleTranslateElementInit) return;

  window.googleTranslateElementInit = function googleTranslateElementInit() {
    if (window.__osdTranslateInitialized) return;
    if (!window.google || !window.google.translate) return;

    new window.google.translate.TranslateElement(
      {
        pageLanguage: "en",
        includedLanguages: getIncludedLanguages(),
        autoDisplay: false,
        multilanguagePage: false,
        layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
      },
      "google_translate_element"
    );

    window.__osdTranslateInitialized = true;
    window.dispatchEvent(new CustomEvent("osd-google-translate-ready"));
  };
}

// Google Translate is only needed once a visitor uses the language switcher, so its
// script (and the ~150 ms of main-thread work it brings) loads on demand, not on every page view.
export function loadGoogleTranslate() {
  if (typeof window === "undefined" || document.getElementById(TRANSLATE_SCRIPT_ID)) return;

  defineTranslateInit();
  const script = document.createElement("script");
  script.id = TRANSLATE_SCRIPT_ID;
  script.src = TRANSLATE_SCRIPT_SRC;
  script.async = true;
  document.body.appendChild(script);
}

export function GoogleTranslate() {
  useEffect(() => {
    // A visitor who already chose a language in this session needs the widget straight away.
    if (hasStoredLanguage() && getStoredLanguage() !== "en") loadGoogleTranslate();
  }, []);

  return (
    <div
      id="google_translate_element"
      className="google-translate-anchor"
      role="group"
      aria-label="Google Translate language widget"
    />
  );
}
