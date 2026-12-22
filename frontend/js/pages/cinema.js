// Home hero: scrolling moves through 348 pictures made from four video clips.
const COUNT = 348;
const TEXT = [ // start point (0 to 1), heading, line
  [0, "Where is the college bus?", "It starts with a small GPS tracker."],
  [0.24, "Fitted inside the bus", "The tracker is wired to the bus and switched on."],
  [0.48, "Location on the move", "The bus sends its position through the mobile network."],
  [0.73, "Right on your phone", "Parents see the bus before it reaches the stop."],
];

export const renderCinema = () => `
  <section class="cine"><div class="cine-stage">
    <canvas width="1280" height="720" aria-hidden="true"></canvas>
    ${TEXT.map(([, h, p], i) => `<div class="cine-text${i ? "" : " on"}"><${i ? "h2" : "h1"}>${h}</${i ? "h2" : "h1"}><p>${p}</p></div>`).join("")}
    <div class="cine-actions"><a href="/request-demo" data-link class="btn btn-yellow btn-lg">Request a Demo</a></div>
    <div class="cine-bar"></div>
  </div></section>`;

export function initCinema() {
  const root = document.querySelector(".cine");
  const ctx = root.querySelector("canvas").getContext("2d");
  const texts = root.querySelectorAll(".cine-text");
  const bar = root.querySelector(".cine-bar");
  const images = [];
  let frame = 0, dead = false, smooth = 0, last = performance.now();

  // Load every 8th picture first, then fill the gaps.
  const queue = [8, 4, 2, 1].flatMap((step) =>
    [...Array(COUNT).keys()].filter((i) => i % step === 0 && (step === 8 || i % (step * 2))));
  const loadNext = () => {
    if (dead || !queue.length) return;
    const i = queue.shift();
    const img = new Image();
    img.onload = () => { images[i] = img; loadNext(); };
    img.onerror = loadNext;
    img.src = `/assets/frames/${String(i + 1).padStart(3, "0")}.webp`;
  };
  for (let n = 0; n < 6; n++) loadNext();

  const nearest = (i) => {
    for (let d = 0; d < COUNT; d++) {
      const img = images[i - d] || images[i + d];
      if (img) return img;
    }
  };

  const tick = (now) => {
    const r = root.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    smooth += (p - smooth) * (1 - Math.exp(-Math.max(0, now - last) / 140));
    last = now;
    const exact = smooth * (COUNT - 1);
    const i = Math.floor(exact);
    const a = nearest(i), b = images[i + 1];
    if (a) {
      ctx.globalAlpha = 1;
      ctx.drawImage(a, 0, 0, 1280, 720);
      if (b) { // blend into the next picture
        ctx.globalAlpha = exact - i;
        ctx.drawImage(b, 0, 0, 1280, 720);
      }
    }
    const current = TEXT.findLastIndex(([start]) => smooth >= start);
    texts.forEach((t, n) => t.classList.toggle("on", n === current));
    bar.style.transform = `scaleX(${p})`;
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);

  return () => {
    dead = true;
    cancelAnimationFrame(frame);
  };
}
