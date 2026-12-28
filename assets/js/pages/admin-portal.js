/* ==========================================================================
   Administrator Portal Script (assets/js/pages/admin-portal.js)
   Renders clearly identified sample data across admin/dashboard.html,
   manage-reports.html, manage-claims.html, and manage-users.html.
   NOTE: Frontend prototype only — no real admin authorization or database
   modifications take place.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (page === "admin-dashboard") {
    initAdminDashboard();
  } else if (page === "manage-reports") {
    initManageReportsPage();
  } else if (page === "manage-claims") {
    initManageClaimsPage();
  } else if (page === "manage-users") {
    initManageUsersPage();
  }
});

/**
 * Displays a clear prototype-only feedback banner when an admin control is clicked.
 * @param {string} message
 */
function showAdminPrototypeFeedback(message) {
  const banner = document.getElementById("admin-action-feedback");
  if (!banner) return;

  banner.hidden = false;
  banner.className = "notice-banner notice-banner--valid";
  banner.setAttribute("role", "status");
  banner.textContent = message;
  banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/**
 * Maps status strings to reusable CSS badge classes.
 * @param {string} status
 * @returns {string}
 */
function getAdminBadgeClass(status) {
  switch (String(status).toUpperCase()) {
    case "PENDING":
      return "badge--pending";
    case "APPROVED":
      return "badge--approved";
    case "REJECTED":
    case "SUSPENDED":
      return "badge--rejected";
    case "RETURNED":
      return "badge--returned";
    case "ACTIVE":
      return "badge--active";
    default:
      return "badge--neutral";
  }
}

/* ==========================================================================
   1. Admin Dashboard (admin/dashboard.html)
   ========================================================================== */

function initAdminDashboard() {
  const data = window.AMUSampleData;
  if (!data) return;

  const { adminStats, adminActivities } = data;

  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };

  setVal("admin-total-users", adminStats.totalUsers);
  setVal("admin-lost-reports", adminStats.totalLostReports);
  setVal("admin-found-reports", adminStats.totalFoundReports);
  setVal("admin-pending-reports", adminStats.pendingReports);
  setVal("admin-pending-claims", adminStats.pendingClaims);
  setVal("admin-returned-items", adminStats.returnedItems);

  const listEl = document.getElementById("admin-activity-list");
  if (!listEl || !Array.isArray(adminActivities)) return;

  listEl.innerHTML = "";
  adminActivities.forEach((act) => {
    const li = document.createElement("li");
    li.className = `notification-item${act.unread ? " notification-item--unread" : ""}`;

    const dot = document.createElement("span");
    dot.className = "notification-dot";
    dot.setAttribute("aria-hidden", "true");

    const body = document.createElement("div");

    const title = document.createElement("p");
    title.className = "notification-title";
    title.textContent = act.title;

    const desc = document.createElement("p");
    desc.className = "notification-desc";
    desc.textContent = act.description;

    const time = document.createElement("span");
    time.className = "notification-time";
    time.textContent = act.time;

    body.append(title, desc, time);
    li.append(dot, body);
    listEl.appendChild(li);
  });
}

/* ==========================================================================
   2. Manage Reports (admin/manage-reports.html)
   ========================================================================== */

