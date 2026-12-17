(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const isStoreLive = Boolean(config.STORE_LIVE);
  const storeUrl = config.STORE_URL || "https://store.ordnanceos.org";

  // Wire Store navigation, banner, and footer from site.config.js
  const navStoreLink = document.querySelector("[data-store-nav]");
  const navStoreSoon = document.querySelector("[data-store-soon]");
  const storeTitle = document.querySelector("[data-store-title]");
  const storeDesc = document.querySelector("[data-store-desc]");
  const storeAction = document.querySelector("[data-store-action]");
  const footerStoreLink = document.querySelector("[data-store-footer]");

  if (isStoreLive) {
    if (navStoreLink) {
      navStoreLink.setAttribute("href", storeUrl);
      navStoreLink.setAttribute("target", "_blank");
      navStoreLink.setAttribute("rel", "noopener noreferrer");
    }
    if (navStoreSoon) {
      navStoreSoon.hidden = true;
    }
    if (storeTitle) {
      storeTitle.textContent = "Official OrdnanceOS Merch Store";
    }
    if (storeDesc) {
      storeDesc.textContent =
        "Pick up OrdnanceOS patches, apparel, stickers, and field-ready gear to support ongoing open-source development.";
    }
    if (storeAction) {
      const cta = document.createElement("a");
      cta.className = "btn btn-primary";
      cta.href = storeUrl;
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
      cta.textContent = "Visit Merch Store";
      storeAction.replaceChildren(cta);
    }
    if (footerStoreLink) {
      footerStoreLink.setAttribute("href", storeUrl);
      footerStoreLink.setAttribute("target", "_blank");
      footerStoreLink.setAttribute("rel", "noopener noreferrer");
      footerStoreLink.textContent = "Merch Store";
    }
  }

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
