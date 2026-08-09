/* ============================================
   Grand Horizon Hotel — Main JavaScript
   Features: Navbar, Mobile Menu, Dark Mode,
   FAQ, Forms, Scroll Top, Lightbox, Filters
   ============================================ */

(function () {
  "use strict";

  /* ---------- Page Loader ---------- */
  window.addEventListener("load", function () {
    const loader = document.querySelector(".page-loader");
    if (loader) {
      setTimeout(function () {
        loader.classList.add("hidden");
      }, 400);
    }
  });

  /* ---------- DOM Ready ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initNavbar();
    initMobileMenu();
    initDarkMode();
    initScrollTop();
    initSmoothScroll();
    initActiveNav();
    initFAQ();
    initContactForm();
    initNewsletterForm();
    initLoginForm();
    initLightbox();
    initRoomFilters();
  });

  /* ---------- Sticky Navbar ---------- */
  function initNavbar() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    function onScroll() {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }

    window.addEventListener("scroll", onScroll);
    onScroll(); // Check on load
  }

  /* ---------- Mobile Navigation ---------- */
  function initMobileMenu() {
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    if (!hamburger || !navMenu) return;

    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("open");
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        navMenu.classList.remove("open");
      });
    });

    // Close on outside click
    document.addEventListener("click", function (e) {
      if (
        navMenu.classList.contains("open") &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("open");
      }
    });
  }

  /* ---------- Dark Mode Toggle ---------- */
  function initDarkMode() {
    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;

    // Restore saved preference
    const saved = localStorage.getItem("gh-theme");
    if (saved === "dark") {
      document.body.classList.add("dark-mode");
      updateThemeIcon(true);
    }

    toggle.addEventListener("click", function () {
      const isDark = document.body.classList.toggle("dark-mode");
      localStorage.setItem("gh-theme", isDark ? "dark" : "light");
      updateThemeIcon(isDark);
    });
  }

  function updateThemeIcon(isDark) {
    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;
    const icon = toggle.querySelector("i");
    if (icon) {
      icon.className = isDark ? "fas fa-sun" : "fas fa-moon";
    }
  }

  /* ---------- Scroll To Top ---------- */
  function initScrollTop() {
    const btn = document.querySelector(".scroll-top");
    if (!btn) return;

    window.addEventListener("scroll", function () {
      if (window.scrollY > 400) {
        btn.classList.add("visible");
      } else {
        btn.classList.remove("visible");
      }
    });

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Smooth Scroll for anchor links ---------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId === "#") return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const navHeight = document.querySelector(".navbar")
            ? document.querySelector(".navbar").offsetHeight
            : 0;
          const top =
            target.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({ top: top, behavior: "smooth" });
        }
      });
    });
  }

  /* ---------- Active Navigation Highlight ---------- */
  function initActiveNav() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-menu a").forEach(function (link) {
      const href = link.getAttribute("href");
      if (href === currentPage || (currentPage === "" && href === "index.html")) {
        link.classList.add("active");
      }
    });
  }

  /* ---------- FAQ Accordion ---------- */
  function initFAQ() {
    const faqItems = document.querySelectorAll(".faq-item");
    if (faqItems.length === 0) return;

    faqItems.forEach(function (item) {
      const question = item.querySelector(".faq-question");
      if (!question) return;

      question.addEventListener("click", function () {
        // Close other items (accordion behaviour)
        faqItems.forEach(function (other) {
          if (other !== item) {
            other.classList.remove("active");
          }
        });
        item.classList.toggle("active");
      });
    });
  }

  /* ---------- Contact Form Validation ---------- */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;

      // Clear previous errors
      form.querySelectorAll(".form-group").forEach(function (g) {
        g.classList.remove("has-error");
      });

      const name = form.querySelector("#fullName");
      const email = form.querySelector("#email");
      const subject = form.querySelector("#subject");
      const message = form.querySelector("#message");

      if (name && name.value.trim().length < 2) {
        showError(name, "Please enter your full name.");
        valid = false;
      }

      if (email && !isValidEmail(email.value)) {
        showError(email, "Please enter a valid email address.");
        valid = false;
      }

      if (subject && subject.value.trim().length < 3) {
        showError(subject, "Please enter a subject.");
        valid = false;
      }

      if (message && message.value.trim().length < 10) {
        showError(message, "Message must be at least 10 characters.");
        valid = false;
      }

      if (valid) {
        const success = form.querySelector(".form-success");
        if (success) {
          success.classList.add("show");
          success.textContent =
            "Thank you! Your message has been sent successfully.";
        }
        form.reset();
        setTimeout(function () {
          if (success) success.classList.remove("show");
        }, 5000);
      }
    });
  }

  /* ---------- Newsletter Form ---------- */
  function initNewsletterForm() {
    const form = document.getElementById("newsletterForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const msg = document.querySelector(".newsletter-msg");

      if (input && isValidEmail(input.value)) {
        if (msg) {
          msg.textContent = "Successfully subscribed! Thank you.";
          msg.classList.add("show");
        }
        form.reset();
        setTimeout(function () {
          if (msg) msg.classList.remove("show");
        }, 4000);
      } else {
        if (msg) {
          msg.textContent = "Please enter a valid email address.";
          msg.classList.add("show");
        }
      }
    });
  }

  /* ---------- Login Form Validation ---------- */
  function initLoginForm() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    // Password visibility toggle
    const toggleBtn = form.querySelector(".password-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const passInput = form.querySelector("#password");
        if (!passInput) return;
        const isPass = passInput.type === "password";
        passInput.type = isPass ? "text" : "password";
        const icon = toggleBtn.querySelector("i");
        if (icon) {
          icon.className = isPass ? "fas fa-eye-slash" : "fas fa-eye";
        }
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll(".form-group").forEach(function (g) {
        g.classList.remove("has-error");
      });

      const email = form.querySelector("#loginEmail");
      const password = form.querySelector("#password");

      if (email && !isValidEmail(email.value)) {
        showError(email, "Please enter a valid email address.");
        valid = false;
      }

      if (password && password.value.length < 6) {
        showError(password, "Password must be at least 6 characters.");
        valid = false;
      }

      if (valid) {
        const success = form.querySelector(".form-success");
        if (success) {
          success.classList.add("show");
          success.textContent =
            "Login successful! (Demo only — no backend connected)";
        }
        form.reset();
        setTimeout(function () {
          if (success) success.classList.remove("show");
        }, 5000);
      }
    });
  }

  /* ---------- Gallery Lightbox ---------- */
  function initLightbox() {
    const items = document.querySelectorAll(".gallery-item");
    const lightbox = document.querySelector(".lightbox");
    if (items.length === 0 || !lightbox) return;

    const lightboxImg = lightbox.querySelector("img");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");
    let currentIndex = 0;

    // Collect all image sources
    const images = [];
    items.forEach(function (item, i) {
      const img = item.querySelector("img");
      if (img) {
        images.push(img.src);
        item.addEventListener("click", function () {
          currentIndex = i;
          openLightbox(images[currentIndex]);
        });
      }
    });

    function openLightbox(src) {
      if (lightboxImg) lightboxImg.src = src;
      lightbox.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightbox.classList.remove("active");
      document.body.style.overflow = "";
    }

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        openLightbox(images[currentIndex]);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        currentIndex = (currentIndex + 1) % images.length;
        openLightbox(images[currentIndex]);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("active")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        openLightbox(images[currentIndex]);
      }
      if (e.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % images.length;
        openLightbox(images[currentIndex]);
      }
    });
  }

  /* ---------- Room Filters ---------- */
  function initRoomFilters() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const roomCards = document.querySelectorAll(".room-card[data-category]");
    if (filterBtns.length === 0 || roomCards.length === 0) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        // Active state
        filterBtns.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");

        const category = btn.getAttribute("data-filter");

        roomCards.forEach(function (card) {
          if (category === "all" || card.getAttribute("data-category") === category) {
            card.style.display = "";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  /* ---------- Helpers ---------- */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function showError(input, message) {
    const group = input.closest(".form-group");
    if (!group) return;
    group.classList.add("has-error");
    const errEl = group.querySelector(".error-msg");
    if (errEl) errEl.textContent = message;
  }
})();
