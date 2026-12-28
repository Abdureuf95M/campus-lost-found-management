/* ==========================================================================
   Browse Found Items Script (assets/js/pages/browse.js)
   Filters and renders public-safe sample found items from sample-data.js.
   NOTE: Uses in-memory JavaScript sample data only (Phase 1 frontend demo).
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initBrowseItemsPage();
});

/**
 * Initializes search, category, location, and date filtering on browse-items.html.
 */
function initBrowseItemsPage() {
  const grid = document.getElementById("items-grid");
  const data = window.AMUSampleData?.foundItems;
  if (!grid || !Array.isArray(data)) return;

  const searchInput = document.getElementById("search-items");
  const categorySelect = document.getElementById("filter-category");
  const locationSelect = document.getElementById("filter-location");
  const dateInput = document.getElementById("filter-date");
  const clearBtn = document.getElementById("clear-filters-btn");
  const emptyResetBtn = document.getElementById("empty-reset-btn");
  const emptyState = document.getElementById("empty-state");
  const resultsCount = document.getElementById("results-count");

  // Populate location dropdown from sample campus values
  populateLocationOptions(locationSelect, data);

  // Apply initial ?category=... query parameter if navigated from homepage
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category");
  if (initialCategory && categorySelect) {
    const hasOption = Array.from(categorySelect.options).some(
      (opt) => opt.value === initialCategory
    );
    if (hasOption) {
      categorySelect.value = initialCategory;
    }
  }

  const applyFilters = () => {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const category = categorySelect?.value || "";
    const location = locationSelect?.value || "";
    const dateFrom = dateInput?.value || "";

    const filtered = data.filter((item) => {
      const searchableText = [
        item.name,
        item.categoryLabel,
        item.location,
        item.campus,
        item.publicDescription
      ].join(" ").toLowerCase();
      const matchesSearch = !query || searchableText.includes(query);
      const matchesCategory = !category || item.category === category;
      const matchesLocation = !location || item.campus === location;
      const matchesDate = !dateFrom || item.dateFound >= dateFrom;
      return matchesSearch && matchesCategory && matchesLocation && matchesDate;
    });

    renderItemCards(grid, filtered);
    updateResultsSummary(resultsCount, filtered.length, data.length);

    if (emptyState) {
      emptyState.hidden = filtered.length > 0;
    }
    grid.hidden = filtered.length === 0;
  };

  const resetAllFilters = () => {
    if (searchInput) searchInput.value = "";
    if (categorySelect) categorySelect.value = "";
    if (locationSelect) locationSelect.value = "";
    if (dateInput) dateInput.value = "";

    if (window.location.search) {
      window.history.replaceState({}, "", window.location.pathname);
    }

    applyFilters();
    searchInput?.focus();
  };

  searchInput?.addEventListener("input", applyFilters);
  categorySelect?.addEventListener("change", applyFilters);
  locationSelect?.addEventListener("change", applyFilters);
  dateInput?.addEventListener("change", applyFilters);
  dateInput?.addEventListener("input", applyFilters);
  searchInput?.closest("form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
  });
  clearBtn?.addEventListener("click", resetAllFilters);
  emptyResetBtn?.addEventListener("click", resetAllFilters);

  applyFilters();
}

/**
 * Adds unique campus locations from sample items to the location filter select.
 * @param {HTMLSelectElement|null} selectEl
 * @param {Array<Object>} items
 */
function populateLocationOptions(selectEl, items) {
  if (!selectEl) return;

  const campuses = Array.from(new Set(items.map((item) => item.campus))).sort();
  campuses.forEach((campus) => {
    const option = document.createElement("option");
    option.value = campus;
    option.textContent = campus;
    selectEl.appendChild(option);
  });
}

/**
 * Updates the visible count of matching sample found items.
 * @param {HTMLElement|null} el
 * @param {number} shown
 * @param {number} total
 */
function updateResultsSummary(el, shown, total) {
  if (!el) return;
  el.innerHTML = "";
  const textBefore = document.createTextNode("Showing ");
  const strong = document.createElement("strong");
  strong.textContent = String(shown);
  const textAfter = document.createTextNode(` of ${total} sample found items`);
  el.append(textBefore, strong, textAfter);
}

/**
 * Renders item cards safely without exposing any private or personal contact fields.
 * @param {HTMLElement} container
 * @param {Array<Object>} items
 */
function renderItemCards(container, items) {
  container.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card item-card";

    // Media + Category Badge
    const media = document.createElement("div");
    media.className = "item-card-media";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.imageAlt;
    img.loading = "lazy";

    const badge = document.createElement("span");
    badge.className = "badge badge--green item-card-badge";
    badge.textContent = item.categoryLabel;

    media.append(img, badge);

    // Body
    const body = document.createElement("div");
    body.className = "item-card-body";

    const title = document.createElement("h2");
    title.className = "item-card-title";
    title.textContent = item.name;

    const metaList = document.createElement("div");
    metaList.className = "item-meta-list";

    metaList.append(
      createMetaRow("location", `Found at: ${item.location}`),
      createMetaRow("calendar", `Date found: ${item.dateFound}`)
    );

    body.append(title, metaList);

    // Footer CTA
    const footer = document.createElement("div");
    footer.className = "item-card-footer";

    const detailsLink = document.createElement("a");
    detailsLink.className = "btn btn--primary btn--sm btn--full";
    detailsLink.href = `item-details.html?id=${encodeURIComponent(item.id)}`;
    detailsLink.textContent = "View Details";

    footer.appendChild(detailsLink);
    card.append(media, body, footer);
    container.appendChild(card);
  });
}

/**
 * Builds a small icon + text metadata row for item cards.
 * @param {"location"|"calendar"} iconType
 * @param {string} text
 * @returns {HTMLDivElement}
 */
function createMetaRow(iconType, text) {
  const row = document.createElement("div");
  row.className = "item-meta-row";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "15");
  svg.setAttribute("height", "15");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  if (iconType === "location") {
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z");
    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", "12");
    circle.setAttribute("cy", "10");
    circle.setAttribute("r", "3");
    svg.append(path, circle);
  } else {
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("x", "3");
    rect.setAttribute("y", "4");
    rect.setAttribute("width", "18");
    rect.setAttribute("height", "18");
    rect.setAttribute("rx", "2");
    const line1 = document.createElementNS(svgNS, "line");
    line1.setAttribute("x1", "16");
    line1.setAttribute("y1", "2");
    line1.setAttribute("x2", "16");
    line1.setAttribute("y2", "6");
    const line2 = document.createElementNS(svgNS, "line");
    line2.setAttribute("x1", "8");
    line2.setAttribute("y1", "2");
    line2.setAttribute("x2", "8");
    line2.setAttribute("y2", "6");
    const line3 = document.createElementNS(svgNS, "line");
    line3.setAttribute("x1", "3");
    line3.setAttribute("y1", "10");
    line3.setAttribute("x2", "21");
    line3.setAttribute("y2", "10");
    svg.append(rect, line1, line2, line3);
  }

  const span = document.createElement("span");
  span.textContent = text;

  row.append(svg, span);
  return row;
}
