/* ==========================================================================
   Phyrrura Molina Community — Interactive Logic
   ========================================================================== */

(() => {
  "use strict";

  const CATEGORY_CLASS = {
    "Soins & Santé": "cat-soins",
    "Comportement": "cat-comportement",
    "Alimentation": "cat-alimentation",
    "Habitat": "cat-habitat",
    "Partage d'expériences": "cat-partage",
  };

  // Seed Forum Topics matching the mockup exactly (first 4 shown by default)
  const topics = [
    {
      id: "t1",
      category: "Soins & Santé",
      title: "Quelle alimentation pour un jeune Phyrrura en hiver ?",
      snippet: "Mon conure de 6 mois semble bouder ses légumes d'hiver, des idées ?",
      body: "Bonjour à tous ! Mon jeune Phyrrura Molina de 6 mois refuse les courges et les brocolis depuis qu'il fait plus froid. Il mange bien ses extrudés et quelques graines, mais j'aimerais qu'il continue à manger des légumes frais chaque jour. Avez-vous des astuces de préparation (tièdes, râpés, en brochette) ?",
      author: "Lucas M.",
      avatar: "assets/avatar-youssef.jpg",
      time: "il y a 2h",
      repliesCount: 24,
      views: 156,
      replies: [
        {
          author: "Youssef El Amine",
          time: "il y a 1h",
          text: "Essaie de couper la courge en petits dés légèrement tiédis à la vapeur. Les jeunes conures adorent la texture fondante et la couleur orange !",
        },
        {
          author: "Elise Moreau",
          time: "il y a 42 min",
          text: "La brochette suspendue près de son perchoir préféré marche à tous les coups chez moi, surtout avec un petit morceau de pomme tout en haut pour attirer sa curiosité.",
        },
      ],
    },
    {
      id: "t2",
      category: "Comportement",
      title: "Mon conure mordille mes doigts : comment réagir ?",
      snippet: "Il mordille doucement puis pince plus fort en jouant, vos conseils ?",
      body: "Lorsque je sors mon Phyrrura le soir, il commence toujours par explorer mes doigts doucement puis se met à pincer de plus en plus fort quand il est excité. Je ne veux pas lui faire peur ni renforcer ce comportement. Quelle est la meilleure réaction ?",
      author: "Sophie G.",
      avatar: "assets/avatar-sophie.jpg",
      time: "il y a 4h",
      repliesCount: 18,
      views: 112,
      replies: [
        {
          author: "Marc Laurent",
          time: "il y a 3h",
          text: "Reste le plus neutre possible sans crier, dépose-le calmement sur un perchoir pendant 1 à 2 minutes puis propose-lui un jouet à détruire pour rediriger son bec.",
        },
      ],
    },
    {
      id: "t3",
      category: "Alimentation",
      title: "Quels fruits et légumes frais donner au quotidien ?",
      snippet: "Voici une liste des aliments préférés de mes oiseaux, qu'en pensez-vous ?",
      body: "Je prépare un chop hebdomadaire avec poivron rouge, carotte râpée, courgette, épinards en petite quantité, et quelques morceaux de mangue ou de grenade en friandise. Quels autres légumes de saison vos conures apprécient-ils ?",
      author: "Thomas B.",
      avatar: "assets/avatar-marc.jpg",
      time: "il y a 6h",
      repliesCount: 32,
      views: 240,
      replies: [
        {
          author: "Elise Moreau",
          time: "il y a 5h",
          text: "Super base ! Tu peux ajouter du fenouil, de la patate douce cuite et un peu de piment doux dont ils raffolent (les oiseaux ne sentent pas la capsaïcine !).",
        },
      ],
    },
    {
      id: "t4",
      category: "Habitat",
      title: "Idées d'aménagement pour une grande volière intérieure",
      snippet: "Partagez vos photos d'enrichissement et de branches naturelles !",
      body: "Nous venons d'installer une grande volière de 1m60 pour nos deux Phyrrura Molina. Nous cherchons des idées de bois naturels sûrs (noisetier, pommier, saule) et de jouets de foraging faits maison pour éviter l'ennui.",
      author: "Camille D.",
      avatar: "assets/avatar-elise.jpg",
      time: "il y a 1 jour",
      repliesCount: 15,
      views: 98,
      replies: [
        {
          author: "Youssef El Amine",
          time: "il y a 20h",
          text: "Le noisetier et le bouleau bien lavés sont parfaits. Pense à varier les diamètres pour garder leurs pattes en bonne santé.",
        },
      ],
    },
    {
      id: "t5",
      category: "Partage d'expériences",
      title: "Première année avec deux Phyrrura : mon bilan !",
      snippet: "Entre rires, bêtises et complicité, voici ce que j'aurais aimé savoir dès le début.",
      body: "Cela fait exactement un an que Kiwi et Mango partagent notre quotidien. La patience, la routine régulière et les sorties quotidiennes ont transformé leur confiance. N'hésitez pas à poser vos questions si vous débutez !",
      author: "Elise Moreau",
      avatar: "assets/avatar-elise.jpg",
      time: "il y a 2 jours",
      repliesCount: 41,
      views: 318,
      replies: [
        {
          author: "Sophie G.",
          time: "il y a 1 jour",
          text: "Merci pour ce retour super inspirant ! Leurs routines du soir font vraiment toute la différence.",
        },
      ],
    },
  ];

  // Gallery data matching mockup exactly
  const galleryItems = [
    {
      id: "g1",
      src: "assets/gallery-1.jpg",
      handle: "@lucas_m",
      caption: "Petit portrait matinal après le bain de soleil 🌿",
      likes: 248,
      liked: false,
    },
    {
      id: "g2",
      src: "assets/gallery-2.jpg",
      handle: "@flora_birds",
      caption: "Inséparables sur leur branche préférée 💙🧡",
      likes: 192,
      liked: false,
    },
    {
      id: "g3",
      src: "assets/gallery-3.jpg",
      handle: "@conure_love",
      caption: "Vol libre maîtrisé en plein ciel bleu !",
      likes: 315,
      liked: false,
    },
    {
      id: "g4",
      src: "assets/gallery-4.jpg",
      handle: "@maxime_p",
      caption: "Complicité totale entre nos deux protégés.",
      likes: 176,
      liked: false,
    },
  ];

  const groupsState = {
    idf: { name: "Phyrrura Club Île-de-France", count: 2450, joined: false },
    occitanie: { name: "Passionnés Phyrrura Sud & Occitanie", count: 1820, joined: false },
  };

  let activeCategory = "Tout";
  let searchQuery = "";
  let showAllTopics = false;
  let currentLightboxId = null;

  // Helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function formatNumberFr(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function initials(name) {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("");
  }

  function showToast(message) {
    if (window.showToast) return window.showToast(message);
  }

  // Render Forum Cards
  function renderForum() {
    const grid = $("#forumGrid");
    const statusBar = $("#filterStatus");
    const statusText = $("#filterStatusText");

    const q = searchQuery.trim().toLowerCase();
    const filtered = topics.filter((t) => {
      const catOk = activeCategory === "Tout" || t.category === activeCategory;
      const qOk =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.snippet.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.author.toLowerCase().includes(q);
      return catOk && qOk;
    });

    const isFiltered = activeCategory !== "Tout" || q.length > 0;
    const list = showAllTopics || isFiltered ? filtered : filtered.slice(0, 4);

    if (isFiltered) {
      statusBar.hidden = false;
      const parts = [];
      if (activeCategory !== "Tout") parts.push(`catégorie « ${activeCategory} »`);
      if (q) parts.push(`recherche « ${searchQuery} »`);
      statusText.textContent = `${filtered.length} sujet${filtered.length > 1 ? "s" : ""} trouvé${filtered.length > 1 ? "s" : ""} (${parts.join(", ")})`;
    } else {
      statusBar.hidden = true;
    }

    const toggleBtn = $("#toggleAllTopicsBtn");
    toggleBtn.innerHTML = showAllTopics
      ? 'Réduire le forum <svg class="btn-arrow" aria-hidden="true"><use href="#icon-arrow-right"/></svg>'
      : 'Voir tout le forum <svg class="btn-arrow" aria-hidden="true"><use href="#icon-arrow-right"/></svg>';

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p><strong>Aucune discussion trouvée.</strong></p>
          <p>Essayez un autre mot-clé ou créez un nouveau sujet pour lancer la discussion !</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list
      .map((t) => {
        const badgeCls = CATEGORY_CLASS[t.category] || "cat-soins";
        const avatarHtml = t.avatar
          ? `<img src="${escapeHtml(t.avatar)}" alt="${escapeHtml(t.author)}" class="forum-author-avatar" />`
          : `<span class="forum-author-initials">${escapeHtml(initials(t.author))}</span>`;

        return `
          <article class="forum-card" data-topic-id="${escapeHtml(t.id)}" tabindex="0" role="button" aria-label="Lire le sujet : ${escapeHtml(t.title)}">
            <div class="forum-card-top">
              <span class="cat-badge ${badgeCls}">${escapeHtml(t.category)}</span>
              <span class="forum-author">
                ${avatarHtml}
                <strong><bdi>${escapeHtml(t.author)}</bdi></strong>
                <span aria-hidden="true">•</span>
                <span>${escapeHtml(t.time)}</span>
              </span>
            </div>
            <h3 class="forum-card-title">${escapeHtml(t.title)}</h3>
            <p class="forum-card-snippet">${escapeHtml(t.snippet)}</p>
            <div class="forum-card-footer">
              <span class="forum-stats">
                <span class="forum-stat">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-message"/></svg>
                  ${t.repliesCount} réponses
                </span>
                <span aria-hidden="true">•</span>
                <span class="forum-stat">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-eye"/></svg>
                  ${t.views} vues
                </span>
              </span>
              <span class="card-link">
                Voir le sujet
                <svg class="btn-arrow" aria-hidden="true"><use href="#icon-arrow-right"/></svg>
              </span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Render Gallery
  function renderGallery() {
    const grid = $("#galleryGrid");
    grid.innerHTML = galleryItems
      .map(
        (item) => `
        <figure class="gallery-card" data-gallery-id="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="Agrandir la photo de ${escapeHtml(item.handle)}">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" class="gallery-img" />
          <figcaption class="gallery-overlay">
            <span class="gallery-handle">${escapeHtml(item.handle)}</span>
            <button type="button" class="gallery-like-btn ${item.liked ? "liked" : ""}" data-like-id="${escapeHtml(item.id)}" aria-label="Aimer cette photo (${item.likes} mentions j'aime)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-heart"/></svg>
              <span>${item.likes}</span>
            </button>
          </figcaption>
        </figure>
      `
      )
      .join("");
  }

  // Modal helpers
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    $$(".modal-backdrop").forEach((m) => (m.hidden = true));
    document.body.style.overflow = "";
  }

  function openTopicViewer(topicId) {
    const topic = topics.find((t) => t.id === topicId);
    if (!topic) return;
    topic.views += 1;
    renderForum();

    const badgeCls = CATEGORY_CLASS[topic.category] || "cat-soins";
    const repliesHtml =
      topic.replies.length > 0
        ? topic.replies
            .map(
              (r) => `
          <div class="reply-item">
            <div class="reply-meta"><strong>${escapeHtml(r.author)}</strong> • ${escapeHtml(r.time)}</div>
            <div>${escapeHtml(r.text)}</div>
          </div>
        `
            )
            .join("")
        : `<p class="section-subtitle">Soyez le premier à répondre à ce sujet !</p>`;

    $("#topicViewerContent").innerHTML = `
      <span class="cat-badge ${badgeCls}">${escapeHtml(topic.category)}</span>
      <h2 id="viewerTitle" class="modal-title" style="margin-top:0.55rem">${escapeHtml(topic.title)}</h2>
      <div class="reply-meta">Par <strong>${escapeHtml(topic.author)}</strong> • ${escapeHtml(topic.time)} • ${topic.views} vues</div>
      <div class="viewer-body">${escapeHtml(topic.body)}</div>
      <h3 style="margin:0 0 0.65rem;font-size:0.95rem;">Réponses (${topic.repliesCount})</h3>
      <div class="replies-list" id="viewerRepliesList">${repliesHtml}</div>
      <form id="replyForm" class="modal-form" data-reply-topic="${escapeHtml(topic.id)}">
        <label class="form-field">
          <span>Ajouter une réponse</span>
          <textarea id="replyTextInput" rows="2" required placeholder="Partagez votre avis ou votre conseil..."></textarea>
        </label>
        <div class="modal-actions">
          <button type="submit" class="btn btn-yellow">Publier la réponse</button>
        </div>
      </form>
    `;
    openModal("topicViewerModal");
  }

  function openLightbox(galleryId) {
    const item = galleryItems.find((g) => g.id === galleryId);
    if (!item) return;
    currentLightboxId = galleryId;
    $("#lightboxImage").src = item.src;
    $("#lightboxImage").alt = item.caption;
    $("#lightboxHandle").textContent = item.handle;
    $("#lightboxCaption").textContent = item.caption;
    $("#lightboxLikes").textContent = item.likes;
    openModal("lightboxModal");
  }

  function toggleLike(galleryId) {
    const item = galleryItems.find((g) => g.id === galleryId);
    if (!item) return;
    item.liked = !item.liked;
    item.likes += item.liked ? 1 : -1;
    renderGallery();
    if (currentLightboxId === galleryId) {
      $("#lightboxLikes").textContent = item.likes;
    }
  }

  // Event Wiring
  function bindEvents() {
    // Filter pills
    $("#categoryFilters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      activeCategory = btn.dataset.category;
      $$(".filter-pill").forEach((p) => {
        const active = p === btn;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });
      renderForum();
    });

    // Search form
    $("#heroSearchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      searchQuery = $("#heroSearchInput").value;
      renderForum();
      $("#forum").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    $("#heroSearchInput").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderForum();
    });

    $("#resetFilterBtn").addEventListener("click", () => {
      activeCategory = "Tout";
      searchQuery = "";
      $("#heroSearchInput").value = "";
      $$(".filter-pill").forEach((p) => {
        const isAll = p.dataset.category === "Tout";
        p.classList.toggle("active", isAll);
        p.setAttribute("aria-selected", String(isAll));
      });
      renderForum();
    });

    // Toggle all topics
    $("#toggleAllTopicsBtn").addEventListener("click", () => {
      showAllTopics = !showAllTopics;
      renderForum();
    });

    // Forum card click / keyboard open
    $("#forumGrid").addEventListener("click", (e) => {
      const card = e.target.closest(".forum-card");
      if (card) openTopicViewer(card.dataset.topicId);
    });

    $("#forumGrid").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".forum-card");
        if (card) {
          e.preventDefault();
          openTopicViewer(card.dataset.topicId);
        }
      }
    });

    // Gallery interactions
    $("#galleryGrid").addEventListener("click", (e) => {
      const likeBtn = e.target.closest("[data-like-id]");
      if (likeBtn) {
        e.stopPropagation();
        toggleLike(likeBtn.dataset.likeId);
        return;
      }
      const card = e.target.closest(".gallery-card");
      if (card) openLightbox(card.dataset.galleryId);
    });

    $("#lightboxLikeBtn").addEventListener("click", () => {
      if (currentLightboxId) toggleLike(currentLightboxId);
    });

    $("#viewGalleryBtn").addEventListener("click", () => {
      openLightbox(galleryItems[0].id);
    });

    // Group join buttons
    $$("[data-join-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.joinGroup;
        const g = groupsState[id];
        if (!g) return;
        g.joined = !g.joined;
        g.count += g.joined ? 1 : -1;

        const card = btn.closest(".group-card");
        $(".group-member-count", card).textContent = formatNumberFr(g.count);

        btn.classList.toggle("joined", g.joined);
        btn.innerHTML = g.joined
          ? "Membre ✓"
          : 'Rejoindre le groupe <svg class="btn-arrow" aria-hidden="true"><use href="#icon-arrow-right"/></svg>';

        showToast(g.joined ? `Bienvenue dans « ${g.name} » !` : `Vous avez quitté « ${g.name} ».`);
      });
    });

    $("#showAllGroupsBtn").addEventListener("click", () => {
      showToast("35+ groupes locaux sont disponibles après inscription !");
    });

    // Follow active members
    $$("[data-follow-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const following = btn.classList.toggle("following");
        btn.textContent = following ? "Suivi ✓" : "Suivre";
        const name = $(".member-name", btn.closest(".member-row")).textContent;
        showToast(following ? `Vous suivez désormais ${name}.` : `Vous ne suivez plus ${name}.`);
      });
    });

    // Create new topic
    $("#newTopicForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("#topicTitleInput").value.trim();
      const category = $("#topicCategorySelect").value;
      const body = $("#topicContentInput").value.trim();
      const author = $("#topicAuthorInput").value.trim() || "Membre";
      if (!title || !body) return;

      topics.unshift({
        id: "t" + Date.now(),
        category,
        title,
        snippet: body.length > 92 ? body.slice(0, 92) + "…" : body,
        body,
        author,
        avatar: "",
        time: "à l'instant",
        repliesCount: 0,
        views: 1,
        replies: [],
      });

      e.target.reset();
      activeCategory = "Tout";
      searchQuery = "";
      $("#heroSearchInput").value = "";
      $$(".filter-pill").forEach((p) => p.classList.toggle("active", p.dataset.category === "Tout"));
      closeAllModals();
      renderForum();
      $("#forum").scrollIntoView({ behavior: "smooth", block: "start" });
      showToast("Votre sujet a été publié sur le forum !");
    });

    // Submit reply inside topic viewer
    $("#topicViewerContent").addEventListener("submit", (e) => {
      const form = e.target.closest("#replyForm");
      if (!form) return;
      e.preventDefault();
      const topic = topics.find((t) => t.id === form.dataset.replyTopic);
      const text = $("#replyTextInput").value.trim();
      if (!topic || !text) return;

      topic.replies.push({
        author: "Vous",
        time: "à l'instant",
        text,
      });
      topic.repliesCount += 1;
      renderForum();
      openTopicViewer(topic.id);
      showToast("Réponse ajoutée avec succès !");
    });
  }

  // Init
  renderForum();
  renderGallery();
  bindEvents();
})();
