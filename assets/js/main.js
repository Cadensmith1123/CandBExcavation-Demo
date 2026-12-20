/**
 * C & B Construction, Excavation & Forestry Inc.
 * Lightweight accessible UI enhancements (zero dependencies).
 */
(function () {
  "use strict";

  /* 1. Mobile Navigation Drawer */
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (navToggle && siteNav) {
    const menuIcon = navToggle.innerHTML;
    const closeIcon =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line></svg>';

    const backdrop = document.createElement("div");
    backdrop.className = "nav-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    document.body.appendChild(backdrop);

    const closeNav = () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Toggle navigation menu");
      navToggle.innerHTML = menuIcon;
      siteNav.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      document.body.style.overflow = "";
    };

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeNav();
      } else {
        navToggle.setAttribute("aria-expanded", "true");
        navToggle.setAttribute("aria-label", "Close navigation menu");
        navToggle.innerHTML = closeIcon;
        siteNav.classList.add("is-open");
        backdrop.classList.add("is-open");
        document.body.style.overflow = "hidden";
      }
    });

    backdrop.addEventListener("click", closeNav);

    siteNav.querySelectorAll("a.nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (siteNav.classList.contains("is-open")) closeNav();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960 && siteNav.classList.contains("is-open")) {
        closeNav();
      }
    });
  }

  /* 2. Accessible Services Dropdown */
  const dropdowns = document.querySelectorAll(".nav-dropdown");

  dropdowns.forEach((dropdown) => {
    const btn = dropdown.querySelector(".nav-dropdown-btn");
    if (!btn) return;

    const setOpen = (open) => {
      btn.setAttribute("aria-expanded", String(open));
      dropdown.classList.toggle("is-open", open);
    };

    btn.addEventListener("click", (event) => {
      event.preventDefault();
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      dropdowns.forEach((other) => {
        if (other !== dropdown) {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(".nav-dropdown-btn");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        }
      });
      setOpen(!isOpen);
    });

    dropdown.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        btn.focus();
      }
    });
  });

  document.addEventListener("click", (event) => {
    dropdowns.forEach((dropdown) => {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("is-open");
        const btn = dropdown.querySelector(".nav-dropdown-btn");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* 3. Dynamic Copyright Year */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* 4. Accessible Lightbox Gallery (Spider Excavator) */
  const galleryTriggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
  const lightbox = document.getElementById("gallery-lightbox");

  if (galleryTriggers.length > 0 && lightbox) {
    const imgEl = lightbox.querySelector("img");
    const captionEl = lightbox.querySelector(".lightbox-caption");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");
    let currentIndex = 0;
    let lastFocused = null;

    const showImage = (index) => {
      currentIndex = (index + galleryTriggers.length) % galleryTriggers.length;
      const trigger = galleryTriggers[currentIndex];
      const src = trigger.getAttribute("data-lightbox-src") || "";
      const alt = trigger.getAttribute("data-lightbox-alt") || "";
      imgEl.src = src;
      imgEl.alt = alt;
      if (captionEl) captionEl.textContent = alt;
    };

    const openLightbox = (index, trigger) => {
      lastFocused = trigger;
      showImage(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused) lastFocused.focus();
    };

    galleryTriggers.forEach((trigger, index) => {
      trigger.addEventListener("click", () => openLightbox(index, trigger));
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showImage(currentIndex + 1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showImage(currentIndex - 1);
      if (event.key === "ArrowRight") showImage(currentIndex + 1);
    });
  }

  /* 5. Accessible Contact Form Validation */
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    const statusEl = document.getElementById("form-status");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const setFieldError = (field, message) => {
      const errorEl = document.getElementById(field.id + "-error");
      field.setAttribute("aria-invalid", message ? "true" : "false");
      if (errorEl) errorEl.textContent = message;
    };

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      const requiredFields = [
        { el: contactForm.querySelector("#first-name"), msg: "Please enter your first name." },
        { el: contactForm.querySelector("#last-name"), msg: "Please enter your last name." },
        { el: contactForm.querySelector("#email"), msg: "Please enter a valid email address.", isEmail: true },
        { el: contactForm.querySelector("#message"), msg: "Please share a few details about your project." },
      ];

      requiredFields.forEach(({ el, msg, isEmail }) => {
        if (!el) return;
        const val = el.value.trim();
        const invalid = isEmail ? !emailPattern.test(val) : val.length === 0;
        if (invalid) {
          setFieldError(el, msg);
          if (!firstInvalid) firstInvalid = el;
        } else {
          setFieldError(el, "");
        }
      });

      if (firstInvalid) {
        statusEl.className = "form-status is-error";
        statusEl.textContent = "Please fix the highlighted fields before submitting your request.";
        firstInvalid.focus();
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      statusEl.className = "form-status";
      statusEl.style.display = "block";
      statusEl.textContent = "Sending your request...";

      const formData = new FormData(contactForm);

      fetch("https://formsubmit.co/ajax/info@candbconstruction.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      })
        .then((response) => {
          if (!response.ok) throw new Error("Submission failed");
          return response.json();
        })
        .then(() => {
          statusEl.style.display = "";
          statusEl.className = "form-status is-success";
          statusEl.textContent =
            "Thank you! Your quote request has been sent to info@candbconstruction.com. We will follow up shortly — or call (503) 502-1334 for urgent needs.";
          contactForm.reset();
        })
        .catch(() => {
          statusEl.style.display = "";
          statusEl.className = "form-status is-error";
          statusEl.textContent =
            "We couldn't send your request automatically. Please email info@candbconstruction.com directly or call (503) 502-1334.";
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Request";
          }
        });
    });

    contactForm.querySelectorAll("input, textarea, select").forEach((field) => {
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") {
          setFieldError(field, "");
        }
      });
    });
  }

  /* 6. Blog Category Filter */
  const filterPills = document.querySelectorAll(".filter-pill[data-filter]");
  const blogCards = document.querySelectorAll("[data-category]");

  if (filterPills.length > 0 && blogCards.length > 0) {
    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const target = pill.getAttribute("data-filter");
        filterPills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-pressed", String(active));
        });
        blogCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          card.hidden = !(target === "all" || cat === target);
        });
      });
    });
  }

  /* 7. Accessible Reviews Carousel */
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const prevBtn = carousel.querySelector(".carousel-prev");
    const nextBtn = carousel.querySelector(".carousel-next");
    const dots = Array.from(carousel.querySelectorAll(".carousel-dot"));
    const status = carousel.querySelector("[data-carousel-status]");
    if (!track || slides.length === 0) return;

    let current = 0;
    let timer = null;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const goTo = (index) => {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      slides.forEach((slide, i) => slide.setAttribute("aria-hidden", String(i !== current)));
      dots.forEach((dot, i) => dot.setAttribute("aria-current", i === current ? "true" : "false"));
      if (status) status.textContent = `Review ${current + 1} of ${slides.length}`;
    };

    const stopAuto = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    const startAuto = () => {
      if (prefersReduced || timer) return;
      timer = setInterval(() => goTo(current + 1), 6500);
    };

    if (prevBtn) prevBtn.addEventListener("click", () => { stopAuto(); goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", () => { stopAuto(); goTo(current + 1); });
    dots.forEach((dot, i) => dot.addEventListener("click", () => { stopAuto(); goTo(i); }));

    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") { stopAuto(); goTo(current - 1); }
      if (event.key === "ArrowRight") { stopAuto(); goTo(current + 1); }
    });

    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
    carousel.addEventListener("focusin", stopAuto);
    carousel.addEventListener("focusout", startAuto);

    goTo(0);
    startAuto();
  });

  /* 8. Accessible Back-to-Top Button */
  const topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "back-to-top";
  topBtn.setAttribute("aria-label", "Back to top");
  topBtn.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5z"/></svg>';
  document.body.appendChild(topBtn);

  const toggleTopBtn = () => {
    topBtn.classList.toggle("is-visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", toggleTopBtn, { passive: true });
  toggleTopBtn();

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
