/**
 * Visual-first inner pages matching the simplified, animation-rich Find My Bus design:
 * About (/about), Features (/features), Parent App (/parent-app),
 * Admin Platform (/admin-platform), How It Works (/how-it-works),
 * Live Demo (/live-demo), Contact (/contact).
 */

import { icon } from "../icons.js";
import { animIcon } from "../animatedIcons.js";
import { PARENT_FEATURES, ADMIN_FEATURES, STATUS_META } from "../data.js";
import {
  initParentPhoneMockups,
  renderAdminDashboardMockup,
  renderParentPhoneMockups,
} from "../components/mockups.js";
import { initLiveTrackingMap, renderLiveTrackingSection } from "../components/liveMap.js";
import { initScrollStory, renderScrollStory } from "../components/scrollStory.js";
import { renderArchitectureDiagram, renderFaqAccordion } from "./home.js";

function simpleHero(kicker, title, animName = "bus") {
  return `
    <section class="inner-hero">
      <div class="container inner-hero-row">
        <div>
          <span class="mini-kicker">${kicker}</span>
          <h1>${title}</h1>
        </div>
        ${animIcon(animName, 84, "inner-hero-anim")}
      </div>
    </section>
  `;
}

function statusBadge(status) {
  const meta = STATUS_META[status] || STATUS_META.available;
  return `<span class="tile-tag ${status === "available" ? "ok" : status === "planned" ? "plan" : "hw"}">${meta.label}</span>`;
}

const FEATURE_ANIM_MAP = {
  smartphone: "shield",
  mapPin: "pin",
  bell: "bell",
  radio: "route",
  mic: "voice",
  messageSquare: "chat",
  activity: "bus",
  gauge: "gauge",
  route: "route",
  fuel: "fuel",
  server: "health",
  barChart: "bars",
  lightbulb: "loop",
  sparkles: "ai",
  clipboard: "remind",
  shield: "shield",
};

