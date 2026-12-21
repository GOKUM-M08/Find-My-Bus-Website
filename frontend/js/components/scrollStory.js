/**
 * Scroll-driven interactive visual story:
 * As the user scrolls through this sticky section:
 *   Stage 1 (0.00–0.34): GPS device glides down & snaps onto the bus roof with a pulse ring.
 *   Stage 2 (0.34–0.68): Signal waves & coordinate packets fly from bus to cloud to phone.
 *   Stage 3 (0.68–1.00): Live bus pin lights up on the Parent App screen with ETA popup.
 * Zero internal technical stack names exposed!
 */

export function renderScrollStory() {
  return `
    <section id="gps-scroll-story" class="scroll-story-track" aria-label="Scroll animation showing how Find My Bus works">
      <div class="scroll-story-sticky">
        <div class="container scroll-story-inner">
          <div class="ss-head">
            <span class="mini-kicker">Scroll To See It Work</span>
            <h2>From Bus to Parent App.</h2>
          </div>

          <!-- Interactive Stage Canvas -->
          <div class="ss-stage">
            <svg id="ss-svg" class="ss-svg" viewBox="0 0 920 340" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GPS device attaching to bus, sending coordinates, and appearing on parent mobile app">
              <defs>
                <linearGradient id="ssBg" x1="0" y1="0" x2="920" y2="340" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#FFFFFF"/>
                  <stop offset="100%" stop-color="#F5F3FF"/>
                </linearGradient>
                <linearGradient id="ssArcGrad" x1="255" y1="168" x2="695" y2="145" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#FACC15"/>
                  <stop offset="50%" stop-color="#7C3AED"/>
                  <stop offset="100%" stop-color="#10B981"/>
                </linearGradient>
                <pattern id="ssDots" width="28" height="28" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.3" fill="#DDD6FE"/>
                </pattern>
              </defs>

              <rect width="920" height="340" rx="26" fill="url(#ssBg)" stroke="#E8E3F6" stroke-width="2"/>
              <rect width="920" height="340" rx="26" fill="url(#ssDots)" opacity="0.8"/>

              <!-- Road line under bus -->
              <rect x="44" y="270" width="380" height="10" rx="5" fill="#EDE9FE"/>
              <line x1="60" y1="275" x2="408" y2="275" stroke="#C4B5FD" stroke-width="2" stroke-dasharray="10 10"/>

              <!-- COLLEGE BUS (left side) -->
              <g id="ss-bus" transform="translate(88, 174)">
                <!-- Shadow -->
                <ellipse cx="145" cy="98" rx="126" ry="11" fill="#DDD6FE" opacity="0.8"/>
                <!-- Main yellow bus body -->
                <rect x="14" y="14" width="256" height="74" rx="18" fill="#FACC15" stroke="#6D28D9" stroke-width="3.5"/>
                <!-- Purple stripe -->
                <rect x="14" y="64" width="256" height="12" fill="#6D28D9"/>
                <!-- Windows -->
                <rect x="30" y="27" width="44" height="29" rx="7" fill="#EDE9FE" stroke="#6D28D9" stroke-width="2"/>
                <rect x="84" y="27" width="44" height="29" rx="7" fill="#EDE9FE" stroke="#6D28D9" stroke-width="2"/>
                <rect x="138" y="27" width="44" height="29" rx="7" fill="#EDE9FE" stroke="#6D28D9" stroke-width="2"/>
                <path d="M192 27H248C255 27 260 32 260 39V56H192V27Z" fill="#DDD6FE" stroke="#6D28D9" stroke-width="2"/>
                <!-- Headlight -->
                <circle cx="256" cy="70" r="6" fill="#FEF9C3" stroke="#6D28D9" stroke-width="1.5"/>
                <!-- Bus badge -->
                <text x="108" y="74" fill="#FFFFFF" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace">TN 10 AB 6364</text>
                <!-- Wheels -->
                <circle cx="72" cy="88" r="20" fill="#181230"/>
                <circle cx="72" cy="88" r="9" fill="#DDD6FE"/>
                <circle cx="216" cy="88" r="20" fill="#181230"/>
                <circle cx="216" cy="88" r="9" fill="#DDD6FE"/>
                <!-- Roof mounting slot hint -->
                <rect id="ss-mount-slot" x="118" y="7" width="46" height="9" rx="4" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2" stroke-dasharray="4 3"/>
              </g>

              <!-- Snap-on Pulse Ring (lights up when GPS device fixes onto bus!) -->
              <g id="ss-snap-ring" transform="translate(229, 178)" opacity="0">
                <circle r="22" fill="none" stroke="#10B981" stroke-width="3.5"/>
                <circle r="36" fill="none" stroke="#FACC15" stroke-width="2.5"/>
              </g>

              <!-- ANIMATED GPS TRACKER DEVICE (drops from y=-80 to y=0 to snap onto bus roof!) -->
              <g id="ss-gps-device" transform="translate(206, 62)">
                <!-- Guide arrow fading out as it locks -->
                <g id="ss-drop-hint" opacity="1">
                  <line x1="23" y1="54" x2="23" y2="94" stroke="#7C3AED" stroke-width="2.5" stroke-dasharray="5 5"/>
                  <path d="M16 86 L23 95 L30 86" stroke="#7C3AED" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
                <!-- Device body -->
                <rect x="0" y="0" width="46" height="28" rx="8" fill="#181230" stroke="#7C3AED" stroke-width="2.5"/>
                <!-- Antenna stubs -->
                <rect x="11" y="-10" width="4" height="10" rx="2" fill="#6D28D9"/>
                <rect x="31" y="-7" width="4" height="7" rx="2" fill="#FACC15"/>
                <!-- LED lights -->
                <circle id="ss-gps-led" cx="14" cy="14" r="4" fill="#94A3B8"/>
                <rect x="24" y="10" width="14" height="8" rx="3" fill="#2E2654"/>
                <text x="23" y="42" text-anchor="middle" fill="#4C1D95" font-size="9.5" font-weight="800" font-family="Inter, sans-serif">GPS</text>
              </g>

              <!-- SIGNAL WAVES & COORDINATE ARC (bus -> cloud -> phone) -->
              <g id="ss-signal-group" opacity="0">
                <!-- Arc path from GPS device to Cloud to Phone -->
                <path id="ss-signal-path" d="M 232 162 Q 465 36, 692 152" stroke="url(#ssArcGrad)" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round" fill="none"/>

                <!-- Floating coordinate pill sliding along the arc -->
                <g id="ss-coord-packet" transform="translate(380, 95)">
                  <rect x="-74" y="-18" width="148" height="36" rx="18" fill="#181230" stroke="#FACC15" stroke-width="2"/>
                  <circle cx="-54" cy="0" r="5" fill="#10B981"/>
                  <text x="4" y="4" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">13.18°N, 80.18°E</text>
                </g>

                <!-- Minimal Cloud Node at peak -->
                <g transform="translate(462, 92)">
                  <circle r="28" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="2.5"/>
                  <path d="M-10 4H9C13 4 16 1 16 -2.5C16 -5.8 13.5 -8.5 10.3 -8.9C9.3 -13 5.5 -16 1 -16C-4.4 -16 -8.8 -11.7 -9 -6.3C-12.5 -5.8 -15 -2.9 -15 0.5C-15 2.6 -12.8 4 -10 4Z" fill="#6D28D9" transform="translate(0, 6)"/>
                </g>
              </g>

              <!-- PARENT MOBILE PHONE (right side) -->
              <g id="ss-phone" transform="translate(656, 36)">
                <!-- Phone frame -->
                <rect x="0" y="0" width="176" height="268" rx="28" fill="#181230"/>
                <rect x="9" y="9" width="158" height="250" rx="21" fill="#F8FAFC"/>
                <!-- Notch -->
                <rect x="60" y="9" width="56" height="12" rx="6" fill="#181230"/>
                <!-- App bar -->
                <rect x="9" y="9" width="158" height="46" rx="18" fill="#6D28D9"/>
                <rect x="9" y="36" width="158" height="19" fill="#6D28D9"/>
                <text x="22" y="42" fill="#FFFFFF" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Find My Bus</text>
                <circle cx="148" cy="38" r="5" fill="#FACC15"/>

                <!-- Mini live map inside phone -->
                <rect x="18" y="66" width="140" height="114" rx="14" fill="#EDE9FE"/>
                <path d="M24 162 Q 72 132, 108 118 T 152 84" stroke="#6D28D9" stroke-width="5" stroke-linecap="round" fill="none"/>
                <path d="M24 162 Q 72 132, 108 118 T 152 84" stroke="#FACC15" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>

                <!-- Waiting state pill inside phone (cleanly above route) -->
                <g id="ss-phone-wait">
                  <rect x="34" y="76" width="108" height="22" rx="11" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.5"/>
                  <text x="88" y="90.5" text-anchor="middle" fill="#6D28D9" font-size="9.5" font-weight="700" font-family="Inter, sans-serif">Waiting for GPS...</text>
                </g>

                <!-- Active Bus Pin on Phone (pops in at Stage 3!) -->
                <g id="ss-phone-pin" transform="translate(108, 118)" opacity="0">
                  <circle r="20" fill="#FACC15" opacity="0.35"/>
                  <circle r="11" fill="#FACC15" stroke="#6D28D9" stroke-width="3"/>
                  <circle r="4" fill="#6D28D9"/>
                </g>

                <!-- Arrival Notification Card inside phone (slides up at Stage 3!) -->
                <g id="ss-phone-toast" transform="translate(18, 192)" opacity="0">
                  <rect width="140" height="54" rx="12" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
                  <circle cx="18" cy="20" r="6" fill="#10B981"/>
                  <text x="30" y="23" fill="#181230" font-size="10" font-weight="800" font-family="Inter, sans-serif">Bus Live Now!</text>
                  <text x="14" y="40" fill="#5B5872" font-size="9" font-weight="600" font-family="JetBrains Mono, monospace">TN 10 AB 6364 • Demo</text>
                </g>
              </g>
            </svg>
          </div>

          <!-- 3 Crisp Step Indicators Synced to Scroll -->
          <div class="ss-steps">
            <button type="button" class="ss-step-pill active" data-ss-step="1">
              <span class="ss-step-num">1</span>
              <span>GPS Fixed on Bus</span>
            </button>
            <button type="button" class="ss-step-pill" data-ss-step="2">
              <span class="ss-step-num">2</span>
              <span>Sends Coordinates</span>
            </button>
            <button type="button" class="ss-step-pill" data-ss-step="3">
              <span class="ss-step-num">3</span>
              <span>Seen Live on App</span>
            </button>
          </div>

          <div class="ss-progress-track">
            <div id="ss-progress-bar" class="ss-progress-fill" style="width: 8%;"></div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

export function initScrollStory() {
  const track = document.getElementById("gps-scroll-story");
  const gpsDevice = document.getElementById("ss-gps-device");
  const dropHint = document.getElementById("ss-drop-hint");
  const gpsLed = document.getElementById("ss-gps-led");
  const snapRing = document.getElementById("ss-snap-ring");
  const signalGroup = document.getElementById("ss-signal-group");
  const signalPath = document.getElementById("ss-signal-path");
  const coordPacket = document.getElementById("ss-coord-packet");
  const phoneWait = document.getElementById("ss-phone-wait");
  const phonePin = document.getElementById("ss-phone-pin");
  const phoneToast = document.getElementById("ss-phone-toast");
  const progressBar = document.getElementById("ss-progress-bar");
  const stepBtns = document.querySelectorAll("[data-ss-step]");

  if (!track || !gpsDevice || !signalPath) return () => {};

  const pathLen = signalPath.getTotalLength();

  function applyProgress(rawP) {
    const p = clamp01(rawP);

    if (progressBar) progressBar.style.width = `${Math.max(6, Math.round(p * 100))}%`;

    // Stage 1: GPS drops smoothly from y=54 onto bus roof y=156 (0.00 -> 0.36)
    const dropT = clamp01(p / 0.36);
    const easedDrop = 1 - Math.pow(1 - dropT, 3);
    const gpsY = 54 + easedDrop * 102;
    gpsDevice.setAttribute("transform", `translate(206, ${gpsY.toFixed(1)})`);
    if (dropHint) dropHint.setAttribute("opacity", String(Math.max(0, 1 - dropT * 1.4).toFixed(2)));

    // LED turns green once snapped onto roof!
    const snapped = dropT >= 0.92;
    if (gpsLed) gpsLed.setAttribute("fill", snapped ? "#10B981" : "#94A3B8");

    // Snap pulse ring blooms briefly around lock-in (0.30 -> 0.54)
    if (snapRing) {
      const snapT = clamp01((p - 0.3) / 0.22);
      const scale = 0.6 + snapT * 1.1;
      const op = snapT > 0 && snapT < 1 ? Math.sin(snapT * Math.PI) : 0;
      snapRing.setAttribute("opacity", op.toFixed(2));
      snapRing.setAttribute("transform", `translate(229, 178) scale(${scale.toFixed(2)})`);
    }

    // Stage 2: Signal arc & coordinate packet fly from bus to phone (0.36 -> 0.78)
    const sigT = clamp01((p - 0.36) / 0.38);
    if (signalGroup) {
      signalGroup.setAttribute("opacity", clamp01((p - 0.32) / 0.14).toFixed(2));
    }
    if (coordPacket && signalPath) {
      const pt = signalPath.getPointAtLength(clamp01(sigT) * pathLen);
      coordPacket.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
    }

    // Stage 3: Phone lights up with pin & live arrival card (0.70 -> 1.00)
    const appT = clamp01((p - 0.7) / 0.22);
    if (phoneWait) phoneWait.setAttribute("opacity", String(Math.max(0, 1 - appT * 2).toFixed(2)));
    if (phonePin) {
      const pinScale = 0.5 + appT * 0.5;
      phonePin.setAttribute("opacity", appT.toFixed(2));
      phonePin.setAttribute("transform", `translate(108, 118) scale(${pinScale.toFixed(2)})`);
    }
    if (phoneToast) {
      const toastY = 206 - appT * 14;
      phoneToast.setAttribute("opacity", appT.toFixed(2));
      phoneToast.setAttribute("transform", `translate(18, ${toastY.toFixed(1)})`);
    }

    // Highlight active step button
    const activeStep = p < 0.36 ? "1" : p < 0.72 ? "2" : "3";
    stepBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.ssStep === activeStep);
    });
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight * 0.85);
      const raw = -rect.top / scrollable;
      applyProgress(raw);
      ticking = false;
    });
  }

  // Clickable step pills smoothly jump scroll position to that exact stage
  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = btn.dataset.ssStep;
      const targetP = step === "1" ? 0.14 : step === "2" ? 0.54 : 0.94;
      const rect = track.getBoundingClientRect();
      const topAbs = window.scrollY + rect.top;
      const scrollable = Math.max(1, rect.height - window.innerHeight * 0.85);
      window.scrollTo({ top: topAbs + targetP * scrollable, behavior: "smooth" });
      applyProgress(targetP);
    });
  });

  // Start showing Stage 1 clearly
  applyProgress(0.08);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  return () => {
    window.removeEventListener("scroll", onScroll);
  };
}
