/* ==========================================================================
   User Portal Script (assets/js/pages/user-portal.js)
   Handles dashboard rendering (sample data) and client-side validation +
   image previews for report-lost.html and report-found.html.
   NOTE: Static frontend prototypes only — no file uploads or database writes.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (page === "user-dashboard") {
    renderUserDashboard();
  } else if (page === "report-lost") {
    initReportForm({
      formId: "report-lost-form",
      reportLabel: "Lost Item Report",
      dateLabel: "Date lost",
      locationLabel: "Last seen location",
      photoRequired: false
    });
  } else if (page === "report-found") {
    initReportForm({
      formId: "report-found-form",
      reportLabel: "Found Item Report",
      dateLabel: "Date found",
      locationLabel: "Found location",
      photoRequired: true
    });
  } else if (page === "my-reports") {
    initMyReportsPage();
  } else if (page === "my-claims") {
    initMyClaimsPage();
  }
});

/**
 * Populates the normal user dashboard from window.AMUSampleData.
 */
function renderUserDashboard() {
  const data = window.AMUSampleData;
  if (!data) return;

  const { currentUser, userStats, userRecentReports, userNotifications } = data;

  setText("welcome-user-name", currentUser.name);
  setText("topbar-user-name", currentUser.name);
  setText("topbar-user-initials", currentUser.initials);
  setText("profile-initials", currentUser.initials);
  setText("profile-name", currentUser.name);
  setText("profile-role", `${currentUser.accountType} · ${currentUser.department}`);
  setText("profile-campus-id", currentUser.campusId);
  setText("profile-campus", currentUser.campus);
  setText("profile-email", currentUser.email);

  setText("stat-lost-reports", userStats.lostReports);
  setText("stat-found-reports", userStats.foundReports);
  setText("stat-active-claims", userStats.activeClaims);
  setText("stat-returned-items", userStats.returnedItems);

  renderRecentReportsTable(userRecentReports);
  renderNotificationsList(userNotifications);
}

/**
 * Helper to safely update element text content.
 * @param {string} id
 * @param {string|number} value
 */
function setText(id, value) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = String(value);
  }
}

/**
 * Renders the recent reports table rows using safe DOM node construction.
 * @param {Array<Object>} reports
 */
function renderRecentReportsTable(reports) {
  const tbody = document.getElementById("recent-reports-body");
  if (!tbody) return;

  tbody.innerHTML = "";

  reports.forEach((report) => {
    const tr = document.createElement("tr");

    const itemTd = document.createElement("td");
    const nameSpan = document.createElement("span");
    nameSpan.className = "table-item-name";
    nameSpan.textContent = report.itemName;

    const metaSpan = document.createElement("span");
    metaSpan.className = "table-item-meta";
    metaSpan.textContent = `${report.id} · ${report.location}`;

    itemTd.append(nameSpan, metaSpan);

    const typeTd = document.createElement("td");
    const typeBadge = document.createElement("span");
    const isLost = report.reportType.toLowerCase() === "lost";
    typeBadge.className = `badge ${isLost ? "badge--lost" : "badge--found"}`;
    typeBadge.textContent = report.reportType;
    typeTd.appendChild(typeBadge);

    const dateTd = document.createElement("td");
    dateTd.textContent = report.date;

    const statusTd = document.createElement("td");
    const statusBadge = document.createElement("span");
    statusBadge.className = `badge ${getStatusBadgeClass(report.status)}`;
    statusBadge.textContent = report.status;
    statusTd.appendChild(statusBadge);

    tr.append(itemTd, typeTd, dateTd, statusTd);
    tbody.appendChild(tr);
  });
}

/**
 * Maps a sample report or claim status to a reusable badge modifier class.
 * @param {string} status
 * @returns {string}
 */
function getStatusBadgeClass(status) {
  switch (String(status).toUpperCase()) {
    case "PENDING":
      return "badge--pending";
    case "APPROVED":
      return "badge--approved";
    case "REJECTED":
      return "badge--rejected";
    case "RETURNED":
      return "badge--returned";
    case "CLOSED":
      return "badge--closed";
    default:
      return "badge--neutral";
  }
}

/**
 * Renders the recent notifications list and updates unread count badge.
 * @param {Array<Object>} notifications
 */
