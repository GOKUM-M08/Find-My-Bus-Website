/**
 * Clean, joyful animated hero stage matching the official Find My Bus logo palette
 * (Royal Purple + Bus Yellow + airy white/lavender canvas).
 * Minimal text, maximum visual clarity.
 */

import { icon } from "../icons.js";

export function renderHeroScene() {
  return `
    <div class="hero-visual" aria-label="Animated college bus tracking preview">
      <div class="hero-card-float">
        <div class="hc-topbar">
          <span class="hc-live"><span class="pulse-dot purple"></span> Live Route Preview</span>
          <span class="hc-demo-pill">Demo</span>
        </div>

        <svg id="hero-transit-svg" class="hero-transit-svg" viewBox="0 0 600 340" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated yellow college bus moving along a curved purple route to College Main Gate">
          <defs>
            <linearGradient id="skyMapGrad" x1="0" y1="0" x2="600" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F5F3FF"/>
              <stop offset="100%" stop-color="#EDE9FE"/>
            </linearGradient>
            <linearGradient id="purpleRouteGrad" x1="40" y1="280" x2="540" y2="75" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#7C3AED"/>
              <stop offset="100%" stop-color="#5B21B6"/>
            </linearGradient>
            <pattern id="softGrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#DDD6FE"/>
            </pattern>
          </defs>

          <!-- Airy Lavender Map Surface -->
          <rect width="600" height="340" rx="18" fill="url(#skyMapGrad)"/>
          <rect width="600" height="340" rx="18" fill="url(#softGrid)"/>

          <!-- Soft Decorative Map Shapes -->
          <path d="M430 22 C480 8, 558 24, 574 68 C584 98, 540 120, 488 108 C442 96, 402 36, 430 22Z" fill="#DDD6FE" opacity="0.55"/>
          <rect x="38" y="42" width="110" height="58" rx="14" fill="#FFFFFF" opacity="0.72"/>
          <rect x="240" y="232" width="128" height="68" rx="16" fill="#FFFFFF" opacity="0.65"/>
          <rect x="416" y="205" width="136" height="80" rx="16" fill="#FFFFFF" opacity="0.58"/>

          <!-- Subtle Soft Clouds / Roads -->
          <g stroke="#FFFFFF" stroke-width="5" opacity="0.75" fill="none">
            <path d="M0 130 Q 200 110, 600 155"/>
            <path d="M135 0 Q 145 170, 195 340"/>
          </g>

          <!-- Soft Route Shadow -->
          <path
            d="M 60 278 C 138 258, 170 182, 260 166 C 350 150, 360 92, 446 86 C 495 82, 518 108, 542 84"
            stroke="#C4B5FD"
            stroke-width="26"
            stroke-linecap="round"
            opacity="0.45"
          />

          <!-- Main Purple Road -->
          <path
            d="M 60 278 C 138 258, 170 182, 260 166 C 350 150, 360 92, 446 86 C 495 82, 518 108, 542 84"
            stroke="url(#purpleRouteGrad)"
            stroke-width="18"
            stroke-linecap="round"
            fill="none"
          />

          <!-- Animated Dashed Lane (exact curve followed by bus) -->
          <path
            id="fmb-hero-route-path"
            d="M 60 278 C 138 258, 170 182, 260 166 C 350 150, 360 92, 446 86 C 495 82, 518 108, 542 84"
            stroke="#FACC15"
            stroke-width="3.5"
            stroke-linecap="round"
            stroke-dasharray="9 10"
            class="hero-route-dash"
          />

          <!-- Minimal Stop Markers -->
          <g>
            <g transform="translate(60, 278)">
              <circle r="10" fill="#FFFFFF" stroke="#6D28D9" stroke-width="3"/>
              <circle r="4" fill="#FACC15"/>
              <rect x="-24" y="18" width="76" height="22" rx="11" fill="#FFFFFF"/>
              <text x="14" y="33" text-anchor="middle" fill="#4C1D95" font-size="11" font-family="Inter, sans-serif" font-weight="700">Tiruvallur</text>
            </g>

            <g transform="translate(260, 166)">
              <circle r="8" fill="#FFFFFF" stroke="#7C3AED" stroke-width="3"/>
              <rect x="-32" y="-34" width="64" height="22" rx="11" fill="#FFFFFF"/>
              <text x="0" y="-19" text-anchor="middle" fill="#4C1D95" font-size="10.5" font-family="Inter, sans-serif" font-weight="700">Redhills</text>
            </g>

            <g transform="translate(542, 84)">
              <circle r="24" fill="#FACC15" opacity="0.28" class="pulse-ring-slow"/>
              <path d="M0 -24 C-9 -24 -16 -17 -16 -8 C-16 4 0 18 0 18 C0 18 16 4 16 -8 C16 -17 9 -24 0 -24Z" fill="#FACC15" stroke="#6D28D9" stroke-width="3"/>
              <circle cx="0" cy="-8" r="5" fill="#6D28D9"/>
              <rect x="-66" y="24" width="118" height="24" rx="12" fill="#6D28D9"/>
              <text x="-7" y="40" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-family="Inter, sans-serif" font-weight="700">College Main Gate</text>
            </g>
          </g>

          <!-- Animated College Bus -->
          <g id="hero-bus-group" transform="translate(260, 166)">
            <circle r="28" fill="none" stroke="#7C3AED" stroke-width="2" class="gps-beacon-ring"/>
            <circle r="28" fill="none" stroke="#FACC15" stroke-width="2" class="gps-beacon-ring delay-ring"/>
            <g id="hero-bus-body">
              <rect x="-25" y="-12" width="50" height="24" rx="7" fill="rgba(76,29,149,0.22)" transform="translate(0, 4)"/>
              <rect x="-24" y="-11.5" width="48" height="23" rx="6.5" fill="#FACC15" stroke="#6D28D9" stroke-width="2"/>
              <rect x="-15" y="-7.5" width="25" height="15" rx="3" fill="#FEF08A"/>
              <path d="M13 -8.5 Q21 -6 21 0 Q21 6 13 8.5 Z" fill="#C4B5FD"/>
              <circle cx="22.5" cy="-6" r="1.8" fill="#FFFFFF"/>
              <circle cx="22.5" cy="6" r="1.8" fill="#FFFFFF"/>
            </g>
          </g>
        </svg>

        <!-- Minimal Docked Chip Strip -->
        <div class="hc-dock">
          <div class="hc-chip">
            ${icon("bus", 15)}
            <strong class="mono-val">TN 10 AB 6364</strong>
          </div>
          <div class="hc-chip green">
            <span class="status-dot"></span>
            <span id="hero-bus-status">Moving</span>
          </div>
          <div class="hc-chip">
            <strong id="hero-bus-speed" class="mono-val">32 km/h</strong>
          </div>
          <div class="hc-chip next">
            <span id="hero-bus-next">College Main Gate</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initHeroAnimation() {
  const path = document.getElementById("fmb-hero-route-path");
  const busGroup = document.getElementById("hero-bus-group");
  const busBody = document.getElementById("hero-bus-body");
  const speedEl = document.getElementById("hero-bus-speed");
  const nextEl = document.getElementById("hero-bus-next");
  if (!path || !busGroup || !busBody) return () => {};

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const totalLen = path.getTotalLength();

  let progress = 0.45;
  let lastTime = performance.now();
  let rafId = null;

  function placeBus(t) {
    const clamped = Math.max(0.03, Math.min(0.97, t));
    const pt = path.getPointAtLength(clamped * totalLen);
    const ahead = path.getPointAtLength(Math.min(1, clamped + 0.015) * totalLen);
    const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
    busGroup.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
    busBody.setAttribute("transform", `rotate(${angle.toFixed(1)})`);

    if (nextEl) {
      nextEl.textContent = clamped < 0.42 ? "Redhills" : "College Main Gate";
    }
    if (speedEl) {
      const spd = Math.round(32 + Math.sin(clamped * Math.PI * 6) * 2);
      speedEl.textContent = `${spd} km/h`;
    }
  }

  placeBus(progress);
  if (reducedMotion) return () => {};

  function tick(now) {
    const dt = (now - lastTime) / 1000;
    lastTime = now;
    progress += dt * 0.055;
    if (progress > 0.97) progress = 0.03;
    placeBus(progress);
    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);
  return () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
  };
}
