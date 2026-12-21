/**
 * Custom animated SVG micro-illustrations for Find My Bus.
 * Replaces long paragraphs with instant visual understanding & smooth motion.
 * Palette matches the official Find My Bus logo (Royal Purple + Bus Yellow + Clean Ink).
 */

export const ANIM_ICONS = {
  bus: `
    <svg class="anim-svg anim-bus" viewBox="0 0 80 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line class="anim-speed-line l1" x1="2" y1="22" x2="14" y2="22" stroke="#A78BFA" stroke-width="2.5" stroke-linecap="round"/>
      <line class="anim-speed-line l2" x1="5" y1="30" x2="16" y2="30" stroke="#DDD6FE" stroke-width="2.5" stroke-linecap="round"/>
      <line class="anim-speed-line l3" x1="1" y1="38" x2="12" y2="38" stroke="#A78BFA" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="44" cy="49" rx="24" ry="4" fill="#EDE9FE"/>
      <g class="anim-bus-chassis">
        <rect x="18" y="13" width="52" height="30" rx="8" fill="#FACC15"/>
        <rect x="18" y="34" width="52" height="5" fill="#6D28D9"/>
        <rect x="23" y="18" width="11" height="11" rx="3" fill="#DDD6FE"/>
        <rect x="37" y="18" width="11" height="11" rx="3" fill="#DDD6FE"/>
        <path d="M51 18H63C66 18 68 20.5 68 23.5V29H51V18Z" fill="#C4B5FD"/>
        <circle cx="65" cy="36.5" r="2.3" fill="#FEF9C3"/>
      </g>
      <g class="anim-wheel w1">
        <circle cx="31" cy="43" r="6.5" fill="#1E1B4B"/>
        <circle cx="31" cy="43" r="2.5" fill="#E0E7FF"/>
      </g>
      <g class="anim-wheel w2">
        <circle cx="57" cy="43" r="6.5" fill="#1E1B4B"/>
        <circle cx="57" cy="43" r="2.5" fill="#E0E7FF"/>
      </g>
    </svg>`,

  pin: `
    <svg class="anim-svg anim-pin" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse class="anim-radar-ring r1" cx="32" cy="50" rx="14" ry="5" stroke="#7C3AED" stroke-width="2.5"/>
      <ellipse class="anim-radar-ring r2" cx="32" cy="50" rx="14" ry="5" stroke="#FACC15" stroke-width="2"/>
      <g class="anim-pin-drop">
        <path d="M32 8C21.5 8 13 16.5 13 27C13 40 32 51 32 51C32 51 51 40 51 27C51 16.5 42.5 8 32 8Z" fill="#FACC15" stroke="#6D28D9" stroke-width="3"/>
        <circle cx="32" cy="26" r="7" fill="#6D28D9"/>
        <circle cx="32" cy="26" r="2.5" fill="#FFFFFF"/>
      </g>
    </svg>`,

  bell: `
    <svg class="anim-svg anim-bell" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path class="anim-bell-wave w1" d="M12 22C9 27 9 33 12 38" stroke="#7C3AED" stroke-width="3" stroke-linecap="round"/>
      <path class="anim-bell-wave w2" d="M52 22C55 27 55 33 52 38" stroke="#7C3AED" stroke-width="3" stroke-linecap="round"/>
      <g class="anim-bell-body">
        <path d="M32 10C22 10 17 17 17 27V38L12 44H52L47 38V27C47 17 42 10 32 10Z" fill="#6D28D9"/>
        <circle cx="32" cy="10" r="3" fill="#FACC15"/>
        <circle cx="32" cy="49" r="5" fill="#FACC15"/>
      </g>
      <circle class="anim-badge-pop" cx="46" cy="16" r="7" fill="#EF4444" stroke="#FFFFFF" stroke-width="2.5"/>
    </svg>`,

  voice: `
    <svg class="anim-svg anim-voice" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="16" fill="#F3E8FF"/>
      <rect class="anim-eq b1" x="17" y="26" width="5" height="12" rx="2.5" fill="#7C3AED"/>
      <rect class="anim-eq b2" x="25" y="18" width="5" height="28" rx="2.5" fill="#6D28D9"/>
      <rect class="anim-eq b3" x="33" y="22" width="5" height="20" rx="2.5" fill="#FACC15"/>
      <rect class="anim-eq b4" x="41" y="26" width="5" height="12" rx="2.5" fill="#7C3AED"/>
    </svg>`,

  route: `
    <svg class="anim-svg anim-route" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 46C22 46 22 18 34 18H50" stroke="#DDD6FE" stroke-width="5" stroke-linecap="round"/>
      <path class="anim-route-dash" d="M12 46C22 46 22 18 34 18H50" stroke="#6D28D9" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="6 6"/>
      <circle cx="12" cy="46" r="6" fill="#FACC15" stroke="#6D28D9" stroke-width="2.5"/>
      <circle cx="51" cy="18" r="6" fill="#6D28D9"/>
      <circle class="anim-travel-dot" r="4" fill="#10B981" stroke="#FFFFFF" stroke-width="1.5">
        <animateMotion dur="2.2s" repeatCount="indefinite" path="M12 46C22 46 22 18 34 18H50"/>
      </circle>
    </svg>`,

  gauge: `
    <svg class="anim-svg anim-gauge" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 44A22 22 0 1 1 52 44" stroke="#EDE9FE" stroke-width="7" stroke-linecap="round"/>
      <path d="M12 44A22 22 0 0 1 39 20" stroke="#10B981" stroke-width="7" stroke-linecap="round"/>
      <path d="M39 20A22 22 0 0 1 52 44" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
      <g class="anim-needle">
        <line x1="32" y1="44" x2="43" y2="25" stroke="#1E1B4B" stroke-width="4" stroke-linecap="round"/>
      </g>
      <circle cx="32" cy="44" r="5" fill="#6D28D9"/>
    </svg>`,

  fuel: `
    <svg class="anim-svg anim-fuel" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="14" y="14" width="26" height="38" rx="6" stroke="#6D28D9" stroke-width="3" fill="#F5F3FF"/>
      <rect class="anim-fuel-fill" x="18" y="30" width="18" height="18" rx="3" fill="#FACC15"/>
      <rect x="19" y="19" width="16" height="9" rx="2" fill="#DDD6FE"/>
      <path d="M40 24L48 20C50 20 51 22 51 24V42C51 45 49 47 46 47C43 47 41 45 41 42V33" stroke="#6D28D9" stroke-width="3" stroke-linecap="round"/>
      <line x1="10" y1="52" x2="44" y2="52" stroke="#6D28D9" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

  health: `
    <svg class="anim-svg anim-health" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="12" width="48" height="40" rx="12" fill="#ECFDF5" stroke="#10B981" stroke-width="2.5"/>
      <path class="anim-ecg" d="M13 33H22L26 22L32 43L38 26L42 33H51" stroke="#059669" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  bars: `
    <svg class="anim-svg anim-bars" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect class="anim-bar r1" x="12" y="30" width="10" height="22" rx="4" fill="#C4B5FD"/>
      <rect class="anim-bar r2" x="27" y="18" width="10" height="34" rx="4" fill="#6D28D9"/>
      <rect class="anim-bar r3" x="42" y="12" width="10" height="40" rx="4" fill="#FACC15"/>
      <line x1="8" y1="52" x2="56" y2="52" stroke="#1E1B4B" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

  chat: `
    <svg class="anim-svg anim-chat" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g class="anim-float-slow">
        <path d="M10 18C10 13.6 13.6 10 18 10H46C50.4 10 54 13.6 54 18V36C54 40.4 50.4 44 46 44H26L14 53V44H18C13.6 44 10 40.4 10 36V18Z" fill="#6D28D9"/>
        <circle class="anim-dot d1" cx="24" cy="27" r="3" fill="#FACC15"/>
        <circle class="anim-dot d2" cx="32" cy="27" r="3" fill="#FFFFFF"/>
        <circle class="anim-dot d3" cx="40" cy="27" r="3" fill="#FACC15"/>
      </g>
    </svg>`,

  loop: `
    <svg class="anim-svg anim-loop" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g class="anim-spin-slow">
        <path d="M16 32A16 16 0 0 1 45 21" stroke="#6D28D9" stroke-width="4" stroke-linecap="round"/>
        <path d="M46 14V22H38" stroke="#6D28D9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M48 32A16 16 0 0 1 19 43" stroke="#FACC15" stroke-width="4" stroke-linecap="round"/>
        <path d="M18 50V42H26" stroke="#FACC15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <circle cx="32" cy="32" r="5" fill="#10B981"/>
    </svg>`,

  server: `
    <svg class="anim-svg anim-server" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="10" y="10" width="44" height="18" rx="6" fill="#6D28D9"/>
      <rect x="10" y="34" width="44" height="18" rx="6" fill="#1E1B4B"/>
      <circle class="anim-blink b1" cx="20" cy="19" r="3" fill="#FACC15"/>
      <circle class="anim-blink b2" cx="20" cy="43" r="3" fill="#22D3EE"/>
      <rect x="29" y="17" width="16" height="4" rx="2" fill="rgba(255,255,255,0.45)"/>
      <rect x="29" y="41" width="16" height="4" rx="2" fill="rgba(255,255,255,0.45)"/>
    </svg>`,

  shield: `
    <svg class="anim-svg anim-shield" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M32 8L52 16V30C52 43 43 52 32 56C21 52 12 43 12 30V16L32 8Z" fill="#6D28D9"/>
      <path class="anim-check-draw" d="M23 32L29 38L42 25" stroke="#FACC15" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  ai: `
    <svg class="anim-svg anim-ai" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="16" fill="#F3E8FF"/>
      <path class="anim-spark-big" d="M30 14L33.8 26.2L46 30L33.8 33.8L30 46L26.2 33.8L14 30L26.2 26.2L30 14Z" fill="#6D28D9"/>
      <path class="anim-spark-sm" d="M46 14L47.8 19.2L53 21L47.8 22.8L46 28L44.2 22.8L39 21L44.2 19.2L46 14Z" fill="#FACC15"/>
      <circle class="anim-dot d2" cx="20" cy="46" r="3" fill="#06B6D4"/>
    </svg>`,

  remind: `
    <svg class="anim-svg anim-remind" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="12" y="14" width="38" height="40" rx="8" fill="#F5F3FF" stroke="#6D28D9" stroke-width="3"/>
      <rect x="12" y="14" width="38" height="12" rx="6" fill="#6D28D9"/>
      <line x1="22" y1="9" x2="22" y2="18" stroke="#181230" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="40" y1="9" x2="40" y2="18" stroke="#181230" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="20" y="33" width="22" height="4" rx="2" fill="#C4B5FD"/>
      <rect x="20" y="42" width="14" height="4" rx="2" fill="#DDD6FE"/>
      <g class="anim-badge-pop">
        <circle cx="46" cy="44" r="10" fill="#FACC15" stroke="#6D28D9" stroke-width="2.5"/>
        <line x1="46" y1="39" x2="46" y2="45" stroke="#181230" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="46" cy="49" r="1.5" fill="#181230"/>
      </g>
    </svg>`,
};

export function animIcon(name, size = 56, className = "") {
  const raw = ANIM_ICONS[name] || ANIM_ICONS.pin;
  return `<span class="anim-icon-wrap ${className}" style="width:${size}px;height:${size}px;">${raw}</span>`;
}
