/*
 * i18n.js — language selection, loading and DOM translation.
 * Requirements: FR-02, FR-03, FR-04, NFR-07, NFR-09; design: Task 3 §5, DD-02, DD-04.
 *
 * Markup contract:
 *   data-i18n="key.path"                       -> replaces the element's text
 *   data-i18n-attr="attr:key.path; attr2:key"  -> sets one or more attributes
 *   [data-lang="kk|ru|en"] buttons              -> language selector
 *   #i18n-status                                -> notice shown if a language file fails to load
 *
 * The HTML already contains the English text (DD-04). That text is captured at start-up
 * and used whenever a key is missing, so a raw key is never shown to the visitor.
 * After every successful switch the event "i18n:change" is dispatched on document.
 */
(function () {
  "use strict";

  const SUPPORTED = ["en", "ru", "kk"];
  const DEFAULT_LANG = "en";          // FR-04, Q-07: English for first-time visitors
  const STORAGE_KEY = "lang";
  const LANG_PATH = "/lang/";
  const LANG_VERSION = "1.1";        // bump on every release so browsers fetch fresh files (R-04)

  const cache = new Map();            // language code -> dictionary object
  const originals = new Map();        // element -> { text, attrs } (English from the HTML)
  let current = DEFAULT_LANG;
  let pending = null;                 // language currently being loaded
  let requestId = 0;                  // increases with every switch; stale responses are ignored (R-02)

  /* ---------- helpers ---------- */

  function lookup(dict, path) {
    return path.split(".").reduce(
      (node, part) => (node && typeof node === "object" ? node[part] : undefined),
      dict
    );
  }

  function parseAttrSpec(spec) {
    // "aria-label:nav.menuOpen; data-label-open:nav.menuOpen" -> [["aria-label","nav.menuOpen"], ...]
    return spec
      .split(";")
      .map((pair) => pair.trim())
      .filter(Boolean)
      .map((pair) => {
        const index = pair.indexOf(":");
        return [pair.slice(0, index).trim(), pair.slice(index + 1).trim()];
      })
      .filter(([attr, key]) => attr && key);
  }

  function readStoredLanguage() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;                    // storage blocked (e.g. some private modes)
    }
  }

  function storeLanguage(code) {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch (error) {
      /* the switch still works for this visit */
    }
  }

  /* ---------- capture the built-in English text (DD-04) ---------- */

  function captureOriginals() {
    document.querySelectorAll("[data-i18n], [data-i18n-attr]").forEach((element) => {
      const record = { text: null, attrs: {} };
      if (element.hasAttribute("data-i18n")) {
        record.text = element.textContent.trim();
      }
      if (element.hasAttribute("data-i18n-attr")) {
        parseAttrSpec(element.getAttribute("data-i18n-attr")).forEach(([attr]) => {
          record.attrs[attr] = element.getAttribute(attr);
        });
      }
      originals.set(element, record);
    });
  }

  /* ---------- loading ---------- */

  async function load(code) {
    if (cache.has(code)) {
      return cache.get(code);
    }
    const response = await fetch(LANG_PATH + code + ".json?v=" + LANG_VERSION, { headers: { Accept: "application/json" } });
    if (!response.ok) {
      throw new Error("HTTP " + response.status + " for " + code + ".json");
    }
    const dict = await response.json();
    if (!dict || typeof dict !== "object") {
      throw new Error("Invalid language file: " + code + ".json");
    }
    cache.set(code, dict);
    return dict;
  }

  /* ---------- applying ---------- */

  function apply(dict) {
    originals.forEach((record, element) => {
      if (record.text !== null) {
        const key = element.getAttribute("data-i18n");
        const value = lookup(dict, key);
        element.textContent = typeof value === "string" ? value : record.text;
      }
      if (element.hasAttribute("data-i18n-attr")) {
        parseAttrSpec(element.getAttribute("data-i18n-attr")).forEach(([attr, key]) => {
          const value = lookup(dict, key);
          const fallback = record.attrs[attr];
          if (typeof value === "string") {
            element.setAttribute(attr, value);
          } else if (fallback !== null && fallback !== undefined) {
            element.setAttribute(attr, fallback);
          }
        });
      }
    });
  }

  function updateSelector(code) {
    document.querySelectorAll("[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-lang") === code));
    });
  }

  function setStatusVisible(visible) {
    const status = document.getElementById("i18n-status");
    if (status) {
      status.hidden = !visible;
    }
  }

  /* ---------- public: switch language ---------- */

  async function setLanguage(code, options) {
    const persist = !options || options.persist !== false;
    if (!SUPPORTED.includes(code) || code === pending) {
      return false;
    }
    pending = code;
    updateSelector(code);
    const myRequest = ++requestId;

    let dict;
    try {
      dict = await load(code);
    } catch (error) {
      if (myRequest !== requestId) {
        return false;                 // a newer click has taken over
      }
      console.error("[i18n] Could not load language:", error);
      if (code === "en") {
        dict = {};                    // English is built into the HTML: fall back silently
      } else {
        pending = null;
        updateSelector(current);      // keep the previous language selected
        setStatusVisible(true);       // notice is shown in the current language
        return false;
      }
    }

    // R-02: if the visitor clicked another language while this file was loading,
    // the newer click wins, even if this response arrives last.
    if (myRequest !== requestId) {
      return false;
    }

    apply(dict);
    current = code;
    pending = null;
    document.documentElement.lang = code;   // "kk", "ru" or "en"
    updateSelector(code);
    setStatusVisible(false);
    if (persist) {
      storeLanguage(code);
    }
    document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang: code } }));
    return true;
  }

  /* ---------- start-up ---------- */

  function init() {
    captureOriginals();

    document.querySelectorAll("[data-lang]").forEach((button) => {
      button.addEventListener("click", () => {
        const code = button.getAttribute("data-lang");
        if (code !== current) {
          setLanguage(code);
        }
      });
    });

    const stored = readStoredLanguage();
    if (stored && SUPPORTED.includes(stored) && stored !== DEFAULT_LANG) {
      setLanguage(stored, { persist: false });
    } else {
      document.documentElement.lang = DEFAULT_LANG;
      updateSelector(DEFAULT_LANG);
    }
  }

  window.I18n = {
    getLanguage: () => current,
    setLanguage: setLanguage
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
