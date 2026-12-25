/* ==========================================================================
   Mahalakshmi G – Portfolio Interactivity (Vanilla JavaScript)
   Features:
   - Mobile hamburger menu toggle (with Escape & outside-click handling)
   - Sticky navbar visual state on scroll
   - Smooth scroll for in-page navigation links
   - Active navigation link highlighting on scroll
   - Scroll-to-top button
   - Accessible contact form validation with pre-filled mailto launch
   - Dynamic copyright year
   - Subtle reveal-on-scroll respecting prefers-reduced-motion
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mark document as JS-enabled so CSS reveal styles gracefully degrade without JS
  if (!prefersReducedMotion) {
    document.documentElement.classList.add("js-enabled");
  }

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const scrollTopBtn = document.getElementById("scroll-top");
  const yearSpan = document.getElementById("current-year");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  // 1. Dynamic Copyright Year
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  // 2. Mobile Menu Toggle
  const setMenuOpen = (isOpen) => {
    if (!navToggle || !navMenu) return;
    navMenu.classList.toggle("open", isOpen);
    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const nextState = !navMenu.classList.contains("open");
      setMenuOpen(nextState);
    });

    // Close menu when pressing Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    // Close menu when clicking outside header
    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("open") &&
        header &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    // Ensure menu state resets when resizing to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && navMenu.classList.contains("open")) {
        setMenuOpen(false);
      }
    });
  }

  // 3. Smooth Scroll for In-Page Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });

      // Close mobile drawer after selecting a link
      setMenuOpen(false);
    });
  });

  // 4. Sticky Header & Scroll-to-Top Visibility + Active Section Highlight
  const updateActiveNavLink = () => {
    const scrollPos = window.scrollY + (header ? header.offsetHeight + 80 : 140);
    let currentId = sections[0] ? sections[0].id : "";

    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    // Highlight Contact when scrolled to bottom of document
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom && sections.length > 0) {
      currentId = sections[sections.length - 1].id;
    }

    // Map #highlights (sub-section right below #about) back to About link
    const navTargetId = currentId === "highlights" ? "about" : currentId;

    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${navTargetId}`;
      link.classList.toggle("active", matches);
      if (matches) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const handleScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", y > 24);
    }
    if (scrollTopBtn) {
      scrollTopBtn.hidden = y < 420;
    }
    updateActiveNavLink();
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  // 5. Reveal-on-Scroll Animation
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  if (revealElements.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
      );

      revealElements.forEach((el) => revealObserver.observe(el));
    }
  }

  // 6. Contact Form Validation & Pre-Filled mailto: Launch
  if (contactForm && formStatus) {
    const setStatus = (message, type) => {
      formStatus.textContent = message;
      formStatus.className = `form-status ${type}`;
    };

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const subject = contactForm.elements.subject.value.trim();
      const message = contactForm.elements.message.value.trim();

      if (!name || !email || !subject || !message) {
        setStatus("Please fill in all fields before preparing your email.", "error");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        setStatus("Please enter a valid email address.", "error");
        contactForm.elements.email.focus();
        return;
      }

      const recipient = "mahalakshmigvi@gmail.com";
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl =
        `mailto:${recipient}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

      setStatus("Opening your default email app with a pre-filled draft…", "success");
      window.location.href = mailtoUrl;
    });
  }
})();
