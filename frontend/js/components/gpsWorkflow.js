/**
 * Lightweight, vector-crisp 4-Step Bus GPS Tracking Workflow Animation.
 * Pure inline SVG + CSS + vanilla JS (zero dependencies, ~60 FPS).
 * Inspired directly by the uploaded Find My Bus vector illustration:
 *   Step 1: Bus & GPS Installation (zoom callout, tightening screws, drawing wires)
 *   Step 2: Activation (power-on wire pulse, green power LED + blue GPS lock LED)
 *   Step 3: Signal Transmission (multi-color wireless arcs -> satellite -> smartphone)
 *   Step 4: Mobile App Display (map wakes up, route draws, bus pin bounces, ETA pops up)
 */

export function renderGpsWorkflow({ includeHeroBar = true } = {}) {
  return `
    <div class="gwf-shell" id="gwf-root" data-step="1">
      ${includeHeroBar ? `
        <div class="gwf-top-copy">
          <div class="gwf-brand-pill">
            <img src="./assets/logo.png" alt="Find My Bus" width="22" height="22" />
            <span>AIS-140 Certified GPS Device Available</span>
          </div>
          <h1 class="gwf-title">See How <span>Find My Bus</span> Works.</h1>
          <p class="gwf-sub">From mounting the GPS device to live arrival updates on your phone.</p>
        </div>
      ` : ""}

      <!-- Crisp Vector Animation Stage -->
      <div class="gwf-stage">
        <svg class="gwf-svg" viewBox="0 0 1120 560" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated 4-step workflow showing a GPS device mounted with screws and wires on a bus, powering on, sending wireless waves via satellite, and appearing on a smartphone map">
          <defs>
            <linearGradient id="gwfSky" x1="0" y1="0" x2="1120" y2="560" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F8FBFF"/>
              <stop offset="55%" stop-color="#F1F7FC"/>
              <stop offset="100%" stop-color="#EAF3FA"/>
            </linearGradient>
            <linearGradient id="gwfLensBg" x1="255" y1="90" x2="430" y2="275" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="100%" stop-color="#E7EFF6"/>
            </linearGradient>
            <linearGradient id="gwfCone" x1="360" y1="240" x2="420" y2="335" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#7DD3FC" stop-opacity="0.46"/>
              <stop offset="100%" stop-color="#7DD3FC" stop-opacity="0.08"/>
            </linearGradient>
            <linearGradient id="gwfGpsTop" x1="286" y1="138" x2="405" y2="205" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#738496"/>
              <stop offset="100%" stop-color="#4A5A6B"/>
            </linearGradient>
            <linearGradient id="gwfRoad" x1="0" y1="450" x2="1120" y2="560" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#E4EDF5"/>
              <stop offset="100%" stop-color="#D2E0EC"/>
            </linearGradient>
            <clipPath id="gwfLensClip">
              <circle cx="348" cy="182" r="98"/>
            </clipPath>
            <clipPath id="gwfPhoneClip">
              <path d="M846 116 C848 100 861 91 877 93 L985 108 C1000 110 1010 124 1007 140 L954 446 C951 462 937 472 921 470 L813 454 C798 452 788 438 791 422 Z"/>
            </clipPath>
            <filter id="gwfShadow" x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#1E3A5F" flood-opacity="0.14"/>
            </filter>
          </defs>

          <!-- Background Sky & Soft Clouds -->
          <rect width="1120" height="560" rx="28" fill="url(#gwfSky)"/>
          <g fill="#E2EEF7" opacity="0.72">
            <path d="M128 148c0-10 8-18 18-18 3-13 15-22 29-22 16 0 29 12 30 28 9 1 16 8 16 17h-93v-5Z"/>
            <path d="M464 82c0-7 6-13 13-13 3-9 12-16 22-16 12 0 21 9 22 20 6 1 11 6 11 12h-68v-3Z"/>
            <path d="M684 114c0-11 9-19 20-19 4-14 17-24 32-24 17 0 32 13 33 30 10 1 17 9 17 19H684v-6Z"/>
            <path d="M982 184c0-9 7-15 16-15 3-10 12-17 23-17 13 0 23 10 24 22 7 1 12 7 12 14h-75v-4Z"/>
          </g>

          <!-- Subtle City Skyline & Trees -->
          <g opacity="0.65" fill="#DFECF5" stroke="#B7CEDE" stroke-width="1.5">
            <!-- Left buildings -->
            <rect x="64" y="310" width="52" height="128" rx="4"/>
            <rect x="130" y="254" width="66" height="184" rx="4"/>
            <rect x="148" y="232" width="30" height="22" rx="3"/>
            <rect x="206" y="328" width="44" height="110" rx="4"/>
            <!-- Mid buildings -->
            <rect x="598" y="274" width="62" height="164" rx="4"/>
            <rect x="678" y="316" width="84" height="122" rx="4"/>
            <path d="M674 316 L720 286 L766 316 Z" fill="#CFE1EE"/>
            <!-- Right buildings -->
            <rect x="976" y="294" width="68" height="144" rx="4"/>
          </g>
          <!-- Building window strips -->
          <g fill="#C6DCEB" opacity="0.7">
            <rect x="144" y="270" width="10" height="16" rx="2"/><rect x="162" y="270" width="10" height="16" rx="2"/><rect x="180" y="270" width="10" height="16" rx="2"/>
            <rect x="144" y="296" width="10" height="16" rx="2"/><rect x="162" y="296" width="10" height="16" rx="2"/><rect x="180" y="296" width="10" height="16" rx="2"/>
            <rect x="612" y="290" width="10" height="16" rx="2"/><rect x="632" y="290" width="10" height="16" rx="2"/>
            <rect x="612" y="316" width="10" height="16" rx="2"/><rect x="632" y="316" width="10" height="16" rx="2"/>
            <rect x="694" y="338" width="14" height="18" rx="2"/><rect x="720" y="338" width="14" height="18" rx="2"/><rect x="742" y="338" width="12" height="18" rx="2"/>
          </g>
          <!-- Soft Trees -->
          <g>
            <rect x="44" y="400" width="5" height="38" fill="#A0B9C9"/>
            <ellipse cx="46.5" cy="378" rx="22" ry="30" fill="#BBDAD4" stroke="#8FB7B5" stroke-width="1.5"/>
            <rect x="780" y="404" width="5" height="36" fill="#A0B9C9"/>
            <ellipse cx="782.5" cy="382" rx="19" ry="26" fill="#BBDAD4" stroke="#8FB7B5" stroke-width="1.5"/>
            <rect x="1062" y="392" width="6" height="46" fill="#A0B9C9"/>
            <ellipse cx="1065" cy="364" rx="24" ry="34" fill="#BBDAD4" stroke="#8FB7B5" stroke-width="1.5"/>
          </g>

          <!-- Clean Perspective Road -->
          <path d="M0 444 L1120 426 L1120 560 L0 560 Z" fill="url(#gwfRoad)"/>
          <line x1="0" y1="444" x2="1120" y2="426" stroke="#B6CADB" stroke-width="2.5"/>
          <g stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.88">
            <line x1="36" y1="514" x2="96" y2="512"/>
            <line x1="176" y1="509" x2="246" y2="507"/>
            <line x1="590" y1="498" x2="660" y2="496"/>
            <line x1="744" y1="493" x2="808" y2="491"/>
            <line x1="948" y1="487" x2="1014" y2="485"/>
          </g>

          <!-- ==================== BUS (Teal + White + Warm Amber Accent matching illustration) ==================== -->
          <g class="gwf-bus-group" filter="url(#gwfShadow)">
            <!-- Road contact shadow -->
            <ellipse cx="370" cy="466" rx="250" ry="18" fill="#5B7890" opacity="0.22"/>

            <!-- Main Bus Body -->
            <path d="M126 322 C126 306 138 296 154 296 L486 286 C512 286 554 288 588 296 C600 299 606 310 607 326 L611 416 C611 428 602 436 588 436 L448 450 L144 434 C132 433 125 424 125 412 Z" fill="#FFFFFF" stroke="#2D4A5E" stroke-width="3"/>

            <!-- Rear & lower teal livery -->
            <path d="M125 384 L452 384 L452 450 L144 434 C132 433 125 424 125 412 Z" fill="#2A9D9E"/>
            <path d="M452 390 L610 382 L611 416 C611 428 602 436 588 436 L452 450 Z" fill="#46B8B9"/>
            <!-- Curved amber & teal accent ribbon -->
            <path d="M196 312 Q212 370 258 416 L242 416 Q198 370 184 312 Z" fill="#F59E0B"/>
            <path d="M214 312 Q232 366 280 416 L266 416 Q218 366 202 312 Z" fill="#2A9D9E"/>

            <!-- Roof AC pod -->
            <path d="M356 286 C362 276 374 274 392 274 L478 274 C490 274 498 278 504 286 Z" fill="#F1F7FA" stroke="#2D4A5E" stroke-width="2.5"/>

            <!-- Dark Tinted Windows -->
            <rect x="136" y="318" width="60" height="58" rx="6" fill="#2F4D60" stroke="#1E3544" stroke-width="2"/>
            <rect x="206" y="316" width="68" height="60" rx="6" fill="#3B5D72" stroke="#1E3544" stroke-width="2"/>
            <!-- Folding Door 1 -->
            <rect x="284" y="314" width="44" height="122" rx="4" fill="#243F50" stroke="#1E3544" stroke-width="2"/>
            <line x1="306" y1="314" x2="306" y2="436" stroke="#FFFFFF" stroke-width="2" opacity="0.65"/>
            <path d="M294 388 L302 400 L294 414" stroke="#FACC15" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <path d="M318 388 L310 400 L318 414" stroke="#FACC15" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <!-- Side windows -->
            <rect x="336" y="312" width="54" height="62" rx="5" fill="#46697F" stroke="#1E3544" stroke-width="2"/>
            <rect x="398" y="310" width="40" height="64" rx="5" fill="#3B5D72" stroke="#1E3544" stroke-width="2"/>
            <!-- Front folding door -->
            <rect x="444" y="308" width="44" height="134" rx="4" fill="#243F50" stroke="#1E3544" stroke-width="2"/>
            <line x1="466" y1="308" x2="466" y2="442" stroke="#FFFFFF" stroke-width="2" opacity="0.65"/>
            <path d="M454 386 L462 398 L454 412" stroke="#FACC15" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <path d="M478 386 L470 398 L478 412" stroke="#FACC15" stroke-width="2.5" fill="none" stroke-linecap="round"/>

            <!-- Front Panoramic Windshield -->
            <path d="M498 308 L594 308 C602 308 606 318 607 330 L609 378 L498 378 Z" fill="#355266" stroke="#1E3544" stroke-width="2.5"/>
            <!-- Subtle windshield sheen -->
            <path d="M510 314 L548 314 L518 372 L502 372 Z" fill="#7DD3FC" opacity="0.18"/>
            <!-- Side Mirrors -->
            <path d="M496 320 L484 320 L480 358 L490 358" stroke="#2D4A5E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <path d="M608 320 L622 320 L622 356 L614 358" stroke="#2D4A5E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

            <!-- Front Bumper & Headlights -->
            <path d="M496 394 L608 390 L610 420 L496 424 Z" fill="#EDF4F8" stroke="#2D4A5E" stroke-width="2"/>
            <polygon points="502,398 532,406 528,416 502,412" fill="#F59E0B" stroke="#2D4A5E" stroke-width="1.5"/>
            <polygon points="578,396 604,394 604,406 580,408" fill="#FEF08A" stroke="#2D4A5E" stroke-width="1.5"/>
            <circle cx="556" cy="410" r="6" fill="#CBD5E1" stroke="#64748B" stroke-width="1.5"/>

            <!-- Wheels -->
            <g class="gwf-wheel">
              <circle cx="198" cy="436" r="28" fill="#2A3E4C" stroke="#1B2A34" stroke-width="3"/>
              <circle cx="198" cy="436" r="16" fill="#CBD8E2"/>
              <circle cx="198" cy="436" r="6" fill="#475E6E"/>
            </g>
            <g class="gwf-wheel">
              <circle cx="384" cy="442" r="30" fill="#2A3E4C" stroke="#1B2A34" stroke-width="3"/>
              <circle cx="384" cy="442" r="17" fill="#CBD8E2"/>
              <circle cx="384" cy="442" r="6" fill="#475E6E"/>
            </g>

            <!-- Small Roof Mount Point Highlight -->
            <circle class="gwf-mount-beacon" cx="416" cy="288" r="7" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2.5"/>
          </g>

          <!-- ==================== STEP 1 & 2: MAGNIFYING ZOOM CALLOUT + GPS DEVICE ==================== -->
          <g class="gwf-zoom-group">
            <!-- Translucent cyan zoom cone connecting bus roof mount to circle -->
            <polygon points="274,242 426,238 416,292" fill="url(#gwfCone)"/>

            <!-- Circular lens frame -->
            <circle cx="348" cy="182" r="100" fill="url(#gwfLensBg)" stroke="#334E63" stroke-width="5" filter="url(#gwfShadow)"/>

            <g clip-path="url(#gwfLensClip)">
              <!-- Mounting surface inside zoom lens -->
              <rect x="246" y="80" width="204" height="204" fill="url(#gwfLensBg)"/>
              <ellipse cx="348" cy="236" rx="76" ry="22" fill="#CBD8E3" opacity="0.55"/>

              <!-- Color-coded wire harness (draw on in Step 1, pulse power in Step 2!) -->
              <g class="gwf-wires">
                <path class="gwf-wire w-red" d="M242 208 C264 202 276 196 296 188" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/>
                <path class="gwf-wire w-yellow" d="M244 222 C268 214 282 206 300 194" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>
                <path class="gwf-wire w-blue" d="M248 236 C272 224 286 214 304 200" stroke="#2563EB" stroke-width="4.5" stroke-linecap="round"/>
              </g>
              <!-- Upper coaxial antenna cable -->
              <path class="gwf-wire w-cable" d="M394 152 L456 126" stroke="#334155" stroke-width="7" stroke-linecap="round"/>

              <!-- GPS Tracker Box (drops onto mount in Step 1!) -->
              <g class="gwf-gps-unit">
                <!-- Mounting ears / flanges -->
                <path d="M276 164 L306 148 L322 158 L294 176 Z" fill="#64748B" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M358 210 L388 192 L414 206 L386 226 Z" fill="#64748B" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Main beveled matte chassis -->
                <path d="M294 166 L354 134 C362 130 372 130 380 134 L412 152 C418 156 418 164 412 168 L412 184 L350 218 L294 186 Z" fill="#3B4A59" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M294 166 L354 134 C362 130 372 130 380 134 L412 152 C418 156 418 162 412 166 L354 198 C346 202 336 202 328 198 Z" fill="url(#gwfGpsTop)" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Embossed GPS label -->
                <text x="356" y="168" text-anchor="middle" fill="#1E293B" font-size="18" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" transform="rotate(-24 356 168)">GPS</text>

                <!-- Indicator LEDs (power on in Step 2!) -->
                <circle class="gwf-led gwf-led-green" cx="318" cy="176" r="4.5" fill="#94A3B8"/>
                <circle class="gwf-led gwf-led-blue" cx="332" cy="184" r="4.5" fill="#94A3B8"/>

                <!-- Tightening Screw Fasteners (Step 1!) -->
                <g class="gwf-screw s1" transform="translate(297, 162)">
                  <ellipse cx="0" cy="0" rx="7.5" ry="5.5" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>
                  <line x1="-4" y1="0" x2="4" y2="0" stroke="#334155" stroke-width="1.8"/>
                  <line x1="0" y1="-3" x2="0" y2="3" stroke="#334155" stroke-width="1.8"/>
                </g>
                <g class="gwf-screw s2" transform="translate(388, 208)">
                  <ellipse cx="0" cy="0" rx="7.5" ry="5.5" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>
                  <line x1="-4" y1="0" x2="4" y2="0" stroke="#334155" stroke-width="1.8"/>
                  <line x1="0" y1="-3" x2="0" y2="3" stroke="#334155" stroke-width="1.8"/>
                </g>
              </g>

              <!-- Tiny AIS-140 badge inside lens bottom -->
              <g class="gwf-lens-status" transform="translate(284, 240)">
                <rect width="128" height="22" rx="11" fill="#0F172A" opacity="0.88"/>
                <circle class="gwf-status-dot" cx="13" cy="11" r="4" fill="#94A3B8"/>
                <text id="gwf-lens-text" x="70" y="14.5" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="700" font-family="Inter, sans-serif">MOUNTING GPS</text>
              </g>
            </g>
          </g>

          <!-- ==================== STEP 3: WIRELESS SIGNAL WAVES & SATELLITE ==================== -->
          <g class="gwf-signals-group">
            <!-- Small bus-roof Wi-Fi beacon -->
            <g class="gwf-mini-wifi" transform="translate(474, 246)">
              <path class="gwf-arc a1" d="M-12 0 A12 12 0 0 1 12 0" stroke="#2563EB" stroke-width="4" stroke-linecap="round" fill="none"/>
              <path class="gwf-arc a2" d="M-21 -9 A24 24 0 0 1 21 -9" stroke="#38BDF8" stroke-width="4" stroke-linecap="round" fill="none"/>
              <path class="gwf-arc a3" d="M-30 -18 A36 36 0 0 1 30 -18" stroke="#7DD3FC" stroke-width="4" stroke-linecap="round" fill="none"/>
            </g>

            <!-- Left multi-color arcs from GPS lens toward sky -->
            <g transform="translate(466, 152) rotate(-18)">
              <path class="gwf-arc a1" d="M0 -22 A22 22 0 0 1 0 22" stroke="#60A5FA" stroke-width="6" stroke-linecap="round" fill="none"/>
              <path class="gwf-arc a2" d="M12 -34 A34 34 0 0 1 12 34" stroke="#38BDF8" stroke-width="6" stroke-linecap="round" fill="none"/>
              <path class="gwf-arc a3" d="M24 -46 A46 46 0 0 1 24 46" stroke="#7DD3FC" stroke-width="6" stroke-linecap="round" fill="none"/>
            </g>

            <!-- Center colorful arcs from bus up to satellite -->
            <g transform="translate(592, 160) rotate(12)">
              <path class="gwf-arc a1" d="M-48 -28 A56 56 0 0 0 48 -28" stroke="#F97316" stroke-width="6.5" stroke-linecap="round" fill="none"/>
              <path class="gwf-arc a2" d="M-64 -16 A74 74 0 0 0 64 -16" stroke="#2563EB" stroke-width="6.5" stroke-linecap="round" fill="none"/>
              <path class="gwf-arc a3" d="M-80 -4 A92 92 0 0 0 80 -4" stroke="#38BDF8" stroke-width="6.5" stroke-linecap="round" fill="none"/>
              <path class="gwf-arc a4" d="M-96 8 A110 110 0 0 0 96 8" stroke="#7DD3FC" stroke-width="6.5" stroke-linecap="round" fill="none"/>
            </g>

            <!-- Orbiting Vector Satellite -->
            <g class="gwf-satellite" transform="translate(652, 82) rotate(-18)">
              <!-- Left solar wing -->
              <rect x="-56" y="-12" width="38" height="24" rx="3" fill="#93C5FD" stroke="#2D4A5E" stroke-width="2.5"/>
              <line x1="-43" y1="-12" x2="-43" y2="12" stroke="#2D4A5E" stroke-width="1.5"/>
              <line x1="-30" y1="-12" x2="-30" y2="12" stroke="#2D4A5E" stroke-width="1.5"/>
              <line x1="-56" y1="0" x2="-18" y2="0" stroke="#2D4A5E" stroke-width="1.5"/>
              <!-- Right solar wing -->
              <rect x="18" y="-12" width="38" height="24" rx="3" fill="#93C5FD" stroke="#2D4A5E" stroke-width="2.5"/>
              <line x1="31" y1="-12" x2="31" y2="12" stroke="#2D4A5E" stroke-width="1.5"/>
              <line x1="44" y1="-12" x2="44" y2="12" stroke="#2D4A5E" stroke-width="1.5"/>
              <line x1="18" y1="0" x2="56" y2="0" stroke="#2D4A5E" stroke-width="1.5"/>
              <!-- Satellite core & dish -->
              <rect x="-15" y="-15" width="30" height="30" rx="6" fill="#CBD8E3" stroke="#2D4A5E" stroke-width="2.5"/>
              <path d="M-12 22 A14 14 0 0 0 12 22 Z" fill="#FFFFFF" stroke="#2D4A5E" stroke-width="2.5"/>
              <line x1="0" y1="22" x2="0" y2="30" stroke="#2D4A5E" stroke-width="2.5"/>
              <circle cx="0" cy="31" r="2.5" fill="#F97316"/>
            </g>

            <!-- Right signal arcs beaming down to smartphone -->
            <g transform="translate(722, 166) rotate(-26)">
              <path class="gwf-arc a1" d="M-32 -14 A36 36 0 0 0 32 -14" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round" fill="none"/>
              <path class="gwf-arc a2" d="M-46 -2 A52 52 0 0 0 46 -2" stroke="#7DD3FC" stroke-width="5.5" stroke-linecap="round" fill="none"/>
              <path class="gwf-arc a3" d="M-18 -26 A22 22 0 0 0 18 -26" stroke="#F97316" stroke-width="5.5" stroke-linecap="round" fill="none"/>
            </g>
            <g transform="translate(744, 212) rotate(52)">
              <path class="gwf-arc a2" d="M-24 -8 A28 28 0 0 1 24 -8" stroke="#F97316" stroke-width="6" stroke-linecap="round" fill="none"/>
              <path class="gwf-arc a3" d="M-38 4 A42 42 0 0 1 38 4" stroke="#FB923C" stroke-width="5" stroke-linecap="round" fill="none"/>
            </g>
          </g>

          <!-- ==================== STEP 4: FLOATING SMARTPHONE & LIVE MAP ==================== -->
          <g class="gwf-phone-group" filter="url(#gwfShadow)">
            <!-- Tilted metallic phone body -->
            <path d="M838 112 C841 92 858 80 878 83 L996 100 C1016 103 1028 121 1025 141 L970 456 C967 476 949 488 929 485 L811 468 C791 465 779 447 782 427 Z" fill="#5D7489" stroke="#1E3140" stroke-width="3.5"/>
            <path d="M843 114 C845 97 859 87 876 90 L987 106 C1003 108 1014 123 1011 140 L957 449 C954 466 939 476 922 474 L811 458 C795 456 784 441 787 424 Z" fill="#1E2E3E"/>

            <!-- Inside Screen (clipped cleanly) -->
            <g clip-path="url(#gwfPhoneClip)">
              <!-- Crisp street map background -->
              <rect x="780" y="88" width="240" height="390" fill="#F1F5F9"/>
              <!-- Green parks -->
              <polygon points="820,160 880,152 872,220 810,232" fill="#D2ECDF"/>
              <polygon points="900,280 980,268 965,360 885,350" fill="#D2ECDF"/>
              <!-- River winding through -->
              <path d="M785 388 Q850 320 905 310 T1012 212" stroke="#BAE6FD" stroke-width="18" fill="none" stroke-linecap="round"/>
              <!-- Street grid -->
              <g stroke="#FFFFFF" stroke-width="6" fill="none">
                <path d="M780 185 L1020 220"/>
                <path d="M775 268 L1015 302"/>
                <path d="M770 342 L1010 378"/>
                <path d="M862 110 L805 455"/>
                <path d="M932 120 L875 465"/>
                <path d="M982 128 L925 470"/>
              </g>

              <!-- Search bar -->
              <g transform="rotate(8.2 918 148)">
                <rect x="852" y="132" width="132" height="28" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
                <circle cx="868" cy="146" r="5" stroke="#94A3B8" stroke-width="2" fill="none"/>
                <line x1="872" y1="150" x2="876" y2="154" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
              </g>

              <!-- Blue animated live route on map -->
              <path class="gwf-map-route" d="M846 376 L868 294 L922 252 L948 214" stroke="#2563EB" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              <path d="M846 376 L868 294 L922 252 L948 214" stroke="#93C5FD" stroke-width="2" stroke-linecap="round" fill="none"/>
              <!-- Start stop dot -->
              <circle cx="846" cy="376" r="6" fill="#FFFFFF" stroke="#2563EB" stroke-width="3"/>
              <!-- Alternate branch -->
              <path d="M868 294 L832 232" stroke="#60A5FA" stroke-width="4" stroke-linecap="round" fill="none"/>
              <circle cx="832" cy="232" r="5" fill="#FFFFFF" stroke="#60A5FA" stroke-width="2.5"/>

              <!-- Pulsing Live Bus Location Pin (pops in at Step 4!) -->
              <g transform="translate(948, 208)">
                <g class="gwf-map-pin">
                  <ellipse class="gwf-pin-ripple" cx="0" cy="14" rx="16" ry="7" fill="none" stroke="#2563EB" stroke-width="2.5"/>
                  <path d="M0 -34 C-14 -34 -24 -23 -24 -10 C-24 6 0 24 0 24 C0 24 24 6 24 -10 C24 -23 14 -34 0 -34Z" fill="#2563EB" stroke="#FFFFFF" stroke-width="3"/>
                  <circle cx="0" cy="-11" r="12" fill="#FFFFFF"/>
                  <rect x="-7" y="-16" width="14" height="9" rx="2" fill="#2563EB"/>
                  <rect x="-5" y="-14" width="10" height="4" rx="1" fill="#FFFFFF"/>
                  <circle cx="-4" cy="-6" r="1.5" fill="#2563EB"/>
                  <circle cx="4" cy="-6" r="1.5" fill="#2563EB"/>
                </g>
              </g>

              <!-- Dimmed screen overlay before Step 4 -->
              <rect class="gwf-screen-dim" x="780" y="88" width="240" height="390" fill="#1E293B"/>

              <!-- Bottom Live Tracking Card (slides up in Step 4!) -->
              <g class="gwf-phone-card" transform="rotate(8.2 880 412)">
                <rect x="802" y="378" width="152" height="66" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
                <text x="814" y="401" fill="#0F172A" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">TN 10 AB 6364</text>
                <text x="814" y="416" fill="#059669" font-size="9" font-weight="700" font-family="Inter, sans-serif">● Live • Demo</text>
                <rect x="814" y="425" width="76" height="5" rx="2.5" fill="#CBD5E1"/>
                <rect x="909" y="391" width="35" height="34" rx="7" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.2"/>
                <text x="926.5" y="405" text-anchor="middle" fill="#64748B" font-size="7" font-weight="700" font-family="Inter, sans-serif">ETA</text>
                <text x="926.5" y="418" text-anchor="middle" fill="#0F172A" font-size="8.5" font-weight="800" font-family="Inter, sans-serif">3 MIN</text>
              </g>
            </g>

            <!-- Phone speaker notch -->
            <rect x="906" y="106" width="44" height="6" rx="3" fill="#0F172A" transform="rotate(8.2 928 109)"/>
          </g>

          <!-- Decorative floating pin + wifi icon top right -->
          <g class="gwf-float-deco" transform="translate(1018, 92)">
            <path d="M0 -18 C-7 -18 -13 -12 -13 -5 C-13 4 0 14 0 14 C0 14 13 4 13 -5 C13 -12 7 -18 0 -18Z" fill="#F97316"/>
            <circle cx="0" cy="-5" r="4.5" fill="#FFFFFF"/>
          </g>
        </svg>
      </div>

      <!-- Interactive 4-Step Controls Bar -->
      <div class="gwf-controls">
        <div class="gwf-steps" role="tablist" aria-label="GPS tracking workflow steps">
          <button type="button" class="gwf-step-btn active" data-gwf-step="1" role="tab" aria-selected="true">
            <span class="gwf-num">1</span>
            <span class="gwf-step-txt">
              <strong>Bus &amp; GPS Install</strong>
              <small>Screws &amp; wires</small>
            </span>
          </button>
          <button type="button" class="gwf-step-btn" data-gwf-step="2" role="tab" aria-selected="false">
            <span class="gwf-num">2</span>
            <span class="gwf-step-txt">
              <strong>Activation</strong>
              <small>Power on LED</small>
            </span>
          </button>
          <button type="button" class="gwf-step-btn" data-gwf-step="3" role="tab" aria-selected="false">
            <span class="gwf-num">3</span>
            <span class="gwf-step-txt">
              <strong>Signal Transmission</strong>
              <small>Wireless waves</small>
            </span>
          </button>
          <button type="button" class="gwf-step-btn" data-gwf-step="4" role="tab" aria-selected="false">
            <span class="gwf-num">4</span>
            <span class="gwf-step-txt">
              <strong>Mobile App Display</strong>
              <small>Live map &amp; ETA</small>
            </span>
          </button>
        </div>

        <button type="button" id="gwf-toggle-btn" class="gwf-play-btn" aria-label="Pause or play auto loop">
          <span id="gwf-toggle-icon">❚❚</span>
          <span id="gwf-toggle-text">Pause</span>
        </button>
      </div>

      <div class="gwf-progress-track">
        <div id="gwf-progress-bar" class="gwf-progress-bar"></div>
      </div>
    </div>
  `;
}

