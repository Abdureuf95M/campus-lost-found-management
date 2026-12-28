/* ==========================================================================
   Item Details Script (assets/js/pages/item-details.js)
   Loads a public-safe sample found item by ?id= and provides a prototype
   ownership claim validation panel without backend persistence.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initItemDetailsPage();
});

/**
 * Populates item-details.html from window.AMUSampleData.foundItems.
 */
function initItemDetailsPage() {
  const items = window.AMUSampleData?.foundItems;
  const detailsContainer = document.getElementById("item-details-container");
  const notFoundState = document.getElementById("item-not-found");
  if (!Array.isArray(items) || !detailsContainer) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");

  const item = requestedId
    ? items.find((entry) => entry.id === requestedId)
    : items[0];

  if (!item) {
    detailsContainer.hidden = true;
    if (notFoundState) notFoundState.hidden = false;
    return;
  }

  detailsContainer.hidden = false;
  if (notFoundState) notFoundState.hidden = true;

  document.title = `${item.name} — AMU Campus Lost & Found`;

  const img = document.getElementById("detail-image");
  if (img) {
    img.src = item.image;
    img.alt = item.imageAlt;
  }

  setTextById("detail-id", item.id);
  setTextById("detail-category", item.categoryLabel);
  setTextById("detail-title", item.name);
  setTextById("detail-description", item.publicDescription);
  setTextById("detail-location", item.location);
  setTextById("detail-date", item.dateFound);
  setTextById("detail-office", item.handoverOffice);

  initClaimPrototypePanel(item);
}

/**
 * Safely updates text content on an element by ID.
 * @param {string} id
 * @param {string} text
 */
function setTextById(id, text) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = text;
  }
}

/**
 * Wires the "Claim This Item" button and prototype claim validation form.
 * @param {Object} item
 */
function initClaimPrototypePanel(item) {
  const claimBtn = document.getElementById("claim-item-btn");
  const claimPanel = document.getElementById("claim-panel");
  const cancelClaimBtn = document.getElementById("cancel-claim-btn");
  const claimForm = document.getElementById("claim-prototype-form");

  if (!claimBtn || !claimPanel) return;

  const setPanelOpen = (open) => {
    claimPanel.hidden = !open;
    claimBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      claimPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      document.getElementById("claim-email")?.focus();
    }
  };

  claimBtn.addEventListener("click", () => {
    setPanelOpen(claimPanel.hidden);
  });

  cancelClaimBtn?.addEventListener("click", () => {
    setPanelOpen(false);
    claimBtn.focus();
  });

  if (!claimForm || !window.AMUValidators) return;

  const V = window.AMUValidators;
  const emailInput = document.getElementById("claim-email");
  const proofInput = document.getElementById("claim-proof");
  const emailError = document.getElementById("claim-email-error");
  const proofError = document.getElementById("claim-proof-error");
  const feedbackEl = document.getElementById("claim-feedback");

  const setError = (inputEl, errorEl, msg) => {
    if (inputEl) {
      inputEl.classList.toggle("is-invalid", Boolean(msg));
      if (msg) {
        inputEl.setAttribute("aria-invalid", "true");
      } else {
        inputEl.removeAttribute("aria-invalid");
      }
    }
    if (errorEl) errorEl.textContent = msg;
  };

  const validateEmailField = () => {
    const res = V.validateEmail(emailInput.value, "University email");
    setError(emailInput, emailError, res.message);
    return res.valid;
  };

  const validateProofField = () => {
    const res = V.validateRequired(proofInput.value, "Ownership verification details");
    setError(proofInput, proofError, res.message);
    return res.valid;
  };

  emailInput.addEventListener("blur", validateEmailField);
  proofInput.addEventListener("blur", validateProofField);

  claimForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const validEmail = validateEmailField();
    const validProof = validateProofField();

    if (!validEmail || !validProof) {
      if (feedbackEl) {
        feedbackEl.hidden = false;
        feedbackEl.className = "notice-banner notice-banner--error";
        feedbackEl.setAttribute("role", "alert");
        feedbackEl.textContent = "Please complete all required claim fields before continuing.";
      }
      return;
    }

    if (feedbackEl) {
      feedbackEl.hidden = false;
      feedbackEl.className = "notice-banner notice-banner--valid";
      feedbackEl.setAttribute("role", "status");
      feedbackEl.textContent = "Sending claim...";
    fetch("api/claims.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ item_id: item.id, proof: proofInput.value }) })
      .then((res) => res.json())
      .then((data) => { feedbackEl.textContent = data.error || "Claim submitted. An admin will review it."; })
      .catch(() => { feedbackEl.textContent = "Could not reach the server."; });
    }
  });
}