function renderNotificationsList(notifications) {
  const listEl = document.getElementById("recent-notifications-list");
  const countEl = document.getElementById("sidebar-notif-count");
  if (!listEl) return;

  listEl.innerHTML = "";
  const unreadCount = notifications.filter((item) => item.unread).length;

  if (countEl) {
    countEl.textContent = String(unreadCount);
    countEl.hidden = unreadCount === 0;
  }

  notifications.forEach((item) => {
    const li = document.createElement("li");
    li.className = `notification-item${item.unread ? " notification-item--unread" : ""}`;

    const dot = document.createElement("span");
    dot.className = "notification-dot";
    dot.setAttribute("aria-hidden", "true");

    const body = document.createElement("div");

    const title = document.createElement("p");
    title.className = "notification-title";
    title.textContent = item.title;

    const desc = document.createElement("p");
    desc.className = "notification-desc";
    desc.textContent = item.description;

    const time = document.createElement("span");
    time.className = "notification-time";
    time.textContent = item.time;

    body.append(title, desc, time);
    li.append(dot, body);
    listEl.appendChild(li);
  });
}

/* ==========================================================================
   Shared Report Lost & Report Found Form Logic
   ========================================================================== */

/**
 * Sets or clears an inline error state for a reporting form input.
 * @param {HTMLElement|null} controlEl
 * @param {HTMLElement|null} errorEl
 * @param {string} message
 */
function setReportFieldError(controlEl, errorEl, message) {
  if (controlEl) {
    controlEl.classList.toggle("is-invalid", Boolean(message));
    if (message) {
      controlEl.setAttribute("aria-invalid", "true");
    } else {
      controlEl.removeAttribute("aria-invalid");
    }
  }
  if (errorEl) {
    errorEl.textContent = message;
  }
}

/**
 * Displays a status banner above the reporting form.
 * @param {HTMLElement|null} containerEl
 * @param {"error"|"valid"|"info"} type
 * @param {string} message
 */
function showReportFeedback(containerEl, type, message) {
  if (!containerEl) return;

  if (!message) {
    containerEl.textContent = "";
    containerEl.hidden = true;
    return;
  }

  containerEl.hidden = false;
  containerEl.className = `notice-banner notice-banner--${type}`;
  containerEl.setAttribute("role", type === "error" ? "alert" : "status");
  containerEl.textContent = message;
}

/**
 * Formats byte sizes into readable KB or MB strings.
 * @param {number} bytes
 * @returns {string}
 */
