/* ============================================
   Grand Horizon Hotel — Slider Script
   Handles hero image slider / carousel
   ============================================ */

(function () {
  "use strict";

  /**
   * Initialize the hero slider if present on the page.
   * Looks for .hero-slider with .hero-slide children.
   */
  function initHeroSlider() {
    const slider = document.querySelector(".hero-slider");
    if (!slider) return; // Guard: only run on pages with a slider

    const slides = slider.querySelectorAll(".hero-slide");
    const dotsContainer = document.querySelector(".hero-controls");
    const prevBtn = document.querySelector(".hero-arrow.prev");
    const nextBtn = document.querySelector(".hero-arrow.next");

    if (slides.length === 0) return;

    let current = 0;
    let autoTimer = null;
    const INTERVAL = 5000; // Auto-advance every 5 seconds

    /** Show a specific slide by index */
    function showSlide(index) {
      // Wrap around
      if (index >= slides.length) index = 0;
      if (index < 0) index = slides.length - 1;

      slides.forEach(function (slide, i) {
        slide.classList.toggle("active", i === index);
      });

      // Update dots
      if (dotsContainer) {
        const dots = dotsContainer.querySelectorAll(".hero-dot");
        dots.forEach(function (dot, i) {
          dot.classList.toggle("active", i === index);
        });
      }

      current = index;
    }

    /** Go to next slide */
    function next() {
      showSlide(current + 1);
    }

    /** Go to previous slide */
    function prev() {
      showSlide(current - 1);
    }

    /** Start auto-play */
    function startAuto() {
      stopAuto();
      autoTimer = setInterval(next, INTERVAL);
    }

    /** Stop auto-play */
    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    // Build dots if container exists and has no dots yet
    if (dotsContainer && dotsContainer.children.length === 0) {
      slides.forEach(function (_, i) {
        const dot = document.createElement("button");
        dot.className = "hero-dot" + (i === 0 ? " active" : "");
        dot.setAttribute("aria-label", "Go to slide " + (i + 1));
        dot.addEventListener("click", function () {
          showSlide(i);
          startAuto(); // Reset timer on manual click
        });
        dotsContainer.appendChild(dot);
      });
    }

    // Arrow buttons
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        prev();
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        next();
        startAuto();
      });
    }

    // Pause on hover
    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);

    // Keyboard support
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        prev();
        startAuto();
      } else if (e.key === "ArrowRight") {
        next();
        startAuto();
      }
    });

    // Initialize
    showSlide(0);
    startAuto();
  }

  // Run when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHeroSlider);
  } else {
    initHeroSlider();
  }
})();
