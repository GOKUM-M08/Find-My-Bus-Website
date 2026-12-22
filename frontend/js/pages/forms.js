/**
 * Customer conversion pages (NO pricing, NO Buy Now, NO checkout):
 * - Request a Demo (/request-demo)
 * - Request a Quote (/request-quote)
 */

import { icon } from "../icons.js";
import { QUOTE_SERVICES } from "../data.js";

function renderFormHero(eyebrow, title, subtitle) {
  return `
    <section class="page-hero compact-hero">
      <div class="container">
        <span class="section-eyebrow cyan">${eyebrow}</span>
        <h1>${title}</h1>
        <p>${subtitle}</p>
      </div>
    </section>
  `;
}

/* ==================== REQUEST A DEMO ==================== */
export function renderRequestDemoPage() {
  return `
    ${renderFormHero(
      "Request a Demo",
      "Experience Smarter College Transportation.",
      "Discover how Find My Bus can support your institution's transportation requirements. Schedule a product demonstration with our team."
    )}

    <section class="section bg-subtle pt-10">
      <div class="container form-split-layout">
        <aside class="form-side-info reveal">
          <h3>What Happens Next?</h3>
          <p>Our founding team handles every demonstration directly so you can ask technical and operational questions openly.</p>
          <ul class="side-checklist">
            <li>
              <span class="sc-icon">${icon("checkCircle", 18)}</span>
              <div>
                <strong>Guided Product Walkthrough</strong>
                <span>Explore both the parent app experience and the web admin fleet console.</span>
              </div>
            </li>
            <li>
              <span class="sc-icon">${icon("checkCircle", 18)}</span>
              <div>
                <strong>Honest Scope Review</strong>
                <span>Clearly distinguish available features, planned capabilities, and hardware needs.</span>
              </div>
            </li>
            <li>
              <span class="sc-icon">${icon("checkCircle", 18)}</span>
              <div>
                <strong>Optional Pilot Discussion</strong>
                <span>Plan a small, measurable pilot before considering wider campus deployment.</span>
              </div>
            </li>
          </ul>

          <div class="side-contact-note">
            <span>Prefer to call or email directly?</span>
            <a href="mailto:findmybus27@gmail.com">findmybus27@gmail.com</a>
            <a href="tel:+916369669753">+91 6369669753</a>
          </div>
        </aside>

        <div class="form-card reveal">
          <div class="form-card-head">
            <h3>Demo Request Form</h3>
            <span class="demo-pill dark">No Obligation</span>
          </div>

          <form id="demo-request-form" novalidate>
            <input type="text" name="website" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <div class="form-row-2">
              <div class="form-group">
                <label for="d-name">Full Name *</label>
                <input id="d-name" name="name" type="text" required placeholder="Enter your full name" />
              </div>
              <div class="form-group">
                <label for="d-org">Institution / Organization Name *</label>
                <input id="d-org" name="organization" type="text" required placeholder="e.g., ABC College of Engineering" />
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="d-email">Official Email *</label>
                <input id="d-email" name="email" type="email" required placeholder="name@institution.edu" />
              </div>
              <div class="form-group">
                <label for="d-phone">Phone Number *</label>
                <input id="d-phone" name="phone" type="tel" required placeholder="+91 9XXXXXXXXX" />
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="d-buses">Number of Buses *</label>
                <input id="d-buses" name="bus_count" type="number" min="1" max="5000" required placeholder="e.g., 25" />
              </div>
              <div class="form-group">
                <label for="d-city">City *</label>
                <input id="d-city" name="city" type="text" required placeholder="e.g., Thiruvallur / Chennai" />
              </div>
            </div>

            <div class="form-group">
              <label for="d-message">Additional Requirements</label>
              <textarea id="d-message" name="message" rows="4" placeholder="Share preferred demonstration timing, existing GPS hardware status, or specific questions..."></textarea>
            </div>

            <div id="demo-form-error" class="form-error hidden" role="alert"></div>

            <button type="submit" class="btn btn-primary btn-lg btn-block" id="demo-submit-btn">
              Request My Demo ${icon("arrowRight", 18)}
            </button>
          </form>

          <div id="demo-form-success" class="form-success-panel hidden" role="status"></div>
        </div>
      </div>
    </section>
  `;
}

