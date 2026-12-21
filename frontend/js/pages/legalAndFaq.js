/**
 * Dedicated FAQ (/faq), Privacy Policy (/privacy-policy), and Terms & Conditions (/terms) pages.
 * Written accurately for Find My Bus — College Transportation Intelligence.
 * Never invents certifications, unverified claims, or fake corporate entities.
 */

import { icon } from "../icons.js";
import { FAQ_ITEMS } from "../data.js";
import { renderFaqAccordion } from "./home.js";

function pageHero(eyebrow, title, subtitle) {
  return `
    <section class="page-hero compact-hero">
      <div class="container">
        <span class="section-eyebrow amber">${eyebrow}</span>
        <h1>${title}</h1>
        <p>${subtitle}</p>
      </div>
    </section>
  `;
}

export function renderFaqPage() {
  return `
    ${pageHero(
      "Frequently Asked Questions",
      "Everything You Need to Know About Find My Bus.",
      "Honest, straightforward answers covering GPS tracking, parent visibility, fleet administration, local languages, hardware dependencies, and requesting a demo or quotation."
    )}

    <section class="section bg-subtle">
      <div class="container narrow-container">
        ${renderFaqAccordion(FAQ_ITEMS)}

        <div class="faq-cta-card reveal mt-10">
          <div>
            <h3>Still have questions for your campus?</h3>
            <p>Speak directly with Founding Team members Gokul Kannan M and Gokul M to discuss your fleet requirements or arrange a controlled pilot.</p>
          </div>
          <div class="faq-cta-actions">
            <a href="/request-demo" data-link class="btn btn-signal">Request a Demo</a>
            <a href="/contact" data-link class="btn btn-outline-light">Contact Us</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderPrivacyPolicyPage() {
  return `
    ${pageHero(
      "Privacy Policy",
      "Privacy & Data Handling.",
      "How Find My Bus handles enquiries submitted through this website and outlines responsible data practices for institutional discussions."
    )}

    <section class="section bg-white">
      <div class="container narrow-container legal-doc">
        <div class="legal-meta">Last Updated: December 2026 &bull; Find My Bus (Thiruvallur, Tamil Nadu)</div>

        <article class="legal-section">
          <h2>1. Information We Collect on This Website</h2>
          <p>When you submit the Request a Demo, Request a Quote, or Contact form, we collect only the details you voluntarily provide, which may include your full name, institution or organization name, email address, phone number, organization type, approximate number of buses, city, state, required services, and message notes.</p>
        </article>

        <article class="legal-section">
          <h2>2. How We Use Your Information</h2>
          <p>Information submitted through our public forms is used strictly to:</p>
          <ul>
            <li>Respond to your demonstration, quotation, or general enquiry.</li>
            <li>Generate a unique inquiry reference ID for clear correspondence.</li>
            <li>Prepare tailored pilot or deployment discussions suited to your institution.</li>
            <li>Send internal enquiry alerts to the authorized Find My Bus team via our configured notification service.</li>
          </ul>
          <p>We do not sell, rent, or publicly publish customer enquiry records.</p>
        </article>

        <article class="legal-section">
          <h2>3. Storage &amp; Access Security</h2>
          <p>Customer enquiry records submitted via this website are processed through our backend API and stored in a protected database with restricted access. Public visitors cannot read, modify, or delete submitted enquiries. Administrative access to the private inquiry portal requires authentication.</p>
        </article>

        <article class="legal-section">
          <h2>4. Institutional Platform Data (Separate Scope)</h2>
          <p>Any operational bus, route, stop, driver, or student-linked data used during a controlled college pilot or institutional deployment is governed by the specific agreement established between Find My Bus and that educational institution—defining who may view data, retention expectations, account removal, and support responsibilities.</p>
        </article>

        <article class="legal-section">
          <h2>5. Simulated Public Demonstration</h2>
          <p>The live tracking demonstration shown on this website displays simulated coordinates, illustrative vehicle numbers, and sample timestamps only. It does not track real students, real parents, or live institutional buses.</p>
        </article>

        <article class="legal-section">
          <h2>6. Contact &amp; Data Requests</h2>
          <p>To request access to, correction of, or deletion of an enquiry you submitted through this website, please contact our team directly:</p>
          <div class="legal-contact-box">
            <div><strong>Email:</strong> <a href="mailto:findmybus27@gmail.com">findmybus27@gmail.com</a></div>
            <div><strong>Phone:</strong> <a href="tel:+916369669753">+91 6369669753</a></div>
            <div><strong>Founding Team:</strong> Gokul Kannan M &amp; Gokul M</div>
          </div>
        </article>
      </div>
    </section>
  `;
}

export function renderTermsPage() {
  return `
    ${pageHero(
      "Terms and Conditions",
      "Website Terms of Use.",
      "Please read these terms carefully before using the Find My Bus website or submitting an institutional enquiry."
    )}

    <section class="section bg-white">
      <div class="container narrow-container legal-doc">
        <div class="legal-meta">Last Updated: December 2026 &bull; Find My Bus (Thiruvallur, Tamil Nadu)</div>

        <article class="legal-section">
          <h2>1. Informational Purpose</h2>
          <p>This website introduces Find My Bus — College Transportation Intelligence, an early-stage transportation technology startup. Content on this website is provided for general product overview and institutional enquiry purposes only and does not constitute a binding commercial offer or service-level agreement.</p>
        </article>

        <article class="legal-section">
          <h2>2. Feature Scope &amp; Availability</h2>
          <p>Find My Bus clearly labels platform capabilities as <em>Available</em>, <em>Planned</em>, or <em>Hardware / Integration Dependent</em>. Exact feature availability, tracker compatibility, mobile connectivity, and optional integrations (such as fuel monitoring sensors) are confirmed in writing during demonstration, pilot, or proposal discussions.</p>
        </article>

        <article class="legal-section">
          <h2>3. Simulated Demonstrations &amp; Estimates</h2>
          <p>Hero animations, sample product screens, illustrative charts, and the public Leaflet map demonstration display simulated content to help visitors understand the intended user experience. In actual deployments, GPS marker positions reflect the latest received device update and ETA values remain estimates affected by traffic, route conditions, and network quality.</p>
        </article>

        <article class="legal-section">
          <h2>4. No Online Purchasing or Pricing Commitments</h2>
          <p>This website does not publish fixed product pricing, accept online payments, or provide checkout functionality. Customized quotations are prepared only after reviewing an institution's fleet size, hardware requirements, and deployment scope.</p>
        </article>

        <article class="legal-section">
          <h2>5. Acceptable Use</h2>
          <p>Visitors agree not to misuse public forms, submit fraudulent or spam enquiries, attempt unauthorized access to the private Admin Inquiry Portal, or disrupt backend services and APIs.</p>
        </article>

        <article class="legal-section">
          <h2>6. Intellectual Property</h2>
          <p>The Find My Bus name, original logo, interface previews, copy, and visual presentation on this website belong to Find My Bus. Third-party map tiles and open-source libraries remain the property of their respective owners.</p>
        </article>

        <article class="legal-section">
          <h2>7. Questions &amp; Contact</h2>
          <p>If you have questions regarding these Terms and Conditions, please contact:</p>
          <div class="legal-contact-box">
            <div><strong>Email:</strong> <a href="mailto:findmybus27@gmail.com">findmybus27@gmail.com</a></div>
            <div><strong>Phone:</strong> <a href="tel:+916369669753">+91 6369669753</a></div>
            <div><strong>Founding Team:</strong> Gokul Kannan M &amp; Gokul M</div>
          </div>
          <div class="mt-8">
            <a href="/" data-link class="btn btn-outline-dark">${icon("arrowRight", 16)} Back to Home</a>
          </div>
        </article>
      </div>
    </section>
  `;
}
