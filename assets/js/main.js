/* ==========================================================================
   AMU Campus Lost & Found Management System
   Shared Vanilla JavaScript (assets/js/main.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initPortalSidebar();
  initStickyHeaderShadow();
  initFooterYear();
});

/**
 * Toggles the responsive mobile navigation menu with accessible ARIA states.
 */
function initMobileNav() {
  const toggleBtn = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (!toggleBtn || !navMenu) return;

  const setMenuState = (isOpen) => {
    navMenu.classList.toggle("is-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    navMenu.setAttribute("aria-hidden", String(!isOpen && window.innerWidth <= 768));
  };

  setMenuState(false);

  toggleBtn.addEventListener("click", () => {
    const isCurrentlyOpen = navMenu.classList.contains("is-open");
    setMenuState(!isCurrentlyOpen);
  });

  // Close menu when a navigation link is selected on mobile
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("is-open")) {
        setMenuState(false);
      }
    });
  });

  // Close menu on Escape key for keyboard accessibility
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      setMenuState(false);
      toggleBtn.focus();
    }
  });

  // Reset mobile menu state when resizing to desktop width
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && navMenu.classList.contains("is-open")) {
      setMenuState(false);
    }
  });
}

/**
 * Adds a subtle shadow to the sticky header after scrolling down.
 */
function initStickyHeaderShadow() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const updateShadow = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  updateShadow();
  window.addEventListener("scroll", updateShadow, { passive: true });
}

/**
 * Keeps the footer copyright year current without manual edits.
 */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Controls the responsive slide-out sidebar drawer for user & admin portals.
 */
function initPortalSidebar() {
  const sidebar = document.getElementById("portal-sidebar");
  const openBtn = document.getElementById("sidebar-toggle");
  const closeBtn = document.getElementById("sidebar-close");
  const backdrop = document.getElementById("sidebar-backdrop");

  if (!sidebar || !openBtn) return;

  const setSidebarState = (isOpen) => {
    sidebar.classList.toggle("is-open", isOpen);
    openBtn.setAttribute("aria-expanded", String(isOpen));
    if (backdrop) {
      backdrop.classList.toggle("is-visible", isOpen);
      backdrop.setAttribute("aria-hidden", String(!isOpen));
    }
  };

  openBtn.addEventListener("click", () => {
    const isCurrentlyOpen = sidebar.classList.contains("is-open");
    setSidebarState(!isCurrentlyOpen);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      setSidebarState(false);
      openBtn.focus();
    });
  }

  if (backdrop) {
    backdrop.addEventListener("click", () => setSidebarState(false));
  }

  // Close drawer after selecting an in-page link (e.g., #notifications) on mobile
  sidebar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 960 && sidebar.classList.contains("is-open")) {
        setSidebarState(false);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
      setSidebarState(false);
      openBtn.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960 && sidebar.classList.contains("is-open")) {
      setSidebarState(false);
    }
  });
}
