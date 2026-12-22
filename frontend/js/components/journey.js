// Small animated strip that explains each page in three simple steps.
const PAGES = {
  "/about": ["We build the link", "Bus, college and parent", "Everyone stays informed"],
  "/features": ["Bus sends location", "System checks it", "You get useful updates"],
  "/parent-app": ["Open the app", "See your bus", "Leave on time"],
  "/admin-platform": ["Buses report in", "Staff see the fleet", "Act on reminders"],
  "/how-it-works": ["GPS on the bus", "Mobile network", "Map on your phone"],
  "/live-demo": ["Demo bus moves", "Demo signal sent", "Watch it on the map"],
  "/faq": ["You have a question", "Find it below", "Or contact us"],
  "/request-demo": ["Fill the form", "We contact you", "See the demo"],
  "/request-quote": ["Share your fleet size", "We review it", "Get your quote"],
  "/contact": ["Send a message", "It reaches our team", "We reply"],
};
const ICONS = ["🚌", "📡", "📱"];

export function addJourney(main, path) {
  const steps = PAGES[path];
  if (!steps) return;
  const html = `<div class="journey"><div class="journey-road"><span class="journey-dot"></span></div>
    ${steps.map((s, i) => `<div class="journey-step" style="--i:${i}"><b aria-hidden="true">${ICONS[i]}</b><span>${s}</span></div>`).join("")}</div>`;
  const first = main.querySelector("section");
  first?.insertAdjacentHTML("afterend", html);
}
