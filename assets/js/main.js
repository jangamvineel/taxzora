/* Taxzora — minimal progressive enhancement. No dependencies. */
(function () {
  "use strict";

  /* Mobile navigation */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a") && window.matchMedia("(max-width: 899px)").matches) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  /* Footer year */
  var yearEls = document.querySelectorAll("[data-year]");
  for (var i = 0; i < yearEls.length; i++) {
    yearEls[i].textContent = String(new Date().getFullYear());
  }

  /* Contact form: validate, then hand off to the visitor's email client.
     Swap this for a form endpoint when one is available (see README). */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var email = form.getAttribute("data-email") || "hello@taxzora.com";

  function setError(field, message) {
    var wrapper = field.closest(".field");
    var errorEl = wrapper ? wrapper.querySelector(".field-error") : null;
    if (wrapper) wrapper.classList.toggle("has-error", Boolean(message));
    if (errorEl) errorEl.textContent = message || "";
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }

  function validate() {
    var ok = true;
    var firstInvalid = null;

    var name = form.elements["name"];
    if (!name.value.trim()) {
      setError(name, "Please tell us your name.");
      ok = false;
      firstInvalid = firstInvalid || name;
    } else {
      setError(name, "");
    }

    var emailField = form.elements["email"];
    var emailValue = emailField.value.trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue);
    if (!emailOk) {
      setError(emailField, "Please enter an email address we can reply to.");
      ok = false;
      firstInvalid = firstInvalid || emailField;
    } else {
      setError(emailField, "");
    }

    var message = form.elements["message"];
    if (message.value.trim().length < 10) {
      setError(message, "A sentence or two about your situation is enough.");
      ok = false;
      firstInvalid = firstInvalid || message;
    } else {
      setError(message, "");
    }

    if (!ok && firstInvalid) firstInvalid.focus();
    return ok;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (status) status.hidden = true;

    if (!validate()) {
      if (status) {
        status.hidden = false;
        status.classList.add("is-error");
        status.textContent = "Please check the highlighted fields and try again.";
      }
      return;
    }

    var data = new FormData(form);
    var lines = [
      "Name: " + String(data.get("name") || "").trim(),
      "Email: " + String(data.get("email") || "").trim()
    ];

    var phone = String(data.get("phone") || "").trim();
    if (phone) lines.push("Phone: " + phone);

    var topic = String(data.get("topic") || "").trim();
    if (topic) lines.push("Filing situation: " + topic);

    lines.push("", "Details:", String(data.get("message") || "").trim());

    var subject = "Website enquiry" + (topic ? " — " + topic : "");
    var href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));

    if (status) {
      status.hidden = false;
      status.classList.remove("is-error");
      status.innerHTML = "";
      var p = document.createElement("p");
      p.textContent = "Your email app should open with these details filled in. If it doesn't, email us directly at " + email + ".";
      status.appendChild(p);
      var link = document.createElement("p");
      var anchor = document.createElement("a");
      anchor.href = href;
      anchor.textContent = "Open the message manually";
      link.appendChild(anchor);
      status.appendChild(link);
    }

    window.location.href = href;
  });
})();