export function initGpsWorkflow() {
  const root = document.getElementById("gwf-root");
  if (!root) return () => {};

  const lensText = document.getElementById("gwf-lens-text");
  const btns = [...root.querySelectorAll("[data-gwf-step]")];
  const toggleBtn = document.getElementById("gwf-toggle-btn");
  const toggleIcon = document.getElementById("gwf-toggle-icon");
  const toggleText = document.getElementById("gwf-toggle-text");
  const progressBar = document.getElementById("gwf-progress-bar");

  const LABELS = {
    1: "MOUNTING GPS",
    2: "POWER ON • LOCKED",
    3: "SENDING SIGNAL",
    4: "CONNECTED LIVE",
  };
  const STEP_MS = 2800;

  let step = 1;
  let playing = true;
  let timer = null;

  function setStep(n) {
    step = n;
    root.setAttribute("data-step", String(n));
    if (lensText) lensText.textContent = LABELS[n] || LABELS[1];
    btns.forEach((b) => {
      const active = Number(b.dataset.gwfStep) === n;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    if (progressBar) {
      progressBar.style.transition = "none";
      progressBar.style.width = `${((n - 1) / 4) * 100}%`;
      // Trigger smooth fill to next milestone
      requestAnimationFrame(() => {
        if (playing) {
          progressBar.style.transition = `width ${STEP_MS}ms linear`;
          progressBar.style.width = `${(n / 4) * 100}%`;
        } else {
          progressBar.style.transition = "width 250ms ease";
          progressBar.style.width = `${(n / 4) * 100}%`;
        }
      });
    }
  }

  function startLoop() {
    stopLoop();
    if (!playing) return;
    timer = setInterval(() => {
      const next = step >= 4 ? 1 : step + 1;
      setStep(next);
    }, STEP_MS);
  }

  function stopLoop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  btns.forEach((b) => {
    b.addEventListener("click", () => {
      setStep(Number(b.dataset.gwfStep));
      if (playing) startLoop();
    });
  });

  toggleBtn?.addEventListener("click", () => {
    playing = !playing;
    if (toggleIcon) toggleIcon.textContent = playing ? "❚❚" : "▶";
    if (toggleText) toggleText.textContent = playing ? "Pause" : "Play";
    if (playing) {
      setStep(step);
      startLoop();
    } else {
      stopLoop();
      if (progressBar) {
        progressBar.style.transition = "width 200ms ease";
        progressBar.style.width = `${(step / 4) * 100}%`;
      }
    }
  });

  // Trigger on scroll into view when supported
  let observer = null;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && playing && !timer) {
            setStep(step);
            startLoop();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(root);
  }

  setStep(1);
  startLoop();

  return () => {
    stopLoop();
    if (observer) observer.disconnect();
  };
}
