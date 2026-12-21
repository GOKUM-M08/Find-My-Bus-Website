/**
 * Private Administrator Inquiry Dashboard (/admin).
 * Protected via FastAPI bearer authentication.
 * Never exposes Supabase service-role credentials or public customer records.
 */

import { icon } from "../icons.js";

const TOKEN_KEY = "fmb_admin_token";
const STATUS_OPTIONS = [
  "New",
  "Under Review",
  "Contacted",
  "Demo Scheduled",
  "Quotation Sent",
  "Completed",
  "Closed",
];

function escapeHtml(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function statusClass(status) {
  return "st-" + String(status || "New").toLowerCase().replace(/\s+/g, "-");
}

function formatDate(iso) {
  if (!iso) return "-";
  try {
    return new Date(iso).toLocaleString([], {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function renderAdminPage() {
  return `
    <section class="page-hero compact-hero">
      <div class="container">
        <span class="section-eyebrow cyan">${icon("lock", 13)} Private Administrator Area</span>
        <h1>Customer Inquiry Dashboard</h1>
        <p>Authorized access only. Review, filter, and manage demonstration and quotation enquiries.</p>
      </div>
    </section>

    <section class="section bg-subtle pt-10">
      <div class="container">
        <!-- Login View -->
        <div id="admin-login-view" class="admin-login-card hidden">
          <div class="alc-icon">${icon("lock", 26)}</div>
          <h2>Administrator Sign In</h2>
          <p>Sign in with your authorized administrator credentials.</p>
          <form id="admin-login-form" novalidate>
            <div class="form-group">
              <label for="adm-user">Administrator Email / Username</label>
              <input id="adm-user" type="text" required autocomplete="username" placeholder="admin@findmybus.in" />
            </div>
            <div class="form-group">
              <label for="adm-pass">Password</label>
              <input id="adm-pass" type="password" required autocomplete="current-password" placeholder="Enter password" />
            </div>
            <div id="admin-login-error" class="form-error hidden" role="alert"></div>
            <button type="submit" class="btn btn-primary btn-block btn-lg" id="admin-login-btn">
              Sign In to Dashboard
            </button>
          </form>
        </div>

        <!-- Authenticated Dashboard View -->
        <div id="admin-dashboard-view" class="hidden">
          <div class="admin-toolbar-top">
            <div class="adm-user-meta">
              <strong id="adm-signed-in-as">Authenticated Administrator</strong>
              <span id="adm-storage-pill" class="storage-pill">Checking storage...</span>
            </div>
            <div class="adm-top-actions">
              <button type="button" id="adm-refresh-btn" class="btn btn-outline-dark btn-sm">${icon("refresh", 15)} Refresh</button>
              <button type="button" id="adm-export-btn" class="btn btn-outline-dark btn-sm">${icon("download", 15)} Export CSV</button>
              <button type="button" id="adm-logout-btn" class="btn btn-danger-outline btn-sm">${icon("logOut", 15)} Sign Out</button>
            </div>
          </div>

          <!-- KPI Cards -->
          <div class="inq-kpi-grid">
            <div class="inq-kpi-card">
              <span>Total Enquiries</span>
              <strong id="kpi-total">0</strong>
            </div>
            <div class="inq-kpi-card">
              <span>Demo Requests</span>
              <strong id="kpi-demo" class="blue">0</strong>
            </div>
            <div class="inq-kpi-card">
              <span>Quote Requests</span>
              <strong id="kpi-quote" class="cyan">0</strong>
            </div>
            <div class="inq-kpi-card">
              <span>New Enquiries</span>
              <strong id="kpi-new" class="amber">0</strong>
            </div>
          </div>

          <!-- Search & Filter Controls -->
          <div class="inq-filter-bar">
            <div class="inq-search-wrap">
              ${icon("search", 16)}
              <input type="search" id="adm-search" placeholder="Search name, organization, email, city, or reference ID..." />
            </div>
            <select id="adm-filter-type" aria-label="Filter by inquiry type">
              <option value="">All Types</option>
              <option value="demo">Demo Requests</option>
              <option value="quote">Quote Requests</option>
              <option value="contact">Contact Messages</option>
            </select>
            <select id="adm-filter-status" aria-label="Filter by inquiry status">
              <option value="">All Statuses</option>
              ${STATUS_OPTIONS.map((s) => `<option value="${s}">${s}</option>`).join("")}
            </select>
          </div>

          <!-- Inquiries Table -->
          <div class="inq-table-card">
            <div class="table-scroll">
              <table class="inq-table">
                <thead>
                  <tr>
                    <th>Reference</th>
                    <th>Customer &amp; Organization</th>
                    <th>Contact</th>
                    <th>Type</th>
                    <th>Buses</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody id="adm-table-body">
                  <tr><td colspan="8" class="table-empty">Loading enquiries...</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Detail Modal -->
    <div id="inq-detail-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="modal-ref-title">
      <div class="modal-card">
        <div class="modal-head">
          <div>
            <span class="modal-label">Enquiry Details</span>
            <h3 id="modal-ref-title">FMB-REF</h3>
          </div>
          <button type="button" id="modal-close-btn" class="modal-close" aria-label="Close modal">${icon("x", 20)}</button>
        </div>
        <div id="modal-body-content" class="modal-body"></div>
      </div>
    </div>
  `;
}

export function initAdminPage() {
  const loginView = document.getElementById("admin-login-view");
  const dashView = document.getElementById("admin-dashboard-view");
  const loginForm = document.getElementById("admin-login-form");
  const loginErr = document.getElementById("admin-login-error");
  const tableBody = document.getElementById("adm-table-body");
  const searchInput = document.getElementById("adm-search");
  const typeSelect = document.getElementById("adm-filter-type");
  const statusSelect = document.getElementById("adm-filter-status");
  const modal = document.getElementById("inq-detail-modal");
  const modalTitle = document.getElementById("modal-ref-title");
  const modalBody = document.getElementById("modal-body-content");
  const modalClose = document.getElementById("modal-close-btn");

  let currentRows = [];

  function getToken() {
    return sessionStorage.getItem(TOKEN_KEY) || "";
  }

  function authHeaders() {
    return {
      Authorization: `Bearer ${getToken()}`,
      "Content-Type": "application/json",
    };
  }

  function showLogin() {
    loginView.classList.remove("hidden");
    dashView.classList.add("hidden");
  }

  function showDash(username) {
    loginView.classList.add("hidden");
    dashView.classList.remove("hidden");
    const el = document.getElementById("adm-signed-in-as");
    if (el && username) el.textContent = `Signed in as ${username}`;
  }

  async function loadStatsAndTable() {
    const token = getToken();
    if (!token) {
      showLogin();
      return;
    }

    const params = new URLSearchParams();
    if (searchInput.value.trim()) params.set("search", searchInput.value.trim());
    if (typeSelect.value) params.set("inquiry_type", typeSelect.value);
    if (statusSelect.value) params.set("status", statusSelect.value);

    try {
      const [statsRes, listRes] = await Promise.all([
        fetch("/api/admin/stats", { headers: authHeaders() }),
        fetch(`/api/admin/inquiries?${params.toString()}`, { headers: authHeaders() }),
      ]);

      if (statsRes.status === 401 || listRes.status === 401) {
        sessionStorage.removeItem(TOKEN_KEY);
        showLogin();
        return;
      }

      const stats = await statsRes.json();
      const rows = await listRes.json();
      currentRows = Array.isArray(rows) ? rows : [];

      document.getElementById("kpi-total").textContent = stats.total_enquiries ?? 0;
      document.getElementById("kpi-demo").textContent = stats.demo_requests ?? 0;
      document.getElementById("kpi-quote").textContent = stats.quote_requests ?? 0;
      document.getElementById("kpi-new").textContent = stats.new_enquiries ?? 0;
      const stPill = document.getElementById("adm-storage-pill");
      if (stPill) {
        stPill.textContent =
          stats.storage_backend === "supabase"
            ? "Storage: Cloud Database"
            : "Storage: Local Database";
      }

      renderRows();
    } catch {
      tableBody.innerHTML = `<tr><td colspan="8" class="table-empty">Unable to load enquiries from backend API.</td></tr>`;
    }
  }

  function renderRows() {
    if (!currentRows.length) {
      tableBody.innerHTML = `<tr><td colspan="8" class="table-empty">No enquiries match your current filters.</td></tr>`;
      return;
    }
    tableBody.innerHTML = currentRows.map((r) => `
      <tr>
        <td><code class="ref-code">${escapeHtml(r.reference_id)}</code></td>
        <td>
          <strong>${escapeHtml(r.name)}</strong>
          <div class="cell-sub">${escapeHtml(r.organization || "—")}</div>
          ${r.city ? `<div class="cell-sub">${escapeHtml([r.city, r.state].filter(Boolean).join(", "))}</div>` : ""}
        </td>
        <td>
          <div>${escapeHtml(r.email)}</div>
          <div class="cell-sub">${escapeHtml(r.phone || "—")}</div>
        </td>
        <td><span class="type-badge type-${escapeHtml(r.inquiry_type)}">${escapeHtml(r.inquiry_type.toUpperCase())}</span></td>
        <td>${r.bus_count ?? "—"}</td>
        <td class="cell-date">${escapeHtml(formatDate(r.created_at))}</td>
        <td>
          <select class="status-select ${statusClass(r.status)}" data-id="${escapeHtml(r.id)}" aria-label="Status for ${escapeHtml(r.name)}">
            ${STATUS_OPTIONS.map((opt) => `<option value="${opt}" ${opt === r.status ? "selected" : ""}>${opt}</option>`).join("")}
          </select>
        </td>
        <td>
          <button type="button" class="btn-link-sm" data-view-id="${escapeHtml(r.id)}">View</button>
        </td>
      </tr>
    `).join("");
  }

  function openDetail(id) {
    const r = currentRows.find((row) => row.id === id);
    if (!r) return;
    modalTitle.textContent = r.reference_id;
    modalBody.innerHTML = `
      <div class="detail-grid">
        <div><span>Full Name</span><strong>${escapeHtml(r.name)}</strong></div>
        <div><span>Inquiry Type</span><strong>${escapeHtml(r.inquiry_type.toUpperCase())}</strong></div>
        <div><span>Organization</span><strong>${escapeHtml(r.organization || "—")}</strong></div>
        <div><span>Organization Type</span><strong>${escapeHtml(r.organization_type || "—")}</strong></div>
        <div><span>Email</span><strong>${escapeHtml(r.email)}</strong></div>
        <div><span>Phone</span><strong>${escapeHtml(r.phone || "—")}</strong></div>
        <div><span>Number of Buses</span><strong>${r.bus_count ?? "—"}</strong></div>
        <div><span>Location</span><strong>${escapeHtml([r.city, r.state].filter(Boolean).join(", ") || "—")}</strong></div>
        <div><span>Status</span><strong>${escapeHtml(r.status)}</strong></div>
        <div><span>Submitted</span><strong>${escapeHtml(formatDate(r.created_at))}</strong></div>
      </div>
      ${r.required_services ? `<div class="detail-block"><span>Required Services</span><p>${escapeHtml(r.required_services)}</p></div>` : ""}
      <div class="detail-block"><span>Additional Requirements / Message</span><p>${escapeHtml(r.message || "No additional notes provided.")}</p></div>
    `;
    modal.classList.remove("hidden");
  }

  tableBody.addEventListener("change", async (e) => {
    const sel = e.target.closest(".status-select");
    if (!sel) return;
    const id = sel.dataset.id;
    const newStatus = sel.value;
    try {
      const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      sel.className = `status-select ${statusClass(newStatus)}`;
      await loadStatsAndTable();
    } catch {
      alert("Could not update status. Please refresh and try again.");
    }
  });

  tableBody.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-view-id]");
    if (!btn) return;
    openDetail(btn.dataset.viewId);
  });

  modalClose?.addEventListener("click", () => modal.classList.add("hidden"));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  let searchTimer = null;
  searchInput?.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(loadStatsAndTable, 250);
  });
  typeSelect?.addEventListener("change", loadStatsAndTable);
  statusSelect?.addEventListener("change", loadStatsAndTable);
  document.getElementById("adm-refresh-btn")?.addEventListener("click", loadStatsAndTable);

  document.getElementById("adm-export-btn")?.addEventListener("click", () => {
    if (!currentRows.length) return;
    const headers = ["Reference ID", "Type", "Status", "Name", "Organization", "Org Type", "Email", "Phone", "Buses", "City", "State", "Required Services", "Message", "Created At"];
    const escCsv = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
    const csv = [
      headers.map(escCsv).join(","),
      ...currentRows.map((r) => [
        r.reference_id, r.inquiry_type, r.status, r.name, r.organization, r.organization_type,
        r.email, r.phone, r.bus_count, r.city, r.state, r.required_services, r.message, r.created_at,
      ].map(escCsv).join(",")),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `find-my-bus-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("adm-logout-btn")?.addEventListener("click", () => {
    sessionStorage.removeItem(TOKEN_KEY);
    showLogin();
  });

  loginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginErr.classList.add("hidden");
    const username = document.getElementById("adm-user").value.trim();
    const password = document.getElementById("adm-pass").value;
    const btn = document.getElementById("admin-login-btn");
    btn.disabled = true;
    btn.textContent = "Signing in...";
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Invalid credentials.");
      sessionStorage.setItem(TOKEN_KEY, data.access_token);
      showDash(data.username);
      await loadStatsAndTable();
    } catch (err) {
      loginErr.textContent = err.message || "Sign in failed.";
      loginErr.classList.remove("hidden");
    } finally {
      btn.disabled = false;
      btn.textContent = "Sign In to Dashboard";
    }
  });

  // Verify existing session token on mount
  const existing = getToken();
  if (!existing) {
    showLogin();
  } else {
    fetch("/api/admin/verify", { headers: authHeaders() })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((info) => {
        showDash(info.username);
        return loadStatsAndTable();
      })
      .catch(() => {
        sessionStorage.removeItem(TOKEN_KEY);
        showLogin();
      });
  }
}
