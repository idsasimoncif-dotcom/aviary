/* ==========================================================================
   Aviary La Plume — Subpage Interactive Logic
   (evenements.html, ressources.html, contact.html)
   ========================================================================== */

(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // ---- EVENTS PAGE: filter + RSVP toggle ----
  const eventFilters = $("#eventFilters");
  const eventsGrid = $("#eventsGrid");
  if (eventFilters && eventsGrid) {
    eventFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      const cat = btn.dataset.filter;
      $$(".filter-pill", eventFilters).forEach((p) => {
        const active = p === btn;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });
      $$(".event-card", eventsGrid).forEach((card) => {
        card.hidden = cat !== "Tout" && card.dataset.type !== cat;
      });
    });

    eventsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-rsvp]");
      if (!btn) return;
      const card = btn.closest(".event-card");
      const countEl = $(".event-going-count", card);
      const joined = btn.classList.toggle("joined");
      const current = parseInt(countEl.textContent, 10) || 0;
      countEl.textContent = String(joined ? current + 1 : current - 1);
      btn.innerHTML = joined ? (window.alpLang?.() === "ar" ? "مسجّل ✓" : "Inscrit ✓") : (window.alpLang?.() === "ar" ? 'مشاركة <svg class="btn-arrow" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : 'Participer <svg class="btn-arrow" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
      const title = $(".event-title", card).textContent;
      window.showToast(joined ? `Inscription confirmée : « ${title} » !` : `Inscription annulée pour « ${title} ».`);
    });
  }

  // ---- RESOURCES PAGE: category filter + reader modal ----
  const resFilters = $("#resourceFilters");
  const resGrid = $("#resourcesGrid");
  const guideData = {
    alimentation: {
      badge: "Alimentation",
      badgeClass: "cat-alimentation",
      title: "Guide complet de l'alimentation du Phyrrura Molina",
      meta: "Lecture 6 min • Mis à jour par Youssef El Amine",
      sections: [
        ["Base quotidienne (60 %)", "Extrudés de qualité adaptés aux petits conures, sans colorants artificiels ni sucres ajoutés."],
        ["Légumes & fruits frais (30 %)", "Poivron rouge, carotte, courgette, brocoli, courge, grenade, pomme (sans pépins) et baies en petite quantité."],
        ["Graines & friandises (10 %)", "Utilisées principalement pour l'apprentissage positif et le renforcement (tournesol noir, millet)."],
        ["Aliments strictement interdits", "Avocat, chocolat, caféine, alcool, oignon, ail, persil en grande quantité et noyaux de fruits."],
      ],
    },
    sante: {
      badge: "Soins & Santé",
      badgeClass: "cat-soins",
      title: "Calendrier de santé & signaux d'alerte à surveiller",
      meta: "Lecture 5 min • Mis à jour par Marc Laurent",
      sections: [
        ["Contrôle du poids", "Pesez votre oiseau une fois par semaine le matin à jeun. Une baisse rapide de plus de 8 % nécessite une visite vétérinaire."],
        ["Bain & hygiène du plumage", "Proposez une baignoire peu profonde tiède 2 à 3 fois par semaine pour stimuler la mue et le toilettage naturel."],
        ["Signes d'alerte", "Oiseau ébouriffé en permanence au fond de la cage, fientes inhabituelles, perte d'appétit ou respiration sifflante."],
      ],
    },
    habitat: {
      badge: "Habitat",
      badgeClass: "cat-habitat",
      title: "Aménager une volière ou cage sûre et stimulante",
      meta: "Lecture 7 min • Mis à jour par Elise Moreau",
      sections: [
        ["Dimensions recommandées", "Privilégiez la largeur à la hauteur (minimum 80 × 50 × 80 cm pour un oiseau avec sorties quotidiennes)."],
        ["Perchoirs naturels", "Variez les diamètres avec du noisetier, pommier, saule ou bouleau non traités, soigneusement lavés."],
        ["Enrichissement & foraging", "Alternez jouets en bois tendre, carton, raphia et cachettes alimentaires chaque semaine pour éviter l'ennui."],
      ],
    },
    comportement: {
      badge: "Comportement",
      badgeClass: "cat-comportement",
      title: "Apprivoisement & gestion des mordillements",
      meta: "Lecture 6 min • Mis à jour par Youssef El Amine",
      sections: [
        ["Comprendre le bec", "Les conures explorent le monde avec leur bec : distinguez un mordillement curieux d'une vraie morsure."],
        ["Réagir avec calme", "Ne criez jamais et n'agitez pas la main. Redirigez l'attention vers un jouet à mâcher ou une courte pause sur le perchoir."],
        ["Routine de sommeil", "10 à 12 heures de calme dans la pénombre réduisent nettement l'irritabilité et les cris."],
      ],
    },
    reproduction: {
      badge: "Partage d'expériences",
      badgeClass: "cat-partage",
      title: "Accueillir son premier couple de Phyrrura Molina",
      meta: "Lecture 8 min • Mis à jour par Elise Moreau",
      sections: [
        ["Quarantaine obligatoire", "Isolez tout nouvel arrivant pendant 30 jours dans une pièce séparée pour protéger vos oiseaux existants."],
        ["Rencontre progressive", "Placez les cages côte à côte pendant plusieurs jours puis autorisez des sorties supervisées en terrain neutre."],
        ["Documentation & traçabilité", "Vérifiez toujours les certificats de sexage, bagues fermées et origines responsables de l'éleveur."],
      ],
    },
    premierspas: {
      badge: "Soins & Santé",
      badgeClass: "cat-soins",
      title: "Checklist : bien préparer l'arrivée de votre conure",
      meta: "Lecture 4 min • Par l'équipe Aviary La Plume",
      sections: [
        ["Sécuriser la maison", "Fermez les fenêtres, éloignez bougies, téflon surchauffé, produits ménagers parfumés et plantes toxiques."],
        ["Les 7 premiers jours", "Parlez doucement près de la cage, laissez-le observer son nouvel environnement et respectez son rythme."],
        ["Vétérinaire aviaire", "Identifiez avant son arrivée le vétérinaire spécialisé NAC / oiseaux le plus proche de chez vous."],
      ],
    },
  };

  if (resFilters && resGrid) {
    resFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      const cat = btn.dataset.filter;
      $$(".filter-pill", resFilters).forEach((p) => {
        const active = p === btn;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });
      $$(".resource-card", resGrid).forEach((card) => {
        card.hidden = cat !== "Tout" && card.dataset.category !== cat;
      });
    });

    resGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-guide]");
      if (!btn) return;
      const g = guideData[btn.dataset.openGuide];
      if (!g) return;
      $("#guideModalContent").innerHTML = `
        <span class="cat-badge ${g.badgeClass}">${g.badge}</span>
        <h2 class="modal-title" style="margin-top:0.55rem">${g.title}</h2>
        <div class="reply-meta" style="margin-bottom:1rem">${g.meta}</div>
        <div class="guide-sections">
          ${g.sections
            .map(
              ([h, p]) => `
            <div class="guide-block">
              <h3>${h}</h3>
              <p>${p}</p>
            </div>
          `
            )
            .join("")}
        </div>
      `;
      $("#guideModal").hidden = false;
      document.body.style.overflow = "hidden";
    });
  }

  // ---- CONTACT PAGE: form + FAQ accordion ----
  const contactForm = $("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = ($("#contactName")?.value || "").trim();
      contactForm.reset();
      window.showToast(`Merci ${name || ""} ! Votre message a bien été envoyé à Aviary La Plume.`);
    });
  }

  $$(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });
})();