function initManageReportsPage() {
  const tbody = document.getElementById("admin-reports-body");
  const reports = window.AMUSampleData?.adminReports;
  const typeTabs = document.querySelectorAll("[data-admin-report-type]");
  const statusSelect = document.getElementById("admin-report-status-filter");
  const emptyState = document.getElementById("admin-reports-empty");
  const tableWrap = document.getElementById("admin-reports-table-wrap");

  if (!tbody || !Array.isArray(reports)) return;

  let activeType = "ALL";
  let activeStatus = "ALL";

  const render = () => {
    const filtered = reports.filter((r) => {
      const matchType = activeType === "ALL" || r.reportType.toUpperCase() === activeType;
      const matchStatus = activeStatus === "ALL" || r.status.toUpperCase() === activeStatus;
      return matchType && matchStatus;
    });

    tbody.innerHTML = "";

    if (filtered.length === 0) {
      if (tableWrap) tableWrap.hidden = true;
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (tableWrap) tableWrap.hidden = false;
    if (emptyState) emptyState.hidden = true;

    filtered.forEach((report) => {
      const tr = document.createElement("tr");

      // Item Name & Location
      const itemTd = document.createElement("td");
      const nameSpan = document.createElement("span");
      nameSpan.className = "table-item-name";
      nameSpan.textContent = report.itemName;
      const metaSpan = document.createElement("span");
      metaSpan.className = "table-item-meta";
      metaSpan.textContent = `${report.id} · ${report.location}`;
      itemTd.append(nameSpan, metaSpan);

      // Report Type
      const typeTd = document.createElement("td");
      const typeBadge = document.createElement("span");
      typeBadge.className = `badge ${report.reportType.toLowerCase() === "lost" ? "badge--lost" : "badge--found"}`;
      typeBadge.textContent = report.reportType;
      typeTd.appendChild(typeBadge);

      // Reporter & Date
      const reporterTd = document.createElement("td");
      const repName = document.createElement("span");
      repName.className = "table-item-name";
      repName.textContent = report.reporterName;
      const repMeta = document.createElement("span");
      repMeta.className = "table-item-meta";
      repMeta.textContent = `${report.reporterRole} · ${report.date}`;
      reporterTd.append(repName, repMeta);

      // Status
      const statusTd = document.createElement("td");
      const statusBadge = document.createElement("span");
      statusBadge.className = `badge ${getAdminBadgeClass(report.status)}`;
      statusBadge.textContent = report.status;
      statusTd.appendChild(statusBadge);

      // Actions: View Details, Approve, Reject
      const actionsTd = document.createElement("td");
      const actionGroup = document.createElement("div");
      actionGroup.className = "table-actions";

      const viewBtn = document.createElement("button");
      viewBtn.type = "button";
      viewBtn.className = "btn btn--ghost btn--xs";
      viewBtn.textContent = "View Details";
      viewBtn.addEventListener("click", () => {
        window.AMUModal?.open({
          title: `Report Details — ${report.id}`,
          intro: report.publicSummary,
          rows: [
            { label: "Item Name", value: report.itemName },
            { label: "Category", value: report.category },
            { label: "Report Type", value: report.reportType },
            { label: "Status", value: report.status },
            { label: "Submitted By", value: `${report.reporterName} (${report.reporterRole})` },
            { label: "Date", value: report.date },
            { label: "Location", value: report.location, fullWidth: true },
            { label: "Private Verification Note (Admin View)", value: report.privateNote, fullWidth: true }
          ],
          notice: "Phase 1 Sample Preview: Admin-only private verification notes are displayed from sample data.",
          triggerEl: viewBtn
        });
      });

      const approveBtn = document.createElement("button");
      approveBtn.type = "button";
      approveBtn.className = "btn btn--secondary btn--xs";
      approveBtn.textContent = "Approve";
      approveBtn.addEventListener("click", () => {
        showAdminPrototypeFeedback(
          `Prototype UI Feedback: "Approve" clicked for report ${report.id} (${report.itemName}). No database update or authorization check was performed.`
        );
      });

      const rejectBtn = document.createElement("button");
      rejectBtn.type = "button";
      rejectBtn.className = "btn btn--danger-ghost btn--xs";
      rejectBtn.textContent = "Reject";
      rejectBtn.addEventListener("click", () => {
        showAdminPrototypeFeedback(
          `Prototype UI Feedback: "Reject" clicked for report ${report.id} (${report.itemName}). No database update or authorization check was performed.`
        );
      });

      actionGroup.append(viewBtn, approveBtn, rejectBtn);
      actionsTd.appendChild(actionGroup);

      tr.append(itemTd, typeTd, reporterTd, statusTd, actionsTd);
      tbody.appendChild(tr);
    });
  };

  typeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeType = tab.dataset.adminReportType || "ALL";
      typeTabs.forEach((btn) => btn.classList.toggle("is-active", btn === tab));
      render();
    });
  });

  statusSelect?.addEventListener("change", () => {
    activeStatus = statusSelect.value || "ALL";
    render();
  });

  render();
}

/* ==========================================================================
   3. Manage Claims (admin/manage-claims.html)
   ========================================================================== */

