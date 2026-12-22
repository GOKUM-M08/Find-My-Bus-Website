/**
 * Find My Bus — Home Page featuring the crisp 4-Step Animated Bus GPS Tracking Workflow.
 * Clean, lightweight, zero clutter. Preserves shared helpers for /how-it-works and /faq.
 */

import { icon } from "../icons.js";
import { FAQ_ITEMS } from "../data.js";
import { initGpsWorkflow, renderGpsWorkflow } from "../components/gpsWorkflow.js";
import { initCinema, renderCinema } from "./cinema.js";

export function renderArchitectureDiagram() {
  const steps = [
    { title: "Bus Starts", sub: "Daily trip begins", color: "#FACC15" },
    { title: "AIS-140 GPS", sub: "Location sent", color: "#7C3AED" },
    { title: "Smart Cloud", sub: "Checks & updates", color: "#06B6D4" },
    { title: "Protected", sub: "Safe storage", color: "#10B981" },
    { title: "Live Map", sub: "Clear view", color: "#6D28D9" },
    { title: "Right Alert", sub: "Parents & staff", color: "#FACC15" },
  ];
  return `
    <div class="simple-flow">
      ${steps.map((s, idx) => `
        <div class="sf-step reveal">
          <div class="sf-card">
            <span style="width:14px;height:14px;border-radius:50%;background:${s.color};display:inline-block;margin-bottom:6px;"></span>
            <h3>${s.title}</h3>
            <span>${s.sub}</span>
          </div>
          ${idx < steps.length - 1 ? `<div class="sf-arrow" aria-hidden="true">${icon("arrowRight", 18)}</div>` : ""}
        </div>
      `).join("")}
    </div>
  `;
}

export function renderFaqAccordion(items = FAQ_ITEMS) {
  return `
    <div class="faq-list">
      ${items.map((item, idx) => `
        <div class="faq-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="faq-question" aria-expanded="${idx === 0 ? "true" : "false"}">
            <span>${item.q}</span>
            <span class="faq-chevron">${icon("chevronDown", 18)}</span>
          </button>
          <div class="faq-answer"><p>${item.a}</p></div>
        </div>
      `).join("")}
    </div>
  `;
}

export function renderHomePage() {
  return `
    ${renderCinema()}
    <section class="gwf-home-section">
      <div class="container">
        ${renderGpsWorkflow({ includeHeroBar: true })}

        <div class="gwf-cta-row">
          <a href="/request-demo" data-link class="btn btn-purple btn-lg">
            Request a Demo ${icon("arrowRight", 18)}
          </a>
          <a href="/request-quote" data-link class="btn btn-outline-purple btn-lg">
            Request a Quote
          </a>
          <a href="/live-demo" data-link class="btn btn-yellow btn-lg">
            ${icon("play", 15)} Live Demo Map
          </a>
        </div>

        <div class="gwf-badge-strip">
          <span class="gwf-mini-badge">${icon("shield", 15)} AIS-140 Certified Device Available</span>
          <a href="/admin-platform" data-link class="gwf-mini-badge">${icon("clipboard", 15)} Bill &amp; Certificate Reminders (FC)</a>
          <a href="/admin-platform" data-link class="gwf-mini-badge">${icon("sparkles", 15)} AI Insights for Fleet Efficiency</a>
        </div>
      </div>
    </section>
  `;
}

export function initHomePage() {
  document.body.classList.remove("is-movie-home");
  const stopCinema = initCinema();
  const stopFlow = initGpsWorkflow();
  return () => { stopCinema(); stopFlow?.(); };
}
