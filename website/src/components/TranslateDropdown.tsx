"use client";

import { useState, useRef, useEffect } from "react";

const languages = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
  { code: "pt", label: "Português", flag: "🇧🇷" },
  { code: "zh-CN", label: "中文", flag: "🇨🇳" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
  { code: "ko", label: "한국어", flag: "🇰🇷" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
];

declare global {
  interface Window {
    google?: { translate?: { TranslateElement: unknown } };
    googleTranslateElementInit?: () => void;
  }
}

function getActiveLanguage(): string {
  const cookie = document.cookie
    .split(";")
    .find((c) => c.trim().startsWith("googtrans="));
  if (cookie) {
    const val = cookie.split("=")[1];
    const code = val?.split("/").pop();
    if (code && code !== "en") return code;
  }
  const combo = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
  if (combo && combo.value) return combo.value;
  return "en";
}

export default function TranslateDropdown() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(languages[0]);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sync button label with actual Google Translate state
  useEffect(() => {
    const interval = setInterval(() => {
      const activeLang = getActiveLanguage();
      const match = languages.find(
        (l) => l.code === activeLang || activeLang.startsWith(l.code.split("-")[0])
      );
      const resolved = match || languages[0];
      setCurrent((prev) => (prev.code !== resolved.code ? resolved : prev));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scriptLoaded) return;

    window.googleTranslateElementInit = () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      new (window.google?.translate as any).TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: languages.map((l) => l.code).join(","),
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };

    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    script.onload = () => setScriptLoaded(true);
    document.head.appendChild(script);

    const style = document.createElement("style");
    style.textContent = `
      #google_translate_element { display: none !important; }
      .goog-te-banner-frame, .skiptranslate { display: none !important; }
      body { top: 0 !important; }
      .goog-te-gadget { display: none !important; }
    `;
    document.head.appendChild(style);
  }, [scriptLoaded]);

  function selectLanguage(lang: (typeof languages)[number]) {
    setCurrent(lang);
    setOpen(false);

    if (lang.code === "en") {
      // Reset to original English — clear the googtrans cookie and reload
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + window.location.hostname;
      window.location.reload();
      return;
    }

    const selectEl = document.querySelector(
      ".goog-te-combo"
    ) as HTMLSelectElement | null;
    if (selectEl) {
      selectEl.value = lang.code;
      selectEl.dispatchEvent(new Event("change"));
    }
  }

  return (
    <div ref={dropdownRef} className="relative">
      <div id="google_translate_element" />
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-text-light hover:text-forest transition-colors rounded-lg hover:bg-forest/5"
        aria-label="Select language"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span className="hidden xl:inline">{current.flag} {current.label}</span>
        <span className="xl:hidden">{current.flag}</span>
        <svg
          className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-forest/10 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => selectLanguage(lang)}
              className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 transition-colors ${
                current.code === lang.code
                  ? "bg-forest/5 text-forest font-semibold"
                  : "text-text-light hover:bg-forest/5 hover:text-forest"
              }`}
            >
              <span className="text-base">{lang.flag}</span>
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
