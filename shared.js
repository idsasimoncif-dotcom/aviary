/* ==========================================================================
   Aviary La Plume — Shared Global UI (All Pages)
   Handles: Mobile drawer, Dropdown, Join modal, Toasts,
            WhatsApp toggle widget (bottom-right), Back-to-top (bottom-left)
   ========================================================================== */

(() => {
  "use strict";

  const WHATSAPP_NUMBER = "212648551673"; // +212 648 551 673

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // Expose reusable toast helper globally
  window.showToast = function showToast(message) {
    let container = $("#toastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = window.alpTranslate ? window.alpTranslate(message) : message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  };

  // Inject floating Back-to-Top (bottom-left) and WhatsApp toggle (bottom-right)
  function injectFloatingWidgets() {
    if (!$("#backToTopBtn")) {
      const btt = document.createElement("button");
      btt.type = "button";
      btt.id = "backToTopBtn";
      btt.className = "float-btn float-btt";
      btt.setAttribute("aria-label", "Retour en haut de la page");
      btt.setAttribute("title", "Retour en haut");
      btt.innerHTML = `
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 19V5"/>
          <path d="m5 12 7-7 7 7"/>
        </svg>
      `;
      document.body.appendChild(btt);

      const onScroll = () => {
        btt.classList.toggle("visible", window.scrollY > 260);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      btt.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    if (!$("#wtspWidget")) {
      const wrap = document.createElement("div");
      wrap.id = "wtspWidget";
      wrap.className = "wtsp-widget";
      wrap.innerHTML = `
        <div class="wtsp-panel" id="wtspPanel" role="dialog" aria-label="Discuter sur WhatsApp" hidden>
          <div class="wtsp-panel-header">
            <div class="wtsp-brand">
              <img src="assets/logo-mark.png" alt="Aviary La Plume" class="wtsp-avatar" />
              <div>
                <div class="wtsp-name">Aviary La Plume</div>
                <div class="wtsp-status"><span class="wtsp-dot"></span>En ligne • Répond vite</div>
              </div>
            </div>
            <button type="button" class="wtsp-close" id="wtspCloseBtn" aria-label="Fermer la fenêtre WhatsApp">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <path d="M6 6l12 12M18 6 6 18"/>
              </svg>
            </button>
          </div>
          <div class="wtsp-panel-body">
            <div class="wtsp-bubble">
              Bonjour ! 👋 Une question sur nos Phyrrura Molina, nos événements ou nos guides ? Écrivez-nous directement sur WhatsApp !
              <span class="wtsp-time">À l'instant</span>
            </div>
          </div>
          <form class="wtsp-panel-footer" id="wtspForm">
            <input type="text" id="wtspMsgInput" class="wtsp-input" placeholder="Écrivez votre message..." aria-label="Message WhatsApp" />
            <button type="submit" class="wtsp-send-btn" aria-label="Envoyer sur WhatsApp">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </form>
        </div>

        <button type="button" class="float-btn float-wtsp" id="wtspToggleBtn" aria-label="Ouvrir le chat WhatsApp" aria-expanded="false" aria-controls="wtspPanel" title="WhatsApp">
          <svg class="wtsp-icon-open" viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true">
            <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.6.8 5 2.1 7.1L3.3 29l6.3-1.7c2 1.1 4.2 1.7 6.5 1.7 7.2 0 13-5.7 13-12.8C29 8.7 23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.8-1.6l-.4-.2-3.7 1 1-3.6-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5 10.1 9.9 5.4 16 5.4s11 4.7 11 10.4c0 5.8-4.9 10.6-11 10.6zm6-7.8c-.3-.2-2-.9-2.3-1.1-.3-.1-.5-.2-.7.2s-.8 1.1-1 1.3c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.6-1-.9-1.6-1.9-1.8-2.3-.2-.3 0-.5.1-.7.2-.1.3-.4.5-.6.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.2-.7-1.7-1-2.4-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.6 5.6 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 2-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4z"/>
          </svg>
          <svg class="wtsp-icon-close" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18"/>
          </svg>
        </button>
      `;
      document.body.appendChild(wrap);

      const toggleBtn = $("#wtspToggleBtn");
      const panel = $("#wtspPanel");
      const closeBtn = $("#wtspCloseBtn");
      const form = $("#wtspForm");
      const input = $("#wtspMsgInput");

      function setOpen(open) {
        panel.hidden = !open;
        wrap.classList.toggle("open", open);
        toggleBtn.setAttribute("aria-expanded", String(open));
        toggleBtn.setAttribute("aria-label", open ? "Fermer le chat WhatsApp" : "Ouvrir le chat WhatsApp");
        if (open) setTimeout(() => input.focus(), 120);
      }

      toggleBtn.addEventListener("click", () => setOpen(panel.hidden));
      closeBtn.addEventListener("click", () => setOpen(false));

      document.addEventListener("click", (e) => {
        if (!panel.hidden && !e.target.closest("#wtspWidget")) {
          setOpen(false);
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !panel.hidden) setOpen(false);
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text =
          input.value.trim() ||
          "Bonjour Aviary La Plume ! J'aimerais en savoir plus sur la communauté Phyrrura Molina.";
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank", "noopener,noreferrer");
        input.value = "";
        setOpen(false);
        window.showToast("Ouverture de WhatsApp...");
      });
    }
  }

  // Dropdown, Mobile Menu, Modals, Social Links
  function initNavigationAndModals() {
    const ddToggle = $("#communityNavToggle");
    const ddMenu = $("#communityDropdown");
    if (ddToggle && ddMenu) {
      ddToggle.addEventListener("click", (e) => {
        if (window.innerWidth > 1024 && !e.currentTarget.dataset.directLink) {
          e.preventDefault();
          const expanded = ddMenu.classList.toggle("open");
          ddToggle.setAttribute("aria-expanded", String(expanded));
        }
      });
      document.addEventListener("click", (e) => {
        if (!e.target.closest(".nav-dropdown-wrap")) {
          ddMenu.classList.remove("open");
          ddToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    const mobileBtn = $("#mobileMenuBtn");
    const mobileNav = $("#mobileNav");
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener("click", () => {
        const open = mobileNav.hidden;
        mobileNav.hidden = !open;
        mobileBtn.setAttribute("aria-expanded", String(open));
      });
      $$(".mobile-nav-link", mobileNav).forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.hidden = true;
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    const headerSearchBtn = $("#headerSearchBtn");
    if (headerSearchBtn) {
      headerSearchBtn.addEventListener("click", () => {
        const input = $("#heroSearchInput");
        if (input) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          setTimeout(() => input.focus(), 350);
        } else {
          window.location.href = "index.html#heroSearchInput";
        }
      });
    }

    // Open/Close modals
    const closeAll = () => {
      $$(".modal-backdrop").forEach((m) => (m.hidden = true));
      document.body.style.overflow = "";
    };

    $$("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (mobileNav) mobileNav.hidden = true;
        const target = document.getElementById(btn.dataset.openModal);
        if (target) {
          target.hidden = false;
          document.body.style.overflow = "hidden";
        }
      });
    });

    $$("[data-close-modal]").forEach((btn) => btn.addEventListener("click", closeAll));
    $$(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) closeAll();
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll();
    });

    // Shared join modal submit
    const joinForm = $("#joinForm");
    if (joinForm) {
      joinForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = ($("#joinNameInput")?.value || "").trim() || "Membre";
        joinForm.reset();
        closeAll();
        window.showToast(`Bienvenue ${name} chez Aviary La Plume ! 🎉`);
      });
    }

    // Social demo links
    $$("[data-social]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        window.showToast(`Retrouvez Aviary La Plume sur ${link.dataset.social}.`);
      });
    });
  }

  injectFloatingWidgets();
  initNavigationAndModals();
})();
