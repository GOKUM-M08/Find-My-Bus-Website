/**
 * High-fidelity interactive UI mockups recreating the 4 Find My Bus product screens
 * from the attached Find My Bus Overview PDF (page 2):
 * 1. Parent App — Bus Stop List & Notification Selector (TN 18 AB 6364)
 * 2. Parent App — Live Map View (RMKCET-395: 395 route)
 * 3. Parent App — Planned Tamil Voice Assistant (குரல் உதவியாளர்)
 * 4. Admin Platform — Web Console (Live Fleet, KPIs, Route Visualizer, Telemetry)
 */

import { icon } from "../icons.js";
import { PARENT_STOPS_DEMO, TAMIL_VOICE_PROMPTS } from "../data.js";

export function renderParentPhoneMockups() {
  const stopItems = PARENT_STOPS_DEMO.map((stop, idx) => `
    <button type="button" class="phone-stop-row ${idx === 2 ? "selected" : ""}" data-stop-idx="${idx}" data-stop-name="${stop.name}">
      <span class="phone-stop-radio">
        <span class="phone-stop-dot"></span>
      </span>
      <span class="phone-stop-name">${stop.name}</span>
      <span class="phone-stop-time">${stop.time}</span>
      <span class="phone-stop-bell">${icon("bell", 13)}</span>
    </button>
  `).join("");

  const tamilPills = TAMIL_VOICE_PROMPTS.map((p, idx) => `
    <button type="button" class="tamil-pill ${idx === 0 ? "active" : ""}" data-voice-idx="${idx}">
      ${p.ta}
    </button>
  `).join("");

  return `
    <div class="phones-showcase">
      <!-- Phone 1: Stop List & Personalized Notifications -->
      <div class="phone-frame-wrap reveal">
        <div class="phone-caption">Stop Alerts &amp; Schedule</div>
        <div class="phone-frame">
          <div class="phone-notch"></div>
          <div class="phone-screen">
            <div class="app-bar-blue">
              <div class="app-bar-top">
                <div class="app-bar-title">
                  <strong>Bus TN 18 AB 6364</strong>
                  <span>Campus Transport</span>
                </div>
                <div class="app-bar-chips">
                  <span class="lang-chip">EN</span>
                </div>
              </div>
            </div>

            <div class="phone-trip-pill">
              <span>Morning Trip (Pickup)</span>
            </div>

            <div class="phone-notif-box">
              <span class="notif-icon">${icon("bell", 14)}</span>
              <div>
                <strong>Select Stop for Notifications</strong>
                <span id="selected-stop-readout">Alert set for: Redhills</span>
              </div>
            </div>

            <div class="phone-stops-header">6 stops on this route. Tap a stop:</div>
            <div class="phone-stops-list" id="phone-stops-interactive">
              ${stopItems}
            </div>

            <div class="phone-bottom-actions">
              <span class="phone-action-chip">${icon("mic", 12)} Voice Help</span>
              <span class="phone-action-chip primary">${icon("mapPin", 12)} View on map</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Phone 2: Live Map & ETA View (Center Featured) -->
      <div class="phone-frame-wrap phone-featured reveal">
        <div class="phone-caption">Live Bus Map View</div>
        <div class="phone-frame">
          <div class="phone-notch"></div>
          <div class="phone-screen phone-map-screen">
            <!-- Stylized Map Background matching Thiruvallur-Redhills-Chennai region -->
            <svg viewBox="0 0 260 470" class="phone-map-svg" xmlns="http://www.w3.org/2000/svg" aria-label="Parent App Live Map Preview">
              <rect width="260" height="470" fill="#E9EFF5"/>
              <!-- Coastline / water -->
              <path d="M220 0 L260 0 L260 470 L185 470 C192 380, 206 290, 212 190 C216 110, 218 50, 220 0Z" fill="#CFE5F8"/>
              <!-- Green zones -->
              <ellipse cx="92" cy="112" rx="44" ry="26" fill="#D5E9D6" opacity="0.85"/>
              <ellipse cx="52" cy="250" rx="28" ry="38" fill="#D5E9D6" opacity="0.7"/>
              <path d="M135 55 C155 48, 175 62, 170 86 C165 104, 138 100, 128 84 Z" fill="#C7E2F7" opacity="0.85"/>
              <!-- Roads -->
              <g stroke="#FFFFFF" stroke-width="4" fill="none">
                <path d="M0 155 Q 90 165, 212 175"/>
                <path d="M96 0 Q 108 180, 130 470"/>
                <path d="M0 285 Q 110 265, 205 268"/>
                <path d="M38 120 Q 118 205, 198 340"/>
              </g>
              <g stroke="#F8C471" stroke-width="2" fill="none" opacity="0.85">
                <path d="M108 0 Q 118 190, 146 470"/>
                <path d="M0 180 Q 110 190, 212 200"/>
              </g>
              <!-- Route Polyline -->
              <path d="M36 226 Q 94 205, 134 198 T 178 182" stroke="#2563EB" stroke-width="3.5" fill="none" stroke-dasharray="6 4"/>
              <!-- Region labels -->
              <text x="64" y="96" fill="#5D7285" font-size="8.5" font-family="Inter, sans-serif">Sholavaram</text>
              <text x="116" y="138" fill="#475569" font-size="9" font-weight="600" font-family="Inter, sans-serif">Redhills</text>
              <text x="18" y="218" fill="#5D7285" font-size="8.5" font-family="Inter, sans-serif">Tiruvallur</text>
              <text x="132" y="274" fill="#475569" font-size="9" font-weight="600" font-family="Inter, sans-serif">Chennai</text>
              <text x="90" y="346" fill="#5D7285" font-size="8" font-family="Inter, sans-serif">Tambaram</text>
              <!-- Bus markers -->
              <g transform="translate(86, 206)">
                <circle r="11" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2"/>
                <rect x="-5" y="-4" width="10" height="7" rx="1.5" fill="#FFFFFF"/>
              </g>
              <g transform="translate(128, 198)">
                <circle r="18" fill="#2563EB" opacity="0.2" class="pulse-ring-slow"/>
                <circle r="12" fill="#0F172A" stroke="#22D3EE" stroke-width="2.5"/>
                <rect x="-5" y="-4" width="10" height="7" rx="1.5" fill="#FACC15"/>
              </g>
              <g transform="translate(156, 188)">
                <circle r="10" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2"/>
                <rect x="-4.5" y="-3.5" width="9" height="6" rx="1.5" fill="#FFFFFF"/>
              </g>
            </svg>

            <!-- Floating Popup inside map -->
            <div class="phone-map-callout">
              <strong>Bus RMKCET-395: 395 route</strong>
              <span class="callout-green">Moving • Simulated view</span>
            </div>

            <!-- Bottom Status Sheet -->
            <div class="phone-map-sheet">
              <div>
                <strong>Status: Moving</strong>
                <span>Updated few seconds ago</span>
              </div>
              <span class="phone-refresh-btn">${icon("refresh", 14)}</span>
            </div>
            <div class="phone-demo-strip">Sample Product Preview</div>
          </div>
        </div>
      </div>

      <!-- Phone 3: Planned Tamil Voice Assistant -->
      <div class="phone-frame-wrap reveal">
        <div class="phone-caption">Voice Assistance <span class="caption-tag">Planned</span></div>
        <div class="phone-frame">
          <div class="phone-notch"></div>
          <div class="phone-screen phone-voice-screen">
            <div class="voice-dim-map">
              <div class="voice-map-badge">
                <strong>Bus TN 18 AB 6364: 394 route</strong>
                <span>Latest update view</span>
              </div>
            </div>

            <div class="voice-sheet">
              <div class="voice-sheet-head">
                <div class="voice-title">
                  <span class="voice-mic-mini">${icon("mic", 13)}</span>
                  <strong>குரல் உதவியாளர்</strong>
                </div>
                <span class="tamil-badge">தமிழ்</span>
              </div>
              <div class="voice-sub">Bus #TN 18 AB 6364 • Planned Feature</div>

              <button type="button" id="voice-demo-trigger" class="voice-big-mic" aria-label="Play Tamil voice prompt preview">
                ${icon("mic", 22)}
              </button>
              <div class="voice-hint">Tap a prompt below to preview:</div>

              <div class="tamil-pills-grid" id="tamil-pills-interactive">
                ${tamilPills}
              </div>

              <div class="voice-reply-box" id="voice-reply-box">
                <div class="voice-reply-ta">${TAMIL_VOICE_PROMPTS[0].replyTa}</div>
                <div class="voice-reply-en">${TAMIL_VOICE_PROMPTS[0].replyEn}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initParentPhoneMockups() {
  const stopsContainer = document.getElementById("phone-stops-interactive");
  const stopReadout = document.getElementById("selected-stop-readout");
  if (stopsContainer && stopReadout) {
    stopsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".phone-stop-row");
      if (!btn) return;
      stopsContainer.querySelectorAll(".phone-stop-row").forEach((el) => el.classList.remove("selected"));
      btn.classList.add("selected");
      stopReadout.textContent = `Alert set for: ${btn.dataset.stopName}`;
    });
  }

  const pillsContainer = document.getElementById("tamil-pills-interactive");
  const replyBox = document.getElementById("voice-reply-box");
  if (pillsContainer && replyBox) {
    pillsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".tamil-pill");
      if (!btn) return;
      const idx = Number(btn.dataset.voiceIdx || 0);
      const item = TAMIL_VOICE_PROMPTS[idx] || TAMIL_VOICE_PROMPTS[0];
      pillsContainer.querySelectorAll(".tamil-pill").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      replyBox.innerHTML = `
        <div class="voice-reply-ta">${item.replyTa}</div>
        <div class="voice-reply-en">${item.replyEn}</div>
      `;
    });
  }
}

export function renderAdminDashboardMockup() {
  return `
    <div class="browser-mockup reveal">
      <div class="browser-topbar">
        <div class="browser-dots"><span></span><span></span><span></span></div>
        <div class="browser-url">Find My Bus — College Admin Console</div>
        <span class="demo-pill dark">Demonstration Interface</span>
      </div>

      <div class="admin-mock-header">
        <div class="admin-mock-brand">
          ${icon("bus", 18)}
          <span>Institutional Transport — Admin Dashboard</span>
        </div>
        <div class="admin-mock-right">
          <span class="admin-live-tag"><span class="pulse-dot"></span> Simulated Preview</span>
        </div>
      </div>

      <div class="admin-mock-body">
        <!-- 4 KPI Cards mirroring the PDF screenshot -->
        <div class="admin-kpi-grid">
          <div class="admin-kpi-card">
            <div class="admin-kpi-label">Total Buses</div>
            <div class="admin-kpi-value blue">2</div>
            <div class="admin-kpi-foot">Registered Demo Fleet</div>
          </div>
          <div class="admin-kpi-card">
            <div class="admin-kpi-label">Active Live Now</div>
            <div class="admin-kpi-value green">1</div>
            <div class="admin-kpi-foot">Reporting GPS updates</div>
          </div>
          <div class="admin-kpi-card">
            <div class="admin-kpi-label">Overspeeding (&gt;60km/h)</div>
            <div class="admin-kpi-value amber">0</div>
            <div class="admin-kpi-foot">Threshold monitor</div>
          </div>
          <div class="admin-kpi-card">
            <div class="admin-kpi-label">Service Due Soon</div>
            <div class="admin-kpi-value orange">0</div>
            <div class="admin-kpi-foot">Maintenance schedule</div>
          </div>
        </div>

        <!-- Operational Insights Panel mirroring PDF screenshot -->
        <div class="admin-insight-panel">
          <div class="admin-insight-head">
            <div class="admin-insight-title">
              ${icon("lightbulb", 16)}
              <strong>Operational Fleet Insights &amp; Route Visualizer</strong>
            </div>
            <span class="mini-demo-badge">Illustrative View</span>
          </div>
          <p class="admin-insight-desc">
            Unified view of route conditions, stop timing, speed events, and vehicle baseline comparisons to assist transport administrators during review.
          </p>
          <div class="admin-visualizer-bars">
            <div class="viz-col">
              <div class="viz-bar" style="height: 62%; background:#475569;"></div>
              <span>Baseline</span>
            </div>
            <div class="viz-col">
              <div class="viz-bar" style="height: 44%; background:#F59E0B;"></div>
              <span>Speed Events</span>
            </div>
            <div class="viz-col">
              <div class="viz-bar" style="height: 78%; background:#2563EB;"></div>
              <span>Route Clarity</span>
            </div>
            <div class="viz-col">
              <div class="viz-bar" style="height: 68%; background:#22D3EE;"></div>
              <span>Device Uptime</span>
            </div>
            <div class="viz-notes">
              <div><strong>Hardware Note:</strong> Fuel monitoring requires compatible vehicle sensors or data access.</div>
              <div><strong>Human Review:</strong> Recommendations support transport managers and do not auto-dispatch vehicles.</div>
            </div>
          </div>
        </div>

        <!-- Live Vehicle Telemetry & Status -->
        <div class="admin-telemetry-panel">
          <div class="admin-telemetry-head">
            <strong>Live Vehicle Telemetry &amp; Status</strong>
            <span>2 Demo Vehicles</span>
          </div>
          <div class="admin-telemetry-list">
            <div class="telemetry-row offline">
              <div class="telemetry-bus">
                <span class="telemetry-icon off">${icon("bus", 15)}</span>
                <div>
                  <strong>TN 18 AB 6364</strong>
                  <span>Route 394 • Demo Record</span>
                </div>
              </div>
              <div class="telemetry-meta">
                <span class="telemetry-status off">Offline • Update delayed</span>
                <span class="telemetry-speed">Device Health Alert</span>
              </div>
            </div>
            <div class="telemetry-row online">
              <div class="telemetry-bus">
                <span class="telemetry-icon on">${icon("bus", 15)}</span>
                <div>
                  <strong>RMKCET-395</strong>
                  <span>Route 395 • Demo Record</span>
                </div>
              </div>
              <div class="telemetry-meta">
                <span class="telemetry-status on">Active • Simulated</span>
                <span class="telemetry-speed">32 km/h</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