export function initRequestDemoPage() {
  const form = document.getElementById("demo-request-form");
  const errBox = document.getElementById("demo-form-error");
  const okBox = document.getElementById("demo-form-success");
  const btn = document.getElementById("demo-submit-btn");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errBox.classList.add("hidden");

    const fd = new FormData(form);
    const busCountRaw = String(fd.get("bus_count") || "").trim();
    const payload = {
      name: String(fd.get("name") || "").trim(),
      organization: String(fd.get("organization") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      bus_count: busCountRaw ? Number(busCountRaw) : null,
      city: String(fd.get("city") || "").trim(),
      message: String(fd.get("message") || "").trim() || null,
      inquiry_type: "demo",
      website: String(fd.get("website") || ""),
    };

    if (
      payload.name.length < 2 ||
      !payload.organization ||
      !payload.email.includes("@") ||
      !payload.phone ||
      !payload.bus_count ||
      payload.bus_count < 1 ||
      !payload.city
    ) {
      errBox.textContent = "Please complete all required fields with valid information.";
      errBox.classList.remove("hidden");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Submitting Request...";

    try {
      const res = await fetch("https://find-my-bus-website.onrender.com/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Unable to submit request.");

      form.classList.add("hidden");
      okBox.innerHTML = `
        <div class="success-icon">${icon("checkCircle", 46)}</div>
        <h3>Demonstration Request Confirmed</h3>
        <p>${data.message}</p>
        <div class="ref-box">
          <span>Your Unique Inquiry Reference ID</span>
          <strong>${data.reference_id}</strong>
        </div>
        <p class="success-sub">Please keep this reference ID for future correspondence with our team.</p>
        <div class="success-actions">
          <a href="/" data-link class="btn btn-primary">Return Home</a>
          <a href="/live-demo" data-link class="btn btn-outline-dark">Explore Live Map Demo</a>
        </div>
      `;
      okBox.classList.remove("hidden");
    } catch (err) {
      errBox.textContent = err.message || "Submission failed. Please try again or email findmybus27@gmail.com.";
      errBox.classList.remove("hidden");
      btn.disabled = false;
      btn.innerHTML = `Request My Demo ${icon("arrowRight", 18)}`;
    }
  });
}

/* ==================== REQUEST A QUOTE ==================== */
export function renderRequestQuotePage() {
  const serviceChecks = QUOTE_SERVICES.map((svc, idx) => `
    <label class="service-checkbox">
      <input type="checkbox" name="services" value="${svc}" id="svc-${idx}" />
      <span>${svc}</span>
    </label>
  `).join("");

  return `
    ${renderFormHero(
      "Request a Quote",
      "Let's Build a Smarter Transportation Experience for Your Institution.",
      "Tell us about your transportation requirements. Our team will review your enquiry and get in touch to discuss a suitable solution."
    )}

    <section class="section bg-subtle pt-10">
      <div class="container form-split-layout">
        <aside class="form-side-info reveal">
          <h3>Tailored Institutional Proposals</h3>
          <p>Every campus fleet has unique vehicle counts, route layouts, tracker hardware needs, and connectivity preferences. We prepare customized proposals rather than generic fixed plans.</p>
          <ul class="side-checklist">
            <li>
              <span class="sc-icon">${icon("route", 18)}</span>
              <div>
                <strong>Fleet-Matched Scope</strong>
                <span>Hardware, connectivity, parent app, and admin console aligned to your exact buses.</span>
              </div>
            </li>
            <li>
              <span class="sc-icon">${icon("shield", 18)}</span>
              <div>
                <strong>Hardware Compatibility Check</strong>
                <span>Review existing GPS trackers or fuel sensors before recommending integrations.</span>
              </div>
            </li>
            <li>
              <span class="sc-icon">${icon("clipboard", 18)}</span>
              <div>
                <strong>Direct Team Follow-Up</strong>
                <span>Receive a unique enquiry reference ID immediately upon submission.</span>
              </div>
            </li>
          </ul>
          <div class="side-contact-note">
            <span>Direct Contact</span>
            <a href="mailto:findmybus27@gmail.com">findmybus27@gmail.com</a>
            <a href="tel:+916369669753">+91 6369669753</a>
          </div>
        </aside>

        <div class="form-card reveal">
          <div class="form-card-head">
            <h3>Quotation Enquiry Form</h3>
            <span class="demo-pill dark">Custom Proposal</span>
          </div>

          <form id="quote-request-form" novalidate>
            <input type="text" name="website" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <div class="form-row-2">
              <div class="form-group">
                <label for="q-name">Full Name *</label>
                <input id="q-name" name="name" type="text" required placeholder="Your full name" />
              </div>
              <div class="form-group">
                <label for="q-org">Organization Name *</label>
                <input id="q-org" name="organization" type="text" required placeholder="College / University / School name" />
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="q-email">Email Address *</label>
                <input id="q-email" name="email" type="email" required placeholder="name@institution.edu" />
              </div>
              <div class="form-group">
                <label for="q-phone">Phone Number *</label>
                <input id="q-phone" name="phone" type="tel" required placeholder="+91 9XXXXXXXXX" />
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="q-org-type">Organization Type *</label>
                <select id="q-org-type" name="organization_type" required>
                  <option value="">Select organization type</option>
                  <option value="Engineering College">Engineering College</option>
                  <option value="Arts & Science College">Arts &amp; Science College</option>
                  <option value="University / Deemed University">University / Deemed University</option>
                  <option value="Polytechnic / Diploma Institute">Polytechnic / Diploma Institute</option>
                  <option value="School">School</option>
                  <option value="Transport Contractor">Transport Contractor</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div class="form-group">
                <label for="q-buses">Number of Buses *</label>
                <input id="q-buses" name="bus_count" type="number" min="1" max="5000" required placeholder="e.g., 40" />
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="q-city">City *</label>
                <input id="q-city" name="city" type="text" required placeholder="e.g., Chennai" />
              </div>
              <div class="form-group">
                <label for="q-state">State *</label>
                <input id="q-state" name="state" type="text" required placeholder="e.g., Tamil Nadu" />
              </div>
            </div>

            <div class="form-group">
              <label>Required Services</label>
              <div class="services-grid">
                ${serviceChecks}
              </div>
            </div>

            <div class="form-group">
              <label for="q-message">Additional Requirements</label>
              <textarea id="q-message" name="message" rows="4" placeholder="Tell us about existing GPS devices, student capacity, desired rollout timeline, or special requirements..."></textarea>
            </div>

            <div id="quote-form-error" class="form-error hidden" role="alert"></div>

            <button type="submit" class="btn btn-primary btn-lg btn-block" id="quote-submit-btn">
              Submit Quote Request ${icon("arrowRight", 18)}
            </button>
          </form>

          <div id="quote-form-success" class="form-success-panel hidden" role="status"></div>
        </div>
      </div>
    </section>
  `;
}

