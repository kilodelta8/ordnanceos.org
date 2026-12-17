(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const storeUrl = config.STORE_URL || "https://store.ordnanceos.org";

  // Keep Store navigation, banner CTA, and footer synced with site.config.js
  const storeLinks = document.querySelectorAll(
    "[data-store-nav], [data-store-cta], [data-store-footer]"
  );

  storeLinks.forEach((link) => {
    link.setAttribute("href", storeUrl);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  // Mobile navigation drawer toggle
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  if (toggleBtn && nav) {
    const closeMenu = () => {
      nav.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      nav.classList.toggle("is-open", !expanded);
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }
})();