function initManageClaimsPage() {
  const tbody = document.getElementById("admin-claims-body");
  const claims = window.AMUSampleData?.adminClaims;
  const statusTabs = document.querySelectorAll("[data-admin-claim-status]");
  const emptyState = document.getElementById("admin-claims-empty");
  const tableWrap = document.getElementById("admin-claims-table-wrap");

  if (!tbody || !Array.isArray(claims)) return;

  let activeStatus = "ALL";

  const render = () => {
    const filtered = claims.filter(
      (c) => activeStatus === "ALL" || c.status.toUpperCase() === activeStatus
    );

    tbody.innerHTML = "";

    if (filtered.length === 0) {
      if (tableWrap) tableWrap.hidden = true;
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (tableWrap) tableWrap.hidden = false;
    if (emptyState) emptyState.hidden = true;

    filtered.forEach((claim) => {
      const tr = document.createElement("tr");

      // Claimant Info
      const claimantTd = document.createElement("td");
      const cName = document.createElement("span");
      cName.className = "table-item-name";
      cName.textContent = claim.claimantName;
      const cMeta = document.createElement("span");
      cMeta.className = "table-item-meta";
      cMeta.textContent = `${claim.claimantId} · ${claim.claimantEmail}`;
      claimantTd.append(cName, cMeta);

      // Related Found Item
      const itemTd = document.createElement("td");
      const itemName = document.createElement("span");
      itemName.className = "table-item-name";
      itemName.textContent = claim.relatedItemName;
      const itemMeta = document.createElement("span");
      itemMeta.className = "table-item-meta";
      itemMeta.textContent = `${claim.relatedItemId} · ${claim.relatedItemLocation}`;
      itemTd.append(itemName, itemMeta);

      // Evidence Summary
      const evidenceTd = document.createElement("td");
      const evidenceDiv = document.createElement("div");
      evidenceDiv.className = "table-evidence";
      evidenceDiv.textContent = claim.evidenceSummary;
      evidenceTd.appendChild(evidenceDiv);

      // Claim Status
      const statusTd = document.createElement("td");
      const statusBadge = document.createElement("span");
      statusBadge.className = `badge ${getAdminBadgeClass(claim.status)}`;
      statusBadge.textContent = claim.status;
      statusTd.appendChild(statusBadge);

      // Controls: View Details, Approve, Reject
      const actionsTd = document.createElement("td");
      const actionGroup = document.createElement("div");
      actionGroup.className = "table-actions";

      const viewBtn = document.createElement("button");
      viewBtn.type = "button";
      viewBtn.className = "btn btn--ghost btn--xs";
      viewBtn.textContent = "View Details";
      viewBtn.addEventListener("click", () => {
        window.AMUModal?.open({
          title: `Claim Review — ${claim.id}`,
          intro: `Ownership claim submitted by ${claim.claimantName} for "${claim.relatedItemName}".`,
          rows: [
            { label: "Claimant Name", value: claim.claimantName },
            { label: "University ID", value: claim.claimantId },
            { label: "Claimant Email", value: claim.claimantEmail, fullWidth: true },
            { label: "Related Found Item", value: `${claim.relatedItemId} — ${claim.relatedItemName}`, fullWidth: true },
            { label: "Claim Date", value: claim.claimDate },
            { label: "Current Status", value: claim.status },
            { label: "Evidence Summary", value: claim.evidenceSummary, fullWidth: true }
          ],
          notice: "Phase 1 Sample Preview: No live claim verification or database update occurs.",
          triggerEl: viewBtn
        });
      });

      const approveBtn = document.createElement("button");
      approveBtn.type = "button";
      approveBtn.className = "btn btn--secondary btn--xs";
      approveBtn.textContent = "Approve";
      approveBtn.addEventListener("click", () => {
        showAdminPrototypeFeedback(
          `Prototype UI Feedback: "Approve" clicked for claim ${claim.id} (${claim.relatedItemName}). No database update or ownership authorization was performed.`
        );
      });

      const rejectBtn = document.createElement("button");
      rejectBtn.type = "button";
      rejectBtn.className = "btn btn--danger-ghost btn--xs";
      rejectBtn.textContent = "Reject";
      rejectBtn.addEventListener("click", () => {
        showAdminPrototypeFeedback(
          `Prototype UI Feedback: "Reject" clicked for claim ${claim.id} (${claim.relatedItemName}). No database update or ownership authorization was performed.`
        );
      });

      actionGroup.append(viewBtn, approveBtn, rejectBtn);
      actionsTd.appendChild(actionGroup);

      tr.append(claimantTd, itemTd, evidenceTd, statusTd, actionsTd);
      tbody.appendChild(tr);
    });
  };

  statusTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeStatus = tab.dataset.adminClaimStatus || "ALL";
      statusTabs.forEach((btn) => btn.classList.toggle("is-active", btn === tab));
      render();
    });
  });

  render();
}

