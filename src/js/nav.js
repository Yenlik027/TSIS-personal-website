/*
 * nav.js — mobile menu (FR-13, NFR-01, NFR-03, AC-08, AC-14).
 * Opens/closes the menu, keeps aria-expanded and the translated aria-label in sync,
 * closes after a link is chosen, on Escape, and when the screen becomes desktop-wide.
 */
(function () {
  "use strict";

  function init() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.getElementById("site-menu");
    if (!header || !toggle || !menu) {
      return;
    }

    const desktop = window.matchMedia("(min-width: 960px)");

    function isOpen() {
      return toggle.getAttribute("aria-expanded") === "true";
    }

    function syncLabel() {
      const label = isOpen() ? toggle.dataset.labelClose : toggle.dataset.labelOpen;
      if (label) {
        toggle.setAttribute("aria-label", label);
      }
    }

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      header.classList.toggle("nav-open", open);
      syncLabel();
    }

    toggle.addEventListener("click", () => setOpen(!isOpen()));

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    desktop.addEventListener("change", (event) => {
      if (event.matches) {
        setOpen(false);
      }
    });

    // i18n.js rewrites aria-label with the "open" text; restore the correct state label.
    document.addEventListener("i18n:change", syncLabel);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
