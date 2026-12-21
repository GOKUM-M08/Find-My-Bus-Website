/**
 * Interactive Live Bus Tracking Demonstration using Leaflet + OpenStreetMap.
 * Fetches simulated bus paths from GET /api/demo/buses (falls back cleanly offline).
 * ALWAYS clearly labeled as: "Interactive Demonstration – Simulated Bus Locations".
 */

import { icon } from "../icons.js";
import { FALLBACK_DEMO_FLEET } from "../data.js";

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function interpolateAlongPath(path, progress) {
  if (!path || path.length === 0) return [13.2, 80.14];
  if (path.length === 1) return path[0];
  const clamped = Math.max(0, Math.min(0.9999, progress));
  const scaled = clamped * (path.length - 1);
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const p1 = path[idx];
  const p2 = path[Math.min(idx + 1, path.length - 1)];
  return [lerp(p1[0], p2[0], frac), lerp(p1[1], p2[1], frac)];
}

function formatTimeNow() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export function renderLiveTrackingSection({ compact = false } = {}) {
  return `
    <div class="live-demo-shell ${compact ? "live-demo-compact" : ""}">
      <div class="live-demo-banner">
        <div class="live-demo-banner-left">
          <span class="pulse-dot amber"></span>
          <strong>Interactive Demonstration – Simulated Bus Locations</strong>
        </div>
        <div class="live-demo-controls">
          <button type="button" id="demo-play-toggle" class="demo-ctrl-btn" title="Pause or resume simulation">
            ${icon("pause", 14)} <span>Pause</span>
          </button>
          <button type="button" id="demo-fit-all" class="demo-ctrl-btn" title="View all simulated routes">
            ${icon("compass", 14)} <span>Fit All</span>
          </button>
        </div>
      </div>

      <div class="live-demo-grid">
        <!-- Sidebar: Bus Selector -->
        <aside class="live-demo-sidebar" aria-label="Simulated bus list">
          <div class="sidebar-head">
            <span>Simulated Fleet</span>
            <span id="demo-bus-count" class="sidebar-count">4 buses</span>
          </div>
          <div id="demo-bus-list" class="demo-bus-list">
            <div class="demo-loading">Loading demonstration routes...</div>
          </div>
          <div class="sidebar-footnote">
            ${icon("alertTriangle", 14)}
            <span>Public demo uses simulated coordinates only. Ready for future integration with our GPS backend.</span>
          </div>
        </aside>

        <!-- Map Area -->
        <div class="live-demo-map-wrap">
          <div id="fmb-leaflet-map" class="fmb-leaflet-map" role="region" aria-label="Interactive OpenStreetMap bus tracking demonstration"></div>

          <!-- Active Bus Information Card -->
          <div id="demo-selected-card" class="demo-info-card hidden" aria-live="polite">
            <div class="demo-info-head">
              <div>
                <span class="demo-info-route" id="dic-route">Route 101</span>
                <h4 id="dic-bus-number">TN 10 AB 6364</h4>
              </div>
              <span class="demo-info-status" id="dic-status">Moving</span>
            </div>
            <div class="demo-info-grid">
              <div>
                <span class="dic-label">Speed</span>
                <strong id="dic-speed">32 km/h</strong>
              </div>
              <div>
                <span class="dic-label">Est. Arrival</span>
                <strong id="dic-eta">14 min</strong>
              </div>
              <div class="dic-span-2">
                <span class="dic-label">Next Stop</span>
                <strong id="dic-next-stop">College Main Gate</strong>
              </div>
            </div>
            <div class="demo-info-foot">
              <span>Last updated: <em id="dic-updated">--</em></span>
              <span class="dic-sim-label">Simulated</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export async function initLiveTrackingMap() {
  const mapEl = document.getElementById("fmb-leaflet-map");
  const listEl = document.getElementById("demo-bus-list");
  const countEl = document.getElementById("demo-bus-count");
  const playBtn = document.getElementById("demo-play-toggle");
  const fitBtn = document.getElementById("demo-fit-all");
  const cardEl = document.getElementById("demo-selected-card");

  if (!mapEl || !listEl) return () => {};

  // Fetch simulated routes from FastAPI backend (fallback gracefully offline)
  let fleet = FALLBACK_DEMO_FLEET;
  try {
    const res = await fetch("/api/demo/buses");
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.buses) && data.buses.length) {
        fleet = data;
      }
    }
  } catch {
    fleet = FALLBACK_DEMO_FLEET;
  }

  const buses = fleet.buses.map((b, i) => ({
    ...b,
    progress: (0.18 + i * 0.21) % 0.9,
    direction: i % 2 === 0 ? 1 : 1,
    lastUpdated: formatTimeNow(),
  }));

  let selectedId = buses[0]?.id || null;
  let playing = true;
  let timerId = null;

  if (countEl) countEl.textContent = `${buses.length} buses`;

  function updateInfoCard(bus) {
    if (!cardEl || !bus) return;
    cardEl.classList.remove("hidden");
    const elRoute = document.getElementById("dic-route");
    const elNum = document.getElementById("dic-bus-number");
    const elStatus = document.getElementById("dic-status");
    const elSpeed = document.getElementById("dic-speed");
    const elEta = document.getElementById("dic-eta");
    const elNext = document.getElementById("dic-next-stop");
    const elUpd = document.getElementById("dic-updated");

    if (elRoute) elRoute.textContent = `${bus.routeCode} • ${bus.routeName}`;
    if (elNum) elNum.textContent = bus.busNumber;
    if (elStatus) {
      elStatus.textContent = bus.status;
      elStatus.className = `demo-info-status ${bus.status.toLowerCase().includes("delay") ? "delayed" : "moving"}`;
    }
    if (elSpeed) elSpeed.textContent = `${bus.speedKmh} km/h`;
    if (elEta) elEta.textContent = `${bus.etaMinutes} min`;
    if (elNext) elNext.textContent = bus.nextStop;
    if (elUpd) elUpd.textContent = bus.lastUpdated;
  }

  function renderBusList() {
    listEl.innerHTML = buses.map((b) => `
      <button type="button" class="demo-bus-item ${b.id === selectedId ? "active" : ""}" data-bus-id="${b.id}">
        <div class="dbi-top">
          <span class="dbi-color" style="background:${b.color};"></span>
          <strong>${b.busNumber}</strong>
          <span class="dbi-speed" data-speed-for="${b.id}">${b.speedKmh} km/h</span>
        </div>
        <div class="dbi-route">${b.routeCode}: ${b.routeName}</div>
        <div class="dbi-foot">
          <span class="dbi-status ${b.status.toLowerCase().includes("delay") ? "delayed" : ""}">${b.status}</span>
          <span class="dbi-eta" data-eta-for="${b.id}">ETA ${b.etaMinutes} min</span>
        </div>
      </button>
    `).join("");
  }

  renderBusList();
  updateInfoCard(buses.find((b) => b.id === selectedId));

  // If Leaflet is unavailable (strict offline environment), render clean interactive SVG fallback map
  if (typeof window.L === "undefined") {
    mapEl.innerHTML = `
      <div class="offline-map-fallback">
        <div class="offline-map-note">Offline Map Preview — Simulated Route Visualization (OpenStreetMap tiles require internet connection)</div>
        <svg id="offline-route-svg" viewBox="0 0 800 460" class="offline-route-svg"></svg>
      </div>
    `;
    const svg = document.getElementById("offline-route-svg");
    const lats = buses.flatMap((b) => b.path.map((p) => p[0]));
    const lngs = buses.flatMap((b) => b.path.map((p) => p[1]));
    const minLat = Math.min(...lats) - 0.025;
    const maxLat = Math.max(...lats) + 0.025;
    const minLng = Math.min(...lngs) - 0.03;
    const maxLng = Math.max(...lngs) + 0.03;
    const project = (lat, lng) => [
      40 + ((lng - minLng) / (maxLng - minLng)) * 720,
      420 - ((lat - minLat) / (maxLat - minLat)) * 380,
    ];

    function drawOfflineSvg() {
      if (!svg) return;
      const routesSvg = buses.map((b) => {
        const pts = b.path.map((p) => project(p[0], p[1]).join(",")).join(" ");
        const isSel = b.id === selectedId;
        const stopsSvg = b.stops.map((s) => {
          const [sx, sy] = project(s.lat, s.lng);
          return `<circle cx="${sx}" cy="${sy}" r="${isSel ? 5 : 3}" fill="#071426" stroke="${b.color}" stroke-width="2"><title>${s.name} (${s.time})</title></circle>`;
        }).join("");
        const cur = interpolateAlongPath(b.path, b.progress);
        const [bx, by] = project(cur[0], cur[1]);
        return `
          <polyline points="${pts}" fill="none" stroke="${b.color}" stroke-width="${isSel ? 5 : 2.5}" stroke-opacity="${isSel ? 0.95 : 0.35}" stroke-linejoin="round"/>
          ${stopsSvg}
          <g transform="translate(${bx}, ${by})" style="cursor:pointer;" data-marker-id="${b.id}">
            <circle r="${isSel ? 16 : 10}" fill="${b.color}" opacity="0.22"/>
            <circle r="${isSel ? 9 : 7}" fill="${b.color}" stroke="#FFFFFF" stroke-width="2.5"/>
            <text x="14" y="4" fill="#FFFFFF" font-size="11" font-weight="700" font-family="Inter, sans-serif">${b.busNumber}</text>
          </g>
        `;
      }).join("");
      svg.innerHTML = `<rect width="800" height="460" fill="#0B1D35"/>${routesSvg}`;
    }

    drawOfflineSvg();
    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".demo-bus-item");
      if (!btn) return;
      selectedId = btn.dataset.busId;
      renderBusList();
      updateInfoCard(buses.find((b) => b.id === selectedId));
      drawOfflineSvg();
    });
    timerId = setInterval(() => {
      if (!playing) return;
      buses.forEach((b) => {
        b.progress = (b.progress + 0.012) % 0.98;
        b.speedKmh = Math.max(12, Math.round(b.baseSpeedKmh + Math.sin(Date.now() / 1200 + b.progress * 10) * 4));
        b.etaMinutes = Math.max(2, Math.round((1 - b.progress) * 28));
        b.lastUpdated = formatTimeNow();
      });
      drawOfflineSvg();
      updateInfoCard(buses.find((b) => b.id === selectedId));
    }, 1000);
    playBtn?.addEventListener("click", () => {
      playing = !playing;
      playBtn.innerHTML = playing ? `${icon("pause", 14)} <span>Pause</span>` : `${icon("play", 14)} <span>Play</span>`;
    });
    return () => {
      if (timerId) clearInterval(timerId);
    };
  }

  // Real Leaflet + OpenStreetMap Map Initialization
  const L = window.L;
  const map = L.map(mapEl, {
    center: [13.21, 80.12],
    zoom: 11,
    zoomControl: true,
    scrollWheelZoom: false,
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors | Simulated Demo Data',
    maxZoom: 18,
  }).addTo(map);

  const routeLayers = {};
  const stopLayerGroup = L.layerGroup().addTo(map);
  const busMarkers = {};
  const allBounds = [];

  function makeBusIcon(bus, isSelected) {
    return L.divIcon({
      className: "fmb-leaflet-bus-marker",
      html: `
        <div class="map-bus-pin ${isSelected ? "selected" : ""}" style="--bus-color:${bus.color};">
          <span class="map-bus-pulse"></span>
          <span class="map-bus-dot">${icon("bus", isSelected ? 16 : 13)}</span>
          <span class="map-bus-label">${bus.busNumber}</span>
        </div>
      `,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
    });
  }

  function renderStopsForSelected() {
    stopLayerGroup.clearLayers();
    const sel = buses.find((b) => b.id === selectedId);
    if (!sel) return;
    sel.stops.forEach((s, idx) => {
      const isDest = idx === sel.stops.length - 1;
      L.circleMarker([s.lat, s.lng], {
        radius: isDest ? 8 : 5.5,
        fillColor: isDest ? "#22D3EE" : "#FFFFFF",
        color: sel.color,
        weight: 2.5,
        fillOpacity: 1,
      })
        .bindPopup(`<strong>${s.name}</strong><br/><span style="color:#475569;font-size:12px;">Scheduled: ${s.time} (Demo)</span>`)
        .addTo(stopLayerGroup);
    });
  }

  buses.forEach((bus) => {
    const poly = L.polyline(bus.path, {
      color: bus.color,
      weight: bus.id === selectedId ? 5 : 3,
      opacity: bus.id === selectedId ? 0.92 : 0.35,
      dashArray: bus.id === selectedId ? null : "6 6",
    }).addTo(map);
    routeLayers[bus.id] = poly;
    bus.path.forEach((pt) => allBounds.push(pt));

    const startPt = interpolateAlongPath(bus.path, bus.progress);
    const marker = L.marker(startPt, { icon: makeBusIcon(bus, bus.id === selectedId), zIndexOffset: bus.id === selectedId ? 1000 : 100 })
      .addTo(map)
      .on("click", () => selectBus(bus.id, true));
    busMarkers[bus.id] = marker;
  });

  if (allBounds.length) {
    map.fitBounds(allBounds, { padding: [36, 36] });
  }

  renderStopsForSelected();

  function selectBus(busId, panTo = false) {
    selectedId = busId;
    buses.forEach((b) => {
      const isSel = b.id === busId;
      routeLayers[b.id].setStyle({
        weight: isSel ? 5 : 3,
        opacity: isSel ? 0.95 : 0.3,
        dashArray: isSel ? null : "6 6",
      });
      if (isSel) routeLayers[b.id].bringToFront();
      busMarkers[b.id].setIcon(makeBusIcon(b, isSel));
      busMarkers[b.id].setZIndexOffset(isSel ? 1000 : 100);
    });
    renderStopsForSelected();
    listEl.querySelectorAll(".demo-bus-item").forEach((el) => {
      el.classList.toggle("active", el.dataset.busId === busId);
    });
    const bus = buses.find((b) => b.id === busId);
    if (bus) {
      updateInfoCard(bus);
      if (panTo) {
        const pos = interpolateAlongPath(bus.path, bus.progress);
        map.flyTo(pos, Math.max(map.getZoom(), 12), { duration: 0.7 });
      }
    }
  }

  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".demo-bus-item");
    if (!btn) return;
    selectBus(btn.dataset.busId, true);
  });

  playBtn?.addEventListener("click", () => {
    playing = !playing;
    playBtn.innerHTML = playing ? `${icon("pause", 14)} <span>Pause</span>` : `${icon("play", 14)} <span>Play</span>`;
  });

  fitBtn?.addEventListener("click", () => {
    if (allBounds.length) map.fitBounds(allBounds, { padding: [36, 36] });
  });

  // Smooth simulated movement updates
  timerId = setInterval(() => {
    if (!playing) return;
    buses.forEach((b) => {
      b.progress += 0.0085;
      if (b.progress >= 0.99) b.progress = 0.02;
      const pos = interpolateAlongPath(b.path, b.progress);
      busMarkers[b.id].setLatLng(pos);

      const speedVar = Math.round(Math.sin(Date.now() / 1600 + b.progress * 14) * 3);
      b.speedKmh = Math.max(12, b.baseSpeedKmh + speedVar);
      const stopIdx = Math.min(b.stops.length - 1, Math.floor(b.progress * (b.stops.length - 1)) + 1);
      b.nextStop = b.stops[stopIdx]?.name || "College Main Gate";
      b.etaMinutes = Math.max(2, Math.round((1 - b.progress) * 26));
      b.lastUpdated = formatTimeNow();

      const spEl = listEl.querySelector(`[data-speed-for="${b.id}"]`);
      if (spEl) spEl.textContent = `${b.speedKmh} km/h`;
      const etaEl = listEl.querySelector(`[data-eta-for="${b.id}"]`);
      if (etaEl) etaEl.textContent = `ETA ${b.etaMinutes} min`;
    });
    updateInfoCard(buses.find((b) => b.id === selectedId));
  }, 1000);

  // Ensure proper tile sizing after SPA transition
  setTimeout(() => map.invalidateSize(), 250);

  return () => {
    if (timerId) clearInterval(timerId);
    map.remove();
  };
}
