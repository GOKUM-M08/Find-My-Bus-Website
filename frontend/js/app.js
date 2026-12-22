/**
 * Find My Bus — Client-Side SPA Router & Application Controller.
 */

import { BRAND_LOGO_SVG } from "./icons.js";
import { addJourney } from "./components/journey.js";
import { initHomePage, renderHomePage } from "./pages/home.js";
import {
  initContactPage,
  initFeaturesPage,
  initHowItWorksPage,
  initLiveDemoPage,
  initParentAppPage,
  renderAboutPage,
  renderAdminPlatformPage,
  renderContactPage,
  renderFeaturesPage,
  renderHowItWorksPage,
  renderLiveDemoPage,
  renderParentAppPage,
} from "./pages/marketing.js";
import {
  initRequestDemoPage,
  initRequestQuotePage,
  renderRequestDemoPage,
  renderRequestQuotePage,
} from "./pages/forms.js";
import { initAdminPage, renderAdminPage } from "./pages/admin.js";
import { renderFaqPage, renderPrivacyPolicyPage, renderTermsPage } from "./pages/legalAndFaq.js";

const ROUTES = {
  "/": { title: "Find My Bus — College Transportation Intelligence", render: renderHomePage, init: initHomePage },
  "/about": { title: "About Us — Find My Bus", render: renderAboutPage },
  "/features": { title: "Features — Find My Bus", render: renderFeaturesPage, init: initFeaturesPage },
  "/parent-app": { title: "Parents — Find My Bus", render: renderParentAppPage, init: initParentAppPage },
  "/admin-platform": { title: "Admin — Find My Bus", render: renderAdminPlatformPage },
  "/how-it-works": { title: "How It Works — Find My Bus", render: renderHowItWorksPage, init: initHowItWorksPage },
  "/live-demo": { title: "Interactive Bus Tracking Demo — Find My Bus", render: renderLiveDemoPage, init: initLiveDemoPage },
  "/faq": { title: "FAQ — Find My Bus", render: renderFaqPage },
  "/request-demo": { title: "Request a Demo — Find My Bus", render: renderRequestDemoPage, init: initRequestDemoPage },
  "/request-quote": { title: "Request a Quote — Find My Bus", render: renderRequestQuotePage, init: initRequestQuotePage },
  "/contact": { title: "Contact Us — Find My Bus", render: renderContactPage, init: initContactPage },
  "/privacy-policy": { title: "Privacy Policy — Find My Bus", render: renderPrivacyPolicyPage },
  "/terms": { title: "Terms & Conditions — Find My Bus", render: renderTermsPage },
  "/admin": { title: "Admin Inquiry Portal — Find My Bus", render: renderAdminPage, init: initAdminPage },
};

let activeCleanup = null;
let revealObserver = null;

function mountBrandLogos() {
  const navSlot = document.getElementById("nav-logo-slot");
  const footerSlot = document.getElementById("footer-logo-slot");
  if (navSlot) navSlot.innerHTML = `<img src="/assets/logo.png" alt="" width="42" height="42">`;
  if (footerSlot) footerSlot.innerHTML = `<img src="/assets/logo.png" alt="" width="42" height="42">`;
}

function updateActiveLinks(path) {
  document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((el) => {
    const href = el.getAttribute("href");
    const isActive = href === path;
    el.classList.toggle("active", isActive);
    if (isActive) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
}

function setupScrollReveals() {
  if (revealObserver) revealObserver.disconnect();
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );
  els.forEach((el) => revealObserver.observe(el));
}

function setupFaqAccordions(root) {
  root.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      item.parentElement.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("open");
        const q = other.querySelector(".faq-question");
        if (q) q.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function closeMobileMenu() {
  const drawer = document.getElementById("mobile-drawer");
  const btn = document.getElementById("mobile-menu-btn");
  if (drawer && btn) {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    btn.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }
}

function normalizePath(rawPath) {
  const clean = (rawPath || "/").split("?")[0].split("#")[0];
  if (clean.length > 1 && clean.endsWith("/")) return clean.slice(0, -1);
  return clean || "/";
}

function renderRoute(rawPath, { pushState = false, scrollTop = true } = {}) {
  const path = normalizePath(rawPath);
  const route = ROUTES[path] || ROUTES["/"];
  const main = document.getElementById("main-content");
  if (!main) return;

  if (typeof activeCleanup === "function") {
    try {
      activeCleanup();
    } catch {
      // Ignore cleanup errors on route transition
    }
    activeCleanup = null;
  }

  if (pushState && window.location.protocol !== "file:" && !window.location.pathname.startsWith("/frontend/")) {
    if (window.location.pathname !== path) {
      window.history.pushState({ path }, "", path);
    }
  }

  document.title = route.title;
  main.innerHTML = `<div class="page-fade">${route.render()}</div>`;
  updateActiveLinks(ROUTES[path] ? path : "/");
  closeMobileMenu();

  if (scrollTop) window.scrollTo({ top: 0, behavior: "instant" });

  setupFaqAccordions(main);
  addJourney(main, path);
  setupScrollReveals();

  // Wire smooth anchor scroll buttons inside page
  main.querySelectorAll("[data-scroll-to]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.getElementById(el.dataset.scrollTo);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (typeof route.init === "function") {
    const maybeCleanup = route.init();
    if (typeof maybeCleanup === "function") activeCleanup = maybeCleanup;
  }
}

function initHeaderControls() {
  const header = document.getElementById("site-header");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");

  const onScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 18);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (mobileBtn && drawer) {
    mobileBtn.addEventListener("click", () => {
      const opening = !drawer.classList.contains("open");
      drawer.classList.toggle("open", opening);
      drawer.setAttribute("aria-hidden", String(!opening));
      mobileBtn.classList.toggle("open", opening);
      mobileBtn.setAttribute("aria-expanded", String(opening));
    });
  }
}

function initRouter() {
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-link]");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    e.preventDefault();
    renderRoute(href, { pushState: true, scrollTop: true });
  });

  window.addEventListener("popstate", () => {
    renderRoute(window.location.pathname, { pushState: false, scrollTop: true });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  mountBrandLogos();
  initHeaderControls();
  initRouter();
  renderRoute(window.location.pathname, { pushState: false, scrollTop: false });
});