export function initRequestQuotePage() {
  const form = document.getElementById("quote-request-form");
  const errBox = document.getElementById("quote-form-error");
  const okBox = document.getElementById("quote-form-success");
  const btn = document.getElementById("quote-submit-btn");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errBox.classList.add("hidden");

    const fd = new FormData(form);
    const selectedServices = fd.getAll("services").map((s) => String(s)).join(", ");
    const busCountRaw = String(fd.get("bus_count") || "").trim();

    const payload = {
      name: String(fd.get("name") || "").trim(),
      organization: String(fd.get("organization") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      organization_type: String(fd.get("organization_type") || "").trim(),
      bus_count: busCountRaw ? Number(busCountRaw) : null,
      city: String(fd.get("city") || "").trim(),
      state: String(fd.get("state") || "").trim(),
      required_services: selectedServices || null,
      message: String(fd.get("message") || "").trim() || null,
      inquiry_type: "quote",
      website: String(fd.get("website") || ""),
    };

    if (
      payload.name.length < 2 ||
      !payload.organization ||
      !payload.email.includes("@") ||
      !payload.phone ||
      !payload.organization_type ||
      !payload.bus_count ||
      payload.bus_count < 1 ||
      !payload.city ||
      !payload.state
    ) {
      errBox.textContent = "Please fill out all required fields with valid information.";
      errBox.classList.remove("hidden");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Submitting Quote Request...";

    try {
      const res = await fetch("https://find-my-bus-website.onrender.com/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(Array.isArray(data.detail)
  ? data.detail.map((e) => `${e.loc.at(-1)}: ${e.msg}`).join(", ")
  : data.detail || "Unable to submit quote request.");

      form.classList.add("hidden");
      okBox.innerHTML = `
        <div class="success-icon">${icon("checkCircle", 46)}</div>
        <h3>Quote Request Submitted</h3>
        <p>${data.message}</p>
        <div class="ref-box">
          <span>Your Unique Inquiry Reference ID</span>
          <strong>${data.reference_id}</strong>
        </div>
        <p class="success-sub">Our team will review your requirements and contact you shortly.</p>
        <div class="success-actions">
          <a href="/" data-link class="btn btn-primary">Return Home</a>
          <a href="/features" data-link class="btn btn-outline-dark">Review Platform Features</a>
        </div>
      `;
      okBox.classList.remove("hidden");
    } catch (err) {
      errBox.textContent = err.message || "Submission failed. Please try again or email findmybus27@gmail.com.";
      errBox.classList.remove("hidden");
      btn.disabled = false;
      btn.innerHTML = `Submit Quote Request ${icon("arrowRight", 18)}`;
    }
  });
}
