/* ==========================================================================
   John Real Design and Build — Site Script
   No backend / no external services. Pure front-end interactivity.
   ========================================================================== */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var navDrawer = document.querySelector(".nav-drawer");
  var body = document.body;

  /* ---- Sticky header on scroll ---- */
  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav drawer ---- */
  if (navToggle && navDrawer) {
    navToggle.addEventListener("click", function () {
      var isOpen = navDrawer.classList.toggle("is-open");
      body.classList.toggle("nav-open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    navDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navDrawer.classList.remove("is-open");
        body.classList.remove("nav-open");
      });
    });
  }

  /* ---- Scroll reveal ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---- Gallery filtering ---- */
  var filterButtons = document.querySelectorAll(".filter-btn");
  var galleryItems = document.querySelectorAll(".gallery-item");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var filter = btn.getAttribute("data-filter");

      galleryItems.forEach(function (item) {
        var cats = (item.getAttribute("data-category") || "").split(" ");
        var show = filter === "all" || cats.indexOf(filter) !== -1;
        item.hidden = !show;
      });
    });
  });

  /* ---- Lightbox ---- */
  var lightbox = document.querySelector(".lightbox");
  var lightboxImg = lightbox ? lightbox.querySelector("img") : null;
  var lightboxTag = lightbox ? lightbox.querySelector(".tag") : null;
  var lightboxTitle = lightbox ? lightbox.querySelector(".title") : null;
  var lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  var lightboxPrev = lightbox ? lightbox.querySelector(".lightbox-prev") : null;
  var lightboxNext = lightbox ? lightbox.querySelector(".lightbox-next") : null;

  var galleryList = Array.prototype.slice.call(galleryItems);
  var currentIndex = 0;

  function visibleItems() {
    return galleryList.filter(function (item) { return !item.hidden; });
  }

  function openLightbox(item) {
    var visible = visibleItems();
    currentIndex = visible.indexOf(item);
    renderLightbox(visible);
    lightbox.classList.add("is-open");
    body.classList.add("nav-open");
  }

  function renderLightbox(visible) {
    var item = visible[currentIndex];
    if (!item) return;
    var img = item.querySelector("img");
    lightboxImg.src = img.getAttribute("data-full") || img.src;
    lightboxImg.alt = img.alt;
    lightboxTag.textContent = item.getAttribute("data-tag") || "";
    lightboxTitle.textContent = item.getAttribute("data-title") || "";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    body.classList.remove("nav-open");
  }

  galleryItems.forEach(function (item) {
    item.addEventListener("click", function () { openLightbox(item); });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", function () {
      var visible = visibleItems();
      currentIndex = (currentIndex - 1 + visible.length) % visible.length;
      renderLightbox(visible);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", function () {
      var visible = visibleItems();
      currentIndex = (currentIndex + 1) % visible.length;
      renderLightbox(visible);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && lightboxPrev) lightboxPrev.click();
    if (e.key === "ArrowRight" && lightboxNext) lightboxNext.click();
  });

  /* ---- Contact form (front-end only — no data is sent anywhere) ---- */
  var contactForm = document.querySelector(".contact-form form");
  var formSuccess = document.querySelector(".form-success");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (formSuccess) {
        formSuccess.classList.add("is-visible");
        formSuccess.setAttribute("tabindex", "-1");
        formSuccess.focus();
      }
      contactForm.reset();
    });
  }

  /* ---- Footer year ---- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