function formatFileSize(bytes) {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/**
 * Initializes validation and client-side image preview for lost/found forms.
 * @param {{
 *   formId: string,
 *   reportLabel: string,
 *   dateLabel: string,
 *   locationLabel: string,
 *   photoRequired: boolean
 * }} config
 */
function initReportForm(config) {
  const form = document.getElementById(config.formId);
  if (!form || !window.AMUValidators) return;

  const V = window.AMUValidators;

  const nameInput = document.getElementById("item-name");
  const categorySelect = document.getElementById("item-category");
  const colorInput = document.getElementById("item-color");
  const descriptionInput = document.getElementById("item-description");
  const locationInput = document.getElementById("item-location");
  const dateInput = document.getElementById("item-date");
  const photoInput = document.getElementById("item-photo");
  const uploadArea = document.getElementById("file-upload-area");
  const previewBox = document.getElementById("image-preview-box");
  const previewImg = document.getElementById("image-preview-img");
  const previewName = document.getElementById("image-preview-name");
  const previewSize = document.getElementById("image-preview-size");
  const removePhotoBtn = document.getElementById("remove-photo-btn");
  const feedbackEl = document.getElementById("report-feedback");

  const nameError = document.getElementById("item-name-error");
  const categoryError = document.getElementById("item-category-error");
  const colorError = document.getElementById("item-color-error");
  const descriptionError = document.getElementById("item-description-error");
  const locationError = document.getElementById("item-location-error");
  const dateError = document.getElementById("item-date-error");
  const photoError = document.getElementById("item-photo-error");

  // Prevent selecting future dates in browser date picker
  if (dateInput) {
    const now = new Date();
    const maxDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    dateInput.setAttribute("max", maxDate);
  }

  const clearPreview = () => {
    if (previewImg) previewImg.removeAttribute("src");
    if (previewName) previewName.textContent = "";
    if (previewSize) previewSize.textContent = "";
    if (previewBox) previewBox.hidden = true;
  };

  const renderPreview = (file) => {
    if (!file || !previewBox || !previewImg) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      previewImg.src = String(e.target?.result || "");
      if (previewName) previewName.textContent = file.name;
      if (previewSize) previewSize.textContent = `${formatFileSize(file.size)} · Local browser preview only`;
      previewBox.hidden = false;
    };
    reader.readAsDataURL(file);
  };

  const validators = {
    name: () => {
      const res = V.validateRequired(nameInput.value, "Item name");
      setReportFieldError(nameInput, nameError, res.message);
      return res.valid;
    },
    category: () => {
      const res = V.validateRequired(categorySelect.value, "Item category");
      setReportFieldError(categorySelect, categoryError, res.message);
      return res.valid;
    },
    color: () => {
      const res = V.validateRequired(colorInput.value, "Color");
      setReportFieldError(colorInput, colorError, res.message);
      return res.valid;
    },
    description: () => {
      const res = V.validateRequired(descriptionInput.value, "Description");
      setReportFieldError(descriptionInput, descriptionError, res.message);
      return res.valid;
    },
    location: () => {
      const res = V.validateRequired(locationInput.value, config.locationLabel);
      setReportFieldError(locationInput, locationError, res.message);
      return res.valid;
    },
    date: () => {
      const res = V.validatePastOrTodayDate(dateInput.value, config.dateLabel);
      setReportFieldError(dateInput, dateError, res.message);
      return res.valid;
    },
    photo: () => {
      const file = photoInput.files?.[0] || null;
      const res = V.validateImageFile(file, {
        required: config.photoRequired,
        maxBytes: 2 * 1024 * 1024,
        allowedTypes: ["image/jpeg", "image/png", "image/webp"]
      });

      setReportFieldError(uploadArea, photoError, res.message);
      if (photoInput) {
        if (res.message) {
          photoInput.setAttribute("aria-invalid", "true");
        } else {
          photoInput.removeAttribute("aria-invalid");
        }
      }

      if (!res.valid || !file) {
        clearPreview();
      } else {
        renderPreview(file);
      }

      return res.valid;
    }
  };

  nameInput.addEventListener("blur", validators.name);
  categorySelect.addEventListener("change", validators.category);
  colorInput.addEventListener("blur", validators.color);
  descriptionInput.addEventListener("blur", validators.description);
  locationInput.addEventListener("blur", validators.location);
  dateInput.addEventListener("change", validators.date);
  photoInput.addEventListener("change", validators.photo);

  [
    [nameInput, validators.name],
    [colorInput, validators.color],
    [descriptionInput, validators.description],
    [locationInput, validators.location]
  ].forEach(([el, fn]) => {
    el.addEventListener("input", () => {
      if (el.classList.contains("is-invalid")) fn();
    });
  });

  if (removePhotoBtn) {
    removePhotoBtn.addEventListener("click", () => {
      photoInput.value = "";
      clearPreview();
      if (config.photoRequired) {
        validators.photo();
      } else {
        setReportFieldError(uploadArea, photoError, "");
      }
      photoInput.focus();
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const checks = [
      { valid: validators.name(), focusEl: nameInput },
      { valid: validators.category(), focusEl: categorySelect },
      { valid: validators.color(), focusEl: colorInput },
      { valid: validators.description(), focusEl: descriptionInput },
      { valid: validators.location(), focusEl: locationInput },
      { valid: validators.date(), focusEl: dateInput },
      { valid: validators.photo(), focusEl: photoInput }
    ];

    const firstInvalid = checks.find((item) => !item.valid);
    if (firstInvalid) {
      showReportFeedback(
        feedbackEl,
        "error",
        "Please complete all required fields and fix any image or date errors before continuing."
      );
      if (firstInvalid.focusEl) firstInvalid.focusEl.focus();
      feedbackEl?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    showReportFeedback(
      feedbackEl,
      "valid",
      `${config.reportLabel} validated (Frontend Prototype Only): All inputs and any selected image passed client-side checks. No files were uploaded and no record was saved to a database. Server submission will be connected in Phase 2.`
    );
    feedbackEl?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

/* ==========================================================================
   My Reports Page (my-reports.html)
   ========================================================================== */

function initMyReportsPage() {
  const tbody = document.getElementById("my-reports-body");
  const tableWrapper = document.getElementById("my-reports-table-wrap");
  const emptyState = document.getElementById("my-reports-empty");
  const filterTabs = document.querySelectorAll("[data-report-filter]");
  const emptyToggleBtn = document.getElementById("toggle-empty-reports");
  const resetEmptyBtn = document.getElementById("reset-empty-reports");
  const reports = window.AMUSampleData?.userRecentReports;

  if (!tbody || !Array.isArray(reports)) return;

  let activeFilter = "ALL";
  let forceEmpty = false;

  const render = () => {
    const filtered = forceEmpty
      ? []
      : reports.filter((r) => activeFilter === "ALL" || r.reportType.toUpperCase() === activeFilter);

    tbody.innerHTML = "";

    if (filtered.length === 0) {
      if (tableWrapper) tableWrapper.hidden = true;
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (tableWrapper) tableWrapper.hidden = false;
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

      // Submission Date
      const dateTd = document.createElement("td");
      dateTd.textContent = report.date;

      // Current Status
      const statusTd = document.createElement("td");
      const statusBadge = document.createElement("span");
      statusBadge.className = `badge ${getStatusBadgeClass(report.status)}`;
      statusBadge.textContent = report.status;
      statusTd.appendChild(statusBadge);

      // Actions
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
            { label: "Submission Date", value: report.date },
            { label: "Current Status", value: report.status },
            { label: "Campus Location", value: report.location, fullWidth: true }
          ],
          notice: "Phase 1 Sample Preview: This record is read from local sample data only.",
          triggerEl: viewBtn
        });
      });
      actionGroup.appendChild(viewBtn);

      // Show Edit / Cancel only when report is still open (PENDING or APPROVED)
      const isEditable = ["PENDING", "APPROVED"].includes(report.status.toUpperCase());
      if (isEditable) {
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn--secondary btn--xs";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => {
          window.AMUModal?.open({
            title: `Edit Report — ${report.id} (Prototype)`,
            intro: `In Phase 2 (PHP & MySQL), this action will open an edit form for "${report.itemName}".`,
            rows: [
              { label: "Report ID", value: report.id },
              { label: "Current Status", value: report.status }
            ],
            notice: "Prototype Notice: Editing and database updates are not implemented in Phase 1.",
            triggerEl: editBtn
          });
        });

        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "btn btn--danger-ghost btn--xs";
        cancelBtn.textContent = "Cancel";
        cancelBtn.addEventListener("click", () => {
          window.AMUModal?.open({
            title: `Cancel Report — ${report.id} (Prototype)`,
            intro: `Confirming cancellation will close "${report.itemName}" once database persistence is added in Phase 2.`,
            rows: [
              { label: "Report ID", value: report.id },
              { label: "Current Status", value: report.status }
            ],
            notice: "Prototype Notice: No sample record was modified or deleted.",
            triggerEl: cancelBtn
          });
        });

        actionGroup.append(editBtn, cancelBtn);
      }

      actionsTd.appendChild(actionGroup);
      tr.append(itemTd, typeTd, dateTd, statusTd, actionsTd);
      tbody.appendChild(tr);
    });
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      forceEmpty = false;
      if (emptyToggleBtn) emptyToggleBtn.textContent = "Preview Empty State";
      activeFilter = tab.dataset.reportFilter || "ALL";
      filterTabs.forEach((btn) => btn.classList.toggle("is-active", btn === tab));
      render();
    });
  });

  emptyToggleBtn?.addEventListener("click", () => {
    forceEmpty = !forceEmpty;
    emptyToggleBtn.textContent = forceEmpty ? "Show Sample Reports" : "Preview Empty State";
    render();
  });

  resetEmptyBtn?.addEventListener("click", () => {
    forceEmpty = false;
    activeFilter = "ALL";
    if (emptyToggleBtn) emptyToggleBtn.textContent = "Preview Empty State";
    filterTabs.forEach((btn) =>
      btn.classList.toggle("is-active", btn.dataset.reportFilter === "ALL")
    );
    render();
  });

  render();
}