/* ==========================================================================
   4. Manage Users (admin/manage-users.html)
   ========================================================================== */

function initManageUsersPage() {
  const tbody = document.getElementById("admin-users-body");
  const users = window.AMUSampleData?.adminUsers;
  const roleTabs = document.querySelectorAll("[data-admin-user-role]");
  const searchInput = document.getElementById("admin-user-search");
  const emptyState = document.getElementById("admin-users-empty");
  const tableWrap = document.getElementById("admin-users-table-wrap");

  if (!tbody || !Array.isArray(users)) return;

  let activeRole = "ALL";

  const render = () => {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const filtered = users.filter((u) => {
      const matchRole = activeRole === "ALL" || u.role.toLowerCase() === activeRole.toLowerCase();
      const matchQuery =
        !query ||
        u.name.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query) ||
        u.campusId.toLowerCase().includes(query);
      return matchRole && matchQuery;
    });

    tbody.innerHTML = "";

    if (filtered.length === 0) {
      if (tableWrap) tableWrap.hidden = true;
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (tableWrap) tableWrap.hidden = false;
    if (emptyState) emptyState.hidden = true;

    filtered.forEach((user) => {
      const tr = document.createElement("tr");

      // Name & Campus ID
      const nameTd = document.createElement("td");
      const nameSpan = document.createElement("span");
      nameSpan.className = "table-item-name";
      nameSpan.textContent = user.name;
      const metaSpan = document.createElement("span");
      metaSpan.className = "table-item-meta";
      metaSpan.textContent = `${user.campusId} · ${user.campus}`;
      nameTd.append(nameSpan, metaSpan);

      // Email
      const emailTd = document.createElement("td");
      emailTd.textContent = user.email;

      // Role
      const roleTd = document.createElement("td");
      const roleBadge = document.createElement("span");
      roleBadge.className = `badge ${user.role === "Admin" ? "badge--green" : "badge--neutral"}`;
      roleBadge.textContent = user.role;
      roleTd.appendChild(roleBadge);

      // Account Status
      const statusTd = document.createElement("td");
      const statusBadge = document.createElement("span");
      statusBadge.className = `badge ${getAdminBadgeClass(user.status)}`;
      statusBadge.textContent = user.status;
      statusTd.appendChild(statusBadge);

      // Controls: View + Suspend / Activate
      const actionsTd = document.createElement("td");
      const actionGroup = document.createElement("div");
      actionGroup.className = "table-actions";

      const isActive = user.status === "ACTIVE";
      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = `btn ${isActive ? "btn--danger-ghost" : "btn--secondary"} btn--xs`;
      toggleBtn.textContent = isActive ? "Suspend" : "Activate";
      toggleBtn.addEventListener("click", () => {
        const actionWord = isActive ? "Suspend" : "Activate";
        showAdminPrototypeFeedback(
          `Prototype UI Feedback: "${actionWord}" clicked for ${user.name} (${user.email}). No account permissions or database records were modified.`
        );
      });

      actionGroup.appendChild(toggleBtn);
      actionsTd.appendChild(actionGroup);

      tr.append(nameTd, emailTd, roleTd, statusTd, actionsTd);
      tbody.appendChild(tr);
    });
  };

  roleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeRole = tab.dataset.adminUserRole || "ALL";
      roleTabs.forEach((btn) => btn.classList.toggle("is-active", btn === tab));
      render();
    });
  });

  searchInput?.addEventListener("input", render);

  render();
}
