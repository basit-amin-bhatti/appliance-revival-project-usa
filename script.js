"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const setHeaderState = () => {
    const isScrolled = window.scrollY > 24;
    header.classList.toggle("scrolled", isScrolled);
  };

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    mobileMenu.classList.remove("is-open");
    mobileMenu.hidden = true;
    document.body.classList.remove("menu-open");
  };

  menuToggle.addEventListener("click", () => {
    const shouldOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(shouldOpen));
    menuToggle.setAttribute("aria-label", shouldOpen ? "Close navigation menu" : "Open navigation menu");
    mobileMenu.hidden = !shouldOpen;
    mobileMenu.classList.toggle("is-open", shouldOpen);
    document.body.classList.toggle("menu-open", shouldOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuToggle.focus();
    }
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 1120) closeMenu(); });
  window.addEventListener("scroll", setHeaderState, { passive: true });
  setHeaderState();

  document.getElementById("current-year").textContent = new Date().getFullYear();

  const aiAssistantButton = document.getElementById("ai-assistant-button");
  const aiAssistantPanel = document.getElementById("ai-assistant-panel");
  const aiAssistantClose = document.getElementById("ai-assistant-close");
  const aiAssistantRequest = document.getElementById("ai-assistant-request");

  // CHATBOT INTEGRATION: Replace this temporary panel toggle with the production chatbot SDK or embed launcher.
  const closeAiAssistant = (returnFocus = false) => {
    aiAssistantPanel.hidden = true;
    aiAssistantButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("ai-panel-open");
    if (returnFocus) aiAssistantButton.focus();
  };

  const openAiAssistant = () => {
    aiAssistantPanel.hidden = false;
    aiAssistantButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("ai-panel-open");
    aiAssistantClose.focus();
  };

  aiAssistantButton.addEventListener("click", () => {
    if (aiAssistantPanel.hidden) openAiAssistant(); else closeAiAssistant();
  });
  aiAssistantClose.addEventListener("click", () => closeAiAssistant(true));
  aiAssistantRequest.addEventListener("click", () => closeAiAssistant());
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !aiAssistantPanel.hidden) closeAiAssistant(true);
  });

  const revealElements = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px" });
    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const navLinks = document.querySelectorAll(".desktop-nav a");
  const observedSections = [...navLinks]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });
    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  document.querySelectorAll(".faq-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      const answer = document.getElementById(button.getAttribute("aria-controls"));
      button.setAttribute("aria-expanded", String(!isOpen));
      answer.hidden = isOpen;
    });
  });

  const reviewTrack = document.getElementById("review-track");
  const reviewPrev = document.getElementById("review-prev");
  const reviewNext = document.getElementById("review-next");
  const reviewStep = () => {
    const card = reviewTrack.querySelector(".review-card");
    return card ? card.getBoundingClientRect().width + 16 : reviewTrack.clientWidth;
  };
  reviewPrev.addEventListener("click", () => reviewTrack.scrollBy({ left: -reviewStep(), behavior: reducedMotion ? "auto" : "smooth" }));
  reviewNext.addEventListener("click", () => reviewTrack.scrollBy({ left: reviewStep(), behavior: reducedMotion ? "auto" : "smooth" }));
  reviewTrack.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") reviewNext.click();
    if (event.key === "ArrowLeft") reviewPrev.click();
  });

  // Accessible, independent dryer-vent before/after comparison sliders.
  document.querySelectorAll("[data-comparison]").forEach((comparison) => {
    const handle = comparison.querySelector(".comparison-handle");
    let value = Number(handle.getAttribute("aria-valuenow")) || 52;
    let isDragging = false;

    const setValue = (nextValue) => {
      value = Math.min(100, Math.max(0, Math.round(nextValue)));
      comparison.style.setProperty("--position", `${value}%`);
      handle.setAttribute("aria-valuenow", String(value));
      handle.setAttribute("aria-valuetext", `${value} percent before image visible`);
    };

    const setFromPointer = (clientX) => {
      const bounds = comparison.getBoundingClientRect();
      setValue(((clientX - bounds.left) / bounds.width) * 100);
    };

    handle.addEventListener("pointerdown", (event) => {
      isDragging = true;
      comparison.classList.add("is-dragging");
      handle.setPointerCapture(event.pointerId);
      setFromPointer(event.clientX);
      event.preventDefault();
    });

    handle.addEventListener("pointermove", (event) => {
      if (!isDragging) return;
      setFromPointer(event.clientX);
    });

    const endDrag = (event) => {
      if (!isDragging) return;
      isDragging = false;
      comparison.classList.remove("is-dragging");
      if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
    };

    handle.addEventListener("pointerup", endDrag);
    handle.addEventListener("pointercancel", endDrag);

    handle.addEventListener("keydown", (event) => {
      const step = event.shiftKey ? 5 : 2;
      if (event.key === "ArrowLeft" || event.key === "ArrowDown") setValue(value - step);
      else if (event.key === "ArrowRight" || event.key === "ArrowUp") setValue(value + step);
      else if (event.key === "Home") setValue(0);
      else if (event.key === "End") setValue(100);
      else return;
      event.preventDefault();
    });

    comparison.addEventListener("click", (event) => {
      if (event.target === handle || handle.contains(event.target)) return;
      setFromPointer(event.clientX);
      handle.focus();
    });

    setValue(value);
  });

  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const submitButton = form.querySelector("button[type='submit']");
  const fields = {
    "full-name": { message: "Please enter your full name." },
    phone: { message: "Please enter a valid phone number.", validate: (value) => /^[+()\d\s.-]{7,}$/.test(value) },
    email: { message: "Please enter a valid email address.", validate: (value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) },
    service: { message: "Please select the service you need." },
    message: { message: "Please briefly describe how we can help." }
  };

  const showFieldError = (field, message = "") => {
    const error = document.getElementById(`${field.id}-error`);
    if (error) error.textContent = message;
    field.setAttribute("aria-invalid", message ? "true" : "false");
  };

  const validateField = (field) => {
    const rule = fields[field.id];
    if (!rule) return true;
    const value = field.value.trim();
    const valid = (!field.required || value) && (!rule.validate || rule.validate(value));
    showFieldError(field, valid ? "" : rule.message);
    return Boolean(valid);
  };

  Object.keys(fields).forEach((id) => {
    const field = document.getElementById(id);
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => { if (field.getAttribute("aria-invalid") === "true") validateField(field); });
    field.addEventListener("change", () => validateField(field));
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    formStatus.className = "form-status";
    formStatus.textContent = "";

    if (form.elements.company_website.value) return;

    let valid = true;
    Object.keys(fields).forEach((id) => { if (!validateField(document.getElementById(id))) valid = false; });
    const contactMethod = form.querySelector("input[name='contact_method']:checked");
    document.getElementById("contact-method-error").textContent = contactMethod ? "" : "Please choose a preferred contact method.";
    if (!contactMethod) valid = false;

    if (!valid) {
      formStatus.className = "form-status error";
      formStatus.textContent = "Please review the highlighted fields and try again.";
      form.querySelector("[aria-invalid='true']")?.focus();
      return;
    }

    const endpoint = form.dataset.endpoint.trim();
    if (!endpoint) {
      formStatus.className = "form-status error";
      formStatus.innerHTML = "Online requests are not connected yet. Please call <a href='tel:+19033090157'><strong>903-309-0157</strong></a>. Site owner: follow the form setup instructions in README.md.";
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending…";
    try {
      const response = await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      Object.keys(fields).forEach((id) => showFieldError(document.getElementById(id)));
      formStatus.className = "form-status success";
      formStatus.textContent = "Your request was sent successfully. Appliance Revival will follow up using your preferred contact method.";
    } catch {
      formStatus.className = "form-status error";
      formStatus.innerHTML = "We could not send your request. Please call <a href='tel:+19033090157'><strong>903-309-0157</strong></a>.";
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = "Send Service Request <span aria-hidden='true'>→</span>";
    }
  });
});