/* ==========================================================================
   My Claims Page (my-claims.html)
   ========================================================================== */

function initMyClaimsPage() {
  const tbody = document.getElementById("my-claims-body");
  const tableWrapper = document.getElementById("my-claims-table-wrap");
  const emptyState = document.getElementById("my-claims-empty");
  const filterTabs = document.querySelectorAll("[data-claim-filter]");
  const emptyToggleBtn = document.getElementById("toggle-empty-claims");
  const resetEmptyBtn = document.getElementById("reset-empty-claims");
  const claims = window.AMUSampleData?.userClaims;

  if (!tbody || !Array.isArray(claims)) return;

  let activeStatus = "ALL";
  let forceEmpty = false;

  const render = () => {
    const filtered = forceEmpty
      ? []
      : claims.filter((c) => activeStatus === "ALL" || c.claimStatus.toUpperCase() === activeStatus);

    tbody.innerHTML = "";

    if (filtered.length === 0) {
      if (tableWrapper) tableWrapper.hidden = true;
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (tableWrapper) tableWrapper.hidden = false;
    if (emptyState) emptyState.hidden = true;

    filtered.forEach((claim) => {
      const tr = document.createElement("tr");

      // Item Name & Location
      const itemTd = document.createElement("td");
      const nameSpan = document.createElement("span");
      nameSpan.className = "table-item-name";
      nameSpan.textContent = claim.itemName;
      const metaSpan = document.createElement("span");
      metaSpan.className = "table-item-meta";
      metaSpan.textContent = `${claim.id} (Item ${claim.itemId}) · ${claim.location}`;
      itemTd.append(nameSpan, metaSpan);

      // Claim Submission Date
      const dateTd = document.createElement("td");
      dateTd.textContent = claim.claimDate;

      // Claim Status
      const statusTd = document.createElement("td");
      const statusBadge = document.createElement("span");
      statusBadge.className = `badge ${getStatusBadgeClass(claim.claimStatus)}`;
      statusBadge.textContent = claim.claimStatus;
      statusTd.appendChild(statusBadge);

      // Admin Review Status
      const reviewTd = document.createElement("td");
      reviewTd.textContent = claim.adminReviewStatus;

      // View Claim Details Action
      const actionsTd = document.createElement("td");
      const viewBtn = document.createElement("button");
      viewBtn.type = "button";
      viewBtn.className = "btn btn--ghost btn--xs";
      viewBtn.textContent = "View Claim Details";
      viewBtn.addEventListener("click", () => {
        window.AMUModal?.open({
          title: `Claim Details — ${claim.id}`,
          intro: `Submitted ownership claim for "${claim.itemName}".`,
          rows: [
            { label: "Claim ID", value: claim.id },
            { label: "Item Reference", value: claim.itemId },
            { label: "Claim Submission Date", value: claim.claimDate },
            { label: "Claim Status", value: claim.claimStatus },
            { label: "Admin Review Status", value: claim.adminReviewStatus, fullWidth: true },
            { label: "Submitted Proof Summary", value: claim.proofSummary, fullWidth: true },
            { label: "Admin Review Notes", value: claim.adminNotes, fullWidth: true }
          ],
          notice: "Phase 1 Sample Preview: Claims are illustrative sample data only; no database updates occur.",
          triggerEl: viewBtn
        });
      });

      actionsTd.appendChild(viewBtn);
      tr.append(itemTd, dateTd, statusTd, reviewTd, actionsTd);
      tbody.appendChild(tr);
    });
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      forceEmpty = false;
      if (emptyToggleBtn) emptyToggleBtn.textContent = "Preview Empty State";
      activeStatus = tab.dataset.claimFilter || "ALL";
      filterTabs.forEach((btn) => btn.classList.toggle("is-active", btn === tab));
      render();
    });
  });

  emptyToggleBtn?.addEventListener("click", () => {
    forceEmpty = !forceEmpty;
    emptyToggleBtn.textContent = forceEmpty ? "Show Sample Claims" : "Preview Empty State";
    render();
  });

  resetEmptyBtn?.addEventListener("click", () => {
    forceEmpty = false;
    activeStatus = "ALL";
    if (emptyToggleBtn) emptyToggleBtn.textContent = "Preview Empty State";
    filterTabs.forEach((btn) =>
      btn.classList.toggle("is-active", btn.dataset.claimFilter === "ALL")
    );
    render();
  });

  render();
}