/* ==================== ABOUT ==================== */
export function renderAboutPage() {
  return `
    ${simpleHero("About Us", "Clearer Journeys. Smarter Fleets.", "bus")}
    <section class="section bg-white">
      <div class="container">
        <div class="story-row mb-12">
          <div class="story-card reveal">
            ${animIcon("pin", 64)}
            <h3>Vision</h3>
            <span>Predictable journeys. Confident parents.</span>
          </div>
          <div class="story-card reveal accent-purple">
            ${animIcon("loop", 64)}
            <h3>Mission</h3>
            <span>Understand every journey, not just map it.</span>
          </div>
          <div class="story-card reveal">
            ${animIcon("shield", 64)}
            <h3>Honest Scope</h3>
            <span>Available, Planned &amp; Hardware clearly marked.</span>
          </div>
        </div>

        <div class="founders-clean reveal mt-10">
          <img src="./assets/logo.png" alt="Find My Bus" width="68" height="68" />
          <div>
            <span class="mini-kicker yellow">Founding Team</span>
            <h3>Gokul Kannan M &amp; Gokul M</h3>
            <p class="muted-short">Thiruvallur, Tamil Nadu &bull; Built for educational institutions.</p>
          </div>
          <div class="fc-btns">
            <a href="/request-demo" data-link class="btn btn-purple">Request a Demo</a>
            <a href="/contact" data-link class="btn btn-outline-purple">Contact</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ==================== FEATURES ==================== */
export function renderFeaturesPage() {
  const all = [
    ...PARENT_FEATURES.map((f) => ({ ...f, short: f.title, group: "Parent App" })),
    ...ADMIN_FEATURES.map((f) => ({ ...f, short: f.title, group: "Admin" })),
  ];

  return `
    ${simpleHero("Features", "Everything at a Glance.", "bars")}
    <section class="section bg-lavender">
      <div class="container">
        <div class="filter-bar" id="features-filter-bar">
          <button type="button" class="filter-chip active" data-filter="all">All (${all.length})</button>
          <button type="button" class="filter-chip" data-filter="available">Available</button>
          <button type="button" class="filter-chip" data-filter="planned">Planned</button>
          <button type="button" class="filter-chip" data-filter="hardware">Hardware</button>
        </div>

        <div class="icon-tile-grid big mt-8" id="features-grid-filtered">
          ${all.map((f) => `
            <article class="icon-tile big" data-status="${f.status}">
              ${animIcon(FEATURE_ANIM_MAP[f.icon] || "pin", 58)}
              <span class="tiny-group">${f.group}</span>
              <strong>${f.title}</strong>
              ${statusBadge(f.status)}
            </article>
          `).join("")}
        </div>
        <div class="tiny-note">Fuel monitoring requires compatible vehicle sensors. Tamil voice &amp; complaint workflow are planned.</div>
      </div>
    </section>
  `;
}

export function initFeaturesPage() {
  const bar = document.getElementById("features-filter-bar");
  const grid = document.getElementById("features-grid-filtered");
  if (!bar || !grid) return;

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    const filter = btn.dataset.filter;
    bar.querySelectorAll(".filter-chip").forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");
    grid.querySelectorAll(".icon-tile").forEach((card) => {
      card.style.display = filter === "all" || card.dataset.status === filter ? "" : "none";
    });
  });
}

/* ==================== PARENT APP ==================== */
export function renderParentAppPage() {
  return `
    ${simpleHero("Parent App", "Track Your Bus in Seconds.", "bell")}
    <section class="section bg-lavender">
      <div class="container">
        ${renderParentPhoneMockups()}
        <div class="icon-tile-grid mt-12">
          ${PARENT_FEATURES.map((f) => `
            <div class="icon-tile reveal">
              ${animIcon(FEATURE_ANIM_MAP[f.icon] || "pin", 52)}
              <strong>${f.title}</strong>
              ${statusBadge(f.status)}
            </div>
          `).join("")}
        </div>
        <div class="text-center mt-10">
          <a href="/request-demo" data-link class="btn btn-purple btn-lg">Request a Demo</a>
        </div>
      </div>
    </section>
  `;
}

export function initParentAppPage() {
  initParentPhoneMockups();
}

/* ==================== ADMIN PLATFORM ==================== */
export function renderAdminPlatformPage() {
  return `
    ${simpleHero("Admin Platform", "Every Bus. One Dashboard.", "gauge")}
    <section class="section bg-white">
      <div class="container">
        ${renderAdminDashboardMockup()}
        <div class="icon-tile-grid cols-3 mt-10">
          ${ADMIN_FEATURES.map((f) => `
            <div class="icon-tile reveal">
              ${animIcon(FEATURE_ANIM_MAP[f.icon] || "bars", 52)}
              <strong>${f.title}</strong>
              ${statusBadge(f.status)}
            </div>
          `).join("")}
        </div>
        <div class="tiny-note">Fuel readings need compatible sensors. Charts above are illustrative previews.</div>
      </div>
    </section>
  `;
}

/* ==================== HOW IT WORKS ==================== */
export function renderHowItWorksPage() {
  return `
    ${renderScrollStory()}
    <section class="section bg-lavender">
      <div class="container">
        ${renderArchitectureDiagram()}
        <div class="story-row mt-12">
          <div class="story-card reveal">${animIcon("bus", 52)}<h3>1. Pilot Setup</h3><span>Pick buses &amp; stops</span></div>
          <div class="story-card reveal">${animIcon("health", 52)}<h3>2. Test Live</h3><span>Verify GPS updates</span></div>
          <div class="story-card reveal">${animIcon("bell", 52)}<h3>3. Roll Out</h3><span>Invite parents &amp; staff</span></div>
        </div>
      </div>
    </section>
    <section class="section bg-white">
      <div class="container narrow-container">
        <div class="simple-head">
          <span class="mini-kicker">Quick Answers</span>
          <h2>FAQ</h2>
        </div>
        ${renderFaqAccordion()}
      </div>
    </section>
  `;
}

export function initHowItWorksPage() {
  return initScrollStory();
}

/* ==================== LIVE DEMO ==================== */
export function renderLiveDemoPage() {
  return `
    ${simpleHero("Live Demo", "Interactive Simulated Map.", "pin")}
    <section class="section bg-white pt-8">
      <div class="container">
        ${renderLiveTrackingSection({ compact: false })}
        <div class="tiny-note">Simulated coordinates for public preview only.</div>
      </div>
    </section>
  `;
}

export function initLiveDemoPage() {
  let cleanup = () => {};
  initLiveTrackingMap().then((fn) => {
    cleanup = fn;
  });
  return () => cleanup();
}

/* ==================== CONTACT ==================== */
export function renderContactPage() {
  return `
    ${simpleHero("Contact", "Let's Talk.", "chat")}
    <section class="section bg-lavender">
      <div class="container split-layout contact-layout">
        <div class="contact-info-col reveal">
          <div class="contact-cards-stack">
            <a href="mailto:findmybus27@gmail.com" class="contact-detail-card">
              <span class="cd-icon">${icon("mail", 20)}</span>
              <div>
                <span class="cd-label">Email</span>
                <strong>findmybus27@gmail.com</strong>
              </div>
            </a>
            <a href="tel:+916369669753" class="contact-detail-card">
              <span class="cd-icon">${icon("phone", 20)}</span>
              <div>
                <span class="cd-label">Phone</span>
                <strong>+91 6369669753</strong>
              </div>
            </a>
            <div class="contact-detail-card">
              <span class="cd-icon">${icon("users", 20)}</span>
              <div>
                <span class="cd-label">Founders</span>
                <strong>Gokul Kannan M &amp; Gokul M</strong>
              </div>
            </div>
          </div>
          <div class="contact-quick-links">
            <a href="/request-demo" data-link class="btn btn-purple">Request a Demo</a>
            <a href="/request-quote" data-link class="btn btn-outline-purple">Request a Quote</a>
          </div>
        </div>

        <div class="form-card reveal">
          <h3>Quick Message</h3>
          <form id="contact-form" novalidate class="mt-4">
            <input type="text" name="website" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <div class="form-row-2">
              <div class="form-group">
                <label for="c-name">Name *</label>
                <input id="c-name" name="name" type="text" required placeholder="Your name" />
              </div>
              <div class="form-group">
                <label for="c-org">College / School</label>
                <input id="c-org" name="organization" type="text" placeholder="Institution" />
              </div>
            </div>
            <div class="form-row-2">
              <div class="form-group">
                <label for="c-email">Email *</label>
                <input id="c-email" name="email" type="email" required placeholder="name@college.edu" />
              </div>
              <div class="form-group">
                <label for="c-phone">Phone</label>
                <input id="c-phone" name="phone" type="tel" placeholder="+91 ..." />
              </div>
            </div>
            <div class="form-group">
              <label for="c-message">Message *</label>
              <textarea id="c-message" name="message" rows="4" required placeholder="How can we help?"></textarea>
            </div>
            <div id="contact-form-error" class="form-error hidden" role="alert"></div>
            <button type="submit" class="btn btn-purple btn-lg btn-block" id="contact-submit-btn">
              Send Message ${icon("arrowRight", 18)}
            </button>
          </form>
          <div id="contact-form-success" class="form-success-panel hidden"></div>
        </div>
      </div>
    </section>
  `;
}

export function initContactPage() {
  const form = document.getElementById("contact-form");
  const errBox = document.getElementById("contact-form-error");
  const okBox = document.getElementById("contact-form-success");
  const btn = document.getElementById("contact-submit-btn");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errBox.classList.add("hidden");
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      organization: String(fd.get("organization") || "").trim() || null,
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim() || null,
      message: String(fd.get("message") || "").trim(),
      inquiry_type: "contact",
      website: String(fd.get("website") || ""),
    };

    if (payload.name.length < 2 || !payload.email.includes("@") || !payload.message) {
      errBox.textContent = "Please enter your name, valid email, and message.";
      errBox.classList.remove("hidden");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Sending...";
    try {
      const res = await fetch("https://find-my-bus-website.onrender.com/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Unable to send message.");
      form.classList.add("hidden");
      okBox.innerHTML = `
        <div class="success-icon">${icon("checkCircle", 42)}</div>
        <h4>Message Sent</h4>
        <div class="ref-box"><span>Reference ID</span><strong>${data.reference_id}</strong></div>
        <button type="button" class="btn btn-outline-purple mt-4" onclick="location.reload()">Send Another</button>
      `;
      okBox.classList.remove("hidden");
    } catch (err) {
      errBox.textContent = err.message || "Error sending. Email findmybus27@gmail.com.";
      errBox.classList.remove("hidden");
      btn.disabled = false;
      btn.innerHTML = `Send Message ${icon("arrowRight", 18)}`;
    }
  });
}
