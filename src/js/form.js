/*
 * form.js — client-side compose-message form (FR-14, AC-11, AC-17, AC-18).
 *
 * - Validates name (2–60), email (format) and message (10–1000) on submit.
 * - Error texts come from data-msg-* attributes, which i18n.js translates,
 *   so every message appears in the currently selected language.
 * - Visible errors are re-translated when the language changes ("i18n:change").
 * - On success, opens the visitor's email app via mailto:. Nothing is sent to a server
 *   and nothing is stored.
 * - Without JavaScript the form falls back to its mailto: action.
 */
(function () {
  "use strict";

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function init() {
    const form = document.getElementById("contact-form");
    if (!form) {
      return;
    }
    const status = document.getElementById("form-status");
    const fields = {
      name: form.querySelector("#cf-name"),
      email: form.querySelector("#cf-email"),
      message: form.querySelector("#cf-message")
    };
    let submitted = false;

    /* Returns the name of the data-msg-* attribute describing the problem, or null. */
    function check(input) {
      const value = input.value.trim();
      if (!value) {
        return "data-msg-required";
      }
      if (input === fields.email) {
        return EMAIL_PATTERN.test(value) ? null : "data-msg-invalid";
      }
      const min = Number(input.getAttribute("minlength"));
      const max = Number(input.getAttribute("maxlength"));
      if (value.length < min || value.length > max) {
        return "data-msg-length";
      }
      return null;
    }

    function errorElementFor(input) {
      return document.getElementById(input.id + "-error");
    }

    function showError(input, messageAttr) {
      const error = errorElementFor(input);
      error.dataset.msgAttr = messageAttr;
      error.textContent = input.getAttribute(messageAttr);
      error.hidden = false;
      input.setAttribute("aria-invalid", "true");
    }

    function clearError(input) {
      const error = errorElementFor(input);
      delete error.dataset.msgAttr;
      error.textContent = "";
      error.hidden = true;
      input.removeAttribute("aria-invalid");
    }

    function setStatus(messageAttr) {
      if (messageAttr) {
        status.dataset.msgAttr = messageAttr;
        status.textContent = form.getAttribute(messageAttr);
      } else {
        delete status.dataset.msgAttr;
        status.textContent = "";
      }
    }

    function validateAll() {
      let firstInvalid = null;
      Object.values(fields).forEach((input) => {
        const problem = check(input);
        if (problem) {
          showError(input, problem);
          firstInvalid = firstInvalid || input;
        } else {
          clearError(input);
        }
      });
      return firstInvalid;
    }

    function buildMailto() {
      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const message = fields.message.value.trim();
      const recipient = form.dataset.recipient;
      const subject = (form.dataset.subject || "").replace("{name}", name);
      const body = message + "\n\n— " + name + " <" + email + ">";
      return "mailto:" + recipient +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitted = true;
      const firstInvalid = validateAll();
      if (firstInvalid) {
        setStatus("data-msg-summary");
        firstInvalid.focus();
        return;
      }
      setStatus("data-msg-handoff");
      window.location.href = buildMailto();
    });

    // After the first submit attempt, re-check a field while the visitor corrects it.
    Object.values(fields).forEach((input) => {
      input.addEventListener("input", () => {
        if (!submitted) {
          return;
        }
        const problem = check(input);
        if (problem) {
          showError(input, problem);
        } else {
          clearError(input);
        }
      });
    });

    // Re-translate visible messages after a language switch (AC-11).
    document.addEventListener("i18n:change", () => {
      Object.values(fields).forEach((input) => {
        const error = errorElementFor(input);
        if (!error.hidden && error.dataset.msgAttr) {
          error.textContent = input.getAttribute(error.dataset.msgAttr);
        }
      });
      if (status.dataset.msgAttr) {
        status.textContent = form.getAttribute(status.dataset.msgAttr);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
