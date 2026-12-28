/* ==========================================================================
   Reusable Accessible Modal Component (assets/js/components/modal.js)
   Renders detail and prototype confirmation dialogs without raw HTML injection.
   ========================================================================== */

window.AMUModal = (() => {
  let activeTrigger = null;

  /**
   * Opens #app-modal with safe structured content.
   * @param {{
   *   title: string,
   *   intro?: string,
   *   rows?: Array<{ label: string, value: string, fullWidth?: boolean }>,
   *   notice?: string,
   *   triggerEl?: HTMLElement|null
   * }} config
   */
  function open(config) {
    const backdrop = document.getElementById("app-modal-backdrop");
    const titleEl = document.getElementById("app-modal-title");
    const bodyEl = document.getElementById("app-modal-body");
    const closeBtn = document.getElementById("app-modal-close");
    const footerCloseBtn = document.getElementById("app-modal-footer-close");

    if (!backdrop || !titleEl || !bodyEl) return;

    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "app-modal-title");

    activeTrigger = config.triggerEl || document.activeElement;
    titleEl.textContent = config.title || "Details";
    bodyEl.innerHTML = "";

    if (config.intro) {
      const p = document.createElement("p");
      p.style.marginBottom = "0";
      p.style.fontSize = "0.9rem";
      p.textContent = config.intro;
      bodyEl.appendChild(p);
    }

    if (Array.isArray(config.rows) && config.rows.length > 0) {
      const dl = document.createElement("dl");
      dl.className = "modal-details-list";

      config.rows.forEach((row) => {
        const wrapper = document.createElement("div");
        if (row.fullWidth) {
          wrapper.style.gridColumn = "1 / -1";
        }
        const dt = document.createElement("dt");
        dt.textContent = row.label;
        const dd = document.createElement("dd");
        dd.textContent = row.value;
        wrapper.append(dt, dd);
        dl.appendChild(wrapper);
      });

      bodyEl.appendChild(dl);
    }

    if (config.notice) {
      const notice = document.createElement("div");
      notice.className = "notice-banner notice-banner--info";
      notice.style.marginBottom = "0";
      notice.setAttribute("role", "note");
      notice.textContent = config.notice;
      bodyEl.appendChild(notice);
    }

    backdrop.hidden = false;
    closeBtn?.focus();

    const closeModal = () => close();

    if (closeBtn && !closeBtn.dataset.bound) {
      closeBtn.dataset.bound = "true";
      closeBtn.addEventListener("click", closeModal);
    }
    if (footerCloseBtn && !footerCloseBtn.dataset.bound) {
      footerCloseBtn.dataset.bound = "true";
      footerCloseBtn.addEventListener("click", closeModal);
    }
    if (!backdrop.dataset.bound) {
      backdrop.dataset.bound = "true";
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) closeModal();
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !backdrop.hidden) {
          closeModal();
          return;
        }
        if (event.key === "Tab" && !backdrop.hidden) {
          const dialog = backdrop.querySelector(".modal-dialog");
          const focusable = dialog?.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (!dialog || !focusable?.length) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      });
    }
  }

  /**
   * Closes the active modal and restores keyboard focus to the trigger element.
   */
  function close() {
    const backdrop = document.getElementById("app-modal-backdrop");
    if (!backdrop || backdrop.hidden) return;

    backdrop.hidden = true;
    if (activeTrigger && typeof activeTrigger.focus === "function") {
      activeTrigger.focus();
    }
    activeTrigger = null;
  }

  return { open, close };
})();
