/* ============================================================
   GREEN WORLD — Lógica da loja (vanilla JS, sem dependências)
   ------------------------------------------------------------
   CONFIGURAÇÃO RÁPIDA — edite aqui:
   - whatsapp: número com indicativo do país, só dígitos.
   - currency: moeda usada quando houver preços em products.js.
   - IDs de tracking: deixe vazio ("") até ter as contas criadas.
   ============================================================ */
(function () {
  "use strict";

  var CONFIG = {
    whatsapp: "244933282146", // Angola — WhatsApp da loja
    currency: "Kz",
    siteUrl: "https://terlybuz.vercel.app/",
    gtmId: "",
    ga4Id: "",
    metaPixelId: "",
    tiktokPixelId: ""
  };

  /* ---------- Utilitários ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function store(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  function waLink(message) {
    var url = "https://wa.me/" + CONFIG.whatsapp;
    if (message) url += "?text=" + encodeURIComponent(message);
    return url;
  }

  function formatPrice(p) {
    if (p == null || p === "") return "Consultar preço";
    var n = Number(p);
    if (isNaN(n)) return "Consultar preço";
    return n.toLocaleString("pt-PT") + " " + CONFIG.currency;
  }

  function catLabel(id) {
    var c = (window.CATEGORIES || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.label : id;
  }

  var CAT_ICONS = {
    todos: "🌿", vitaminas: "💊", imunidade: "🛡️", coracao: "❤️",
    figado: "🧬", energia: "⚡", peso: "⚖️", mulher: "🌸", chas: "🍵",
    homem: "💪", digestao: "🌱", respiratorio: "🫁", outros: "✨", pacotes: "📦"
  };

  function bottleSVG(color, big) {
    var c = color || "#1e6b3a";
    return '' +
      '<svg class="bottle" viewBox="0 0 100 150" role="img" aria-hidden="true">' +
      '<rect x="38" y="6" width="24" height="14" rx="3" fill="#20301f"/>' +
      '<rect x="42" y="20" width="16" height="10" fill="#c9d6c2"/>' +
      '<path d="M42 30 h16 v10 c10 6 16 14 16 26 v66 a12 12 0 0 1 -12 12 H38 a12 12 0 0 1 -12 -12 V66 c0 -12 6 -20 16 -26 Z" fill="' + esc(c) + '"/>' +
      '<rect x="30" y="70" width="40" height="46" rx="6" fill="#ffffff" opacity="0.94"/>' +
      '<rect x="36" y="80" width="28" height="6" rx="3" fill="' + esc(c) + '"/>' +
      '<rect x="40" y="92" width="20" height="4" rx="2" fill="#9db59a"/>' +
      '<rect x="40" y="100" width="20" height="4" rx="2" fill="#c4d6bf"/>' +
      '<rect x="30" y="52" width="8" height="80" rx="4" fill="#ffffff" opacity="0.18"/>' +
      "</svg>";
  }

  /* Foto real do produto (se houver) ou desenho SVG de reserva */
  function visualHTML(p, cls) {
    if (p && p.imageUnavailable) {
      return '<div class="product-image-placeholder" role="img" aria-label="Fotografia real do produto ainda não disponível"><svg aria-hidden="true" viewBox="0 0 56 44"><rect x="2" y="2" width="52" height="40" rx="4"/><circle cx="38" cy="15" r="4"/><path d="M7 35l13-13 8 8 6-6 15 11"/></svg><small>Foto real não disponível</small></div>';
    }
    if (p && p.image) {
      return '<img class="' + (cls || "product-img") + '" src="' + esc(p.image) +
        '" alt="' + esc(p.name + (p.illustrative ? ' — imagem ilustrativa gerada por IA' : '')) + '"' +
        (p.fallbackImage ? ' data-fallback-image="' + esc(p.fallbackImage) + '"' : '') + ' loading="lazy">';
    }
    return bottleSVG(p ? p.color : null);
  }

  // Se a imagem externa deixar de estar disponível, usar a ilustração local.
  document.addEventListener("error", function (event) {
    var img = event.target;
    if (!img || img.tagName !== "IMG") return;
    var fallback = img.getAttribute("data-fallback-image");
    if (!fallback) return;
    img.removeAttribute("data-fallback-image");
    img.src = fallback;
    img.alt += " — imagem ilustrativa gerada por IA";
    var container = img.closest(".product-card, .modal-grid");
    var note = container && container.querySelector(".illustration-note");
    if (note) note.textContent = "Imagem ilustrativa gerada por IA; a embalagem real pode ser diferente.";
  }, true);

  function badgeHTML(p) {
    if (!p.badge) return "";
    var label = p.badge === "bestseller" ? "Seleção" : (p.badge === "novo" ? "Novo" : p.badge);
    return '<span class="badge badge-' + esc(p.badge) + '">' + esc(label) + "</span>";
  }

  /* ---------- Tracking (preencher IDs no CONFIG) ---------- */
  function track(eventName, params) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: eventName }, params || {}));
      if (typeof window.fbq === "function") window.fbq("track", eventName, params || {});
      if (typeof window.ttq !== "undefined" && window.ttq && typeof window.ttq.track === "function") window.ttq.track(eventName, params || {});
    } catch (e) { /* ignore */ }
  }

  function loadPixel(src) {
    var s = document.createElement("script");
    s.async = true; s.src = src;
    document.head.appendChild(s);
  }
  function initTracking() {
    if (CONFIG.gtmId) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      loadPixel("https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(CONFIG.gtmId));
    }
    if (CONFIG.ga4Id) loadPixel("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(CONFIG.ga4Id));
    if (CONFIG.metaPixelId) loadPixel("https://connect.facebook.net/en_US/fbevents.js");
    if (CONFIG.tiktokPixelId) loadPixel("https://analytics.tiktok.com/i18n/pixel/events.js");
  }

  /* ---------- Estado ---------- */
  var state = {
    category: "todos",
    query: "",
    sort: "relevancia",
    favOnly: false,
    cart: store("gw_cart", {}),       // { productId: qty }
    favs: store("gw_favs", [])        // [ productId ]
  };

  var PRODUCTS = window.PRODUCTS || [];
  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  /* ---------- Toast ---------- */
  var toastEl = $("#toast"), toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2400);
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    var box = $("#heroBottles");
    if (!box) return;
    var picks = PRODUCTS.filter(function (p) { return p.badge === "bestseller"; }).slice(0, 3);
    if (picks.length < 3) picks = picks.concat(PRODUCTS.slice(0, 3 - picks.length));
    box.innerHTML = picks.map(function (p) { return visualHTML(p, "hero-img"); }).join("");
  }

  /* ---------- Categorias ---------- */
  function renderCategories() {
    var grid = $("#catGrid");
    if (!grid) return;
    var cats = (window.CATEGORIES || []).map(function (c) {
      return c.id === "todos" ? { id: "todos", label: "Todas as categorias" } : c;
    });
    grid.innerHTML = cats.map(function (c) {
      var n = c.id === "todos" ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.category === c.id; }).length;
      return '<button type="button" class="cat-card" data-cat="' + esc(c.id) + '" aria-label="Ver ' + esc(c.label) + ', ' + n + (n === 1 ? ' produto' : ' produtos') + '">' +
        '<span class="cat-icon" aria-hidden="true">' + (CAT_ICONS[c.id] || '✳') + '</span><span class="cat-arrow" aria-hidden="true">↗</span>' +
        "<strong>" + esc(c.label) + "</strong>" +
        "<span>" + n + (n === 1 ? " produto" : " produtos") + "</span></button>";
    }).join("");
    $$(".cat-card", grid).forEach(function (btn) {
      btn.addEventListener("click", function () {
        // Uma nova escolha a partir dos cartões começa sem filtros escondidos.
        state.query = ""; state.favOnly = false;
        var headerSearch = $("#searchInput"), catalogSearch = $("#catalogSearch"), favToggle = $("#favToggle");
        if (headerSearch) headerSearch.value = "";
        if (catalogSearch) catalogSearch.value = "";
        if (favToggle) favToggle.setAttribute("aria-pressed", "false");
        setCategory(btn.getAttribute("data-cat"));
        var firstHeading = $(".catalog-group-heading", $("#productGrid"));
        var target = firstHeading || $("#productGrid");
        if (target) target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      });
    });
  }

  /* ---------- Filtros (pills) ---------- */
  function renderPills() {
    var box = $("#filterPills");
    if (!box) return;
    var cats = window.CATEGORIES || [{ id: "todos", label: "Todos" }];
    box.innerHTML = cats.map(function (c) {
      var sel = state.category === c.id;
      var count = c.id === "todos" ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.category === c.id; }).length;
      return '<button type="button" class="pill" data-cat="' + esc(c.id) +
        '" aria-pressed="' + sel + '"><span>' + esc(c.id === "todos" ? "Todas as categorias" : c.label) +
        '</span><span class="category-count">' + count + (count === 1 ? ' produto' : ' produtos') + '</span></button>';
    }).join("");
    $$(".pill", box).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-cat");
        setCategory(id);
        var active = $$(".pill", box).filter(function (item) { return item.getAttribute("data-cat") === id; })[0];
        if (active) active.focus({ preventScroll: true });
      });
    });
  }

  function setCategory(id) {
    state.category = id || "todos";
    renderPills();
    renderProducts();
  }

  /* ---------- Listagem de produtos ---------- */
  function searchText(value) {
    return String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function filtered() {
    var q = searchText(state.query.trim());
    var list = PRODUCTS.filter(function (p) {
      if (state.category !== "todos" && p.category !== state.category) return false;
      if (state.favOnly && state.favs.indexOf(p.id) === -1) return false;
      if (q) {
        var hay = [p.name, p.form, p.spec, p.ingredients, p.overview, catLabel(p.category)]
          .concat(p.benefits || []).join(" ");
        if (searchText(hay).indexOf(q) === -1) return false;
      }
      return true;
    });
    if (state.sort === "az") list.sort(function (a, b) { return a.name.localeCompare(b.name, "pt"); });
    else if (state.sort === "categoria") list.sort(function (a, b) { return catLabel(a.category).localeCompare(catLabel(b.category), "pt"); });
    return list;
  }

  function cardHTML(p) {
    var fav = state.favs.indexOf(p.id) !== -1;
    return '<article class="product-card" data-id="' + esc(p.id) + '">' +
      '<div class="product-visual">' +
        '<button type="button" class="fav-btn" data-fav="' + esc(p.id) + '" aria-pressed="' + fav +
        '" aria-label="' + (fav ? 'Remover dos' : 'Guardar nos') + ' favoritos: ' + esc(p.name) + '">♥</button>' +
        visualHTML(p) +
        (p.referenceImage ? '<span class="illustration-note">Imagem de referência</span>' : (p.illustrative ? '<span class="illustration-note">Imagem ilustrativa</span>' : '')) +
      '</div>' +
      '<div class="product-body">' +
        '<h3 class="product-name"><button type="button" data-details="' + esc(p.id) + '" aria-label="Ver detalhes de ' + esc(p.name) + '">' + esc(p.name) + '</button></h3>' +
        (p.comingSoon ? '<p class="product-price coming-soon-status">Em breve em Angola</p>' : '<p class="product-price">' + esc(formatPrice(p.price)) + '</p>') +
        (p.comingSoon ? '<div class="product-actions"><button type="button" class="btn btn-ghost btn-sm" disabled aria-disabled="true">Ainda não disponível</button></div>' :
          '<div class="product-actions"><button type="button" class="btn btn-primary btn-sm" data-add="' + esc(p.id) + '">Adicionar ao carrinho</button></div>') +
      '</div></article>';
  }

  function renderFeatured() {
    var box = $("#featuredGrid");
    if (!box) return;
    var feat = PRODUCTS.filter(function (p) { return p.badge && !p.sensitive; }).slice(0, 8);
    box.innerHTML = feat.map(cardHTML).join("");
  }

  function renderProducts() {
    var grid = $("#productGrid");
    if (!grid) return;
    var list = filtered();
    if (state.sort === "az") {
      // Uma lista contínua mantém a ordenação A–Z global.
      grid.innerHTML = list.map(cardHTML).join("");
    } else {
      var categories = (window.CATEGORIES || []).filter(function (c) {
        return c.id !== "todos" && list.some(function (p) { return p.category === c.id; });
      });
      // Preserva produtos cuja categoria ainda não esteja na lista de categorias.
      list.forEach(function (p) {
        if (!categories.some(function (c) { return c.id === p.category; })) {
          categories.push({ id: p.category, label: catLabel(p.category) });
        }
      });
      if (state.sort === "categoria") {
        categories.sort(function (a, b) { return a.label.localeCompare(b.label, "pt"); });
      }
      grid.innerHTML = categories.map(function (c) {
        var items = list.filter(function (p) { return p.category === c.id; });
        return '<section class="catalog-group" aria-labelledby="group-' + esc(c.id) + '">' +
          '<header class="catalog-group-heading"><h3 id="group-' + esc(c.id) + '">' + esc(c.label) + '</h3>' +
          '<span>' + items.length + (items.length === 1 ? ' produto' : ' produtos') + '</span></header>' +
          '<div class="catalog-group-products">' + items.map(cardHTML).join("") + '</div></section>';
      }).join("");
    }
    var empty = $("#emptyState");
    if (empty) empty.hidden = list.length > 0;
    var rc = $("#resultCount");
    if (rc) rc.textContent = list.length === 1 ? "1 produto encontrado" : list.length + " produtos encontrados";
  }

  /* ---------- Favoritos ---------- */
  function toggleFav(id) {
    var i = state.favs.indexOf(id);
    if (i === -1) { state.favs.push(id); toast("Guardado nos favoritos ♥"); }
    else { state.favs.splice(i, 1); toast("Removido dos favoritos"); }
    save("gw_favs", state.favs);
    renderFeatured();
    renderProducts();
  }

  /* ---------- Carrinho ---------- */
  function cartCount() {
    return Object.keys(state.cart).reduce(function (s, k) { return s + state.cart[k]; }, 0);
  }

  function updateCartBadges() {
    var n = cartCount();
    [["#cartCount"], ["#mobileCartCount"]].forEach(function (pair) {
      var el = $(pair[0]);
      if (!el) return;
      el.textContent = n;
      if (pair[0] === "#cartCount") el.hidden = n === 0;
    });
  }

  function addToCart(id, qty) {
    state.cart[id] = (state.cart[id] || 0) + (qty || 1);
    save("gw_cart", state.cart);
    updateCartBadges();
    renderCart();
    var p = byId[id];
    toast("Adicionado: " + (p ? p.name : id));
    track("AddToCart", { content_ids: [id], value: p && p.price ? Number(p.price) : 0, currency: CONFIG.currency });
  }

  function setQty(id, qty) {
    if (qty <= 0) delete state.cart[id];
    else state.cart[id] = qty;
    save("gw_cart", state.cart);
    updateCartBadges();
    renderCart();
  }

  function renderCart() {
    updateCheckoutLink();
    var body = $("#cartBody");
    if (!body) return;
    var ids = Object.keys(state.cart);
    if (!ids.length) {
      body.innerHTML = '<div class="cart-empty"><p style="font-size:34px;margin:0">🛒</p>' +
        "<p><strong>O seu carrinho está vazio</strong></p>" +
        "<p>Adicione produtos do catálogo e finalize pelo WhatsApp.</p></div>";
      return;
    }
    body.innerHTML = ids.map(function (id) {
      var p = byId[id]; if (!p) return "";
      var q = state.cart[id];
      return '<div class="cart-item">' + visualHTML(p, "cart-img") +
        '<div class="cart-item-info"><strong>' + esc(p.name) + "</strong>" +
        "<span>" + esc(p.spec || "") + " · " + esc(formatPrice(p.price)) + "</span>" +
        '<div class="qty-row"><button data-dec="' + esc(id) + '" aria-label="Diminuir">−</button>' +
        "<output>" + q + "</output>" +
        '<button data-inc="' + esc(id) + '" aria-label="Aumentar">+</button></div></div>' +
        '<button class="remove-btn" data-remove="' + esc(id) + '">Remover</button></div>';
    }).join("");
  }

  function openCart() {
    var d = $("#cartDrawer"), b = $("#drawerBackdrop");
    if (d) { d.classList.add("open"); d.setAttribute("aria-hidden", "false"); }
    if (b) b.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    var d = $("#cartDrawer"), b = $("#drawerBackdrop");
    if (d) { d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); }
    if (b) b.hidden = true;
    document.body.style.overflow = "";
  }

  function updateCheckoutLink() {
    var link = $("#checkoutWhats");
    if (!link) return;
    var ids = Object.keys(state.cart).filter(function (id) {
      return byId[id] && Number(state.cart[id]) > 0;
    });
    if (!ids.length) {
      link.setAttribute("href", "#");
      link.setAttribute("aria-disabled", "true");
      return;
    }
    var lines = ids.map(function (id, i) {
      var p = byId[id];
      return (i + 1) + ". " + p.name + (p.spec ? " (" + p.spec + ")" : "") +
        " x" + state.cart[id] + " — Preço unitário: " + formatPrice(p.price);
    });
    var msg = "Olá! Quero fazer um pedido:\n\n" + lines.join("\n") +
      "\n\nPreço final e entrega: por favor confirmem comigo. Obrigado(a)!";
    link.href = waLink(msg);
    link.setAttribute("aria-disabled", "false");
  }

  function checkout(e) {
    if (e.currentTarget.getAttribute("aria-disabled") === "true") {
      e.preventDefault();
      toast("O carrinho está vazio");
      return;
    }
    track("InitiateCheckout", { num_items: cartCount() });
  }

  /* ---------- Modal do produto ---------- */
  function openModal(id) {
    var p = byId[id]; if (!p) return;
    var body = $("#modalBody"), bd = $("#modalBackdrop");
    if (!body || !bd) return;
    var fav = state.favs.indexOf(id) !== -1;
    var waMsg = p.comingSoon ?
      "Olá! Tenho interesse no produto " + p.name + (p.spec ? " (" + p.spec + ")" : "") +
      ". Avise-me quando estiver disponível em Angola e confirme o preço." :
      "Olá! Tenho interesse no produto: " + p.name +
      (p.spec ? " (" + p.spec + ")" : "") + ".\nPreço unitário: " + formatPrice(p.price) +
      ".\nPodem confirmar o preço e dar-me mais informações?";
    var shareUrl = CONFIG.siteUrl + "#produto-" + encodeURIComponent(id);
    body.innerHTML =
      '<div class="modal-grid">' +
        '<div class="modal-visual">' + visualHTML(p, "modal-img") + "</div>" +
        "<div>" +
          '<div class="product-meta"><span class="tag">' + esc(catLabel(p.category)) + '</span>' +
          '<span class="tag tag-form">' + esc(p.form || "") + "</span></div>" +
          '<h2 id="modalTitle">' + esc(p.name) + "</h2>" +
          '<p class="spec-line">' + esc(p.spec || "") + "</p>" +
          (p.referenceImage ? '<p class="illustration-note">Imagem de referência; a embalagem pode variar.</p>' : (p.illustrative ? '<p class="illustration-note">Imagem ilustrativa gerada por IA; a embalagem real pode ser diferente.</p>' : '')) +
          (p.comingSoon ? '<p class="product-price coming-soon-status">Em breve em Angola · preço a confirmar</p>' : '<p class="product-price">' + esc(formatPrice(p.price)) + "</p>") +
          (p.sensitive ? '<p class="sensitive-note">⚠️ Produto para uma condição de saúde específica. Fale connosco no WhatsApp antes de comprar — não fazemos promessas de cura.</p>' : "") +
          "<h3>Sobre este produto</h3><p>" + esc(p.overview || "") + "</p>" +
          "<h3>Ingredientes</h3><p class=\"ingredients\">" + esc(p.ingredients || "—") + "</p>" +
          '<p class="ingredient-note">Informações do catálogo; confirme a composição no rótulo, especialmente em caso de alergias.</p>' +
          ((p.benefits && p.benefits.length) ? "<h3>Benefícios</h3><ul>" + p.benefits.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" : "") +
          ((p.usage && p.usage.length) ? "<h3>Como usar</h3><ul>" + p.usage.map(function (u) { return "<li>" + esc(u) + "</li>"; }).join("") + "</ul>" : "") +
          (p.comingSoon ? '<p class="coming-soon-note">Este produto ainda não está disponível para encomenda em Angola.</p>' +
            '<div class="modal-actions"><a class="btn btn-whats" href="' + esc(waLink(waMsg)) + '" target="_blank" rel="noopener">💬 Pedir aviso pelo WhatsApp</a></div>' :
            '<div class="modal-actions"><button class="btn btn-primary" data-add="' + esc(id) + '">🛒 Adicionar ao carrinho</button>' +
            '<a class="btn btn-whats" href="' + esc(waLink(waMsg)) + '" target="_blank" rel="noopener">💬 Pedir pelo WhatsApp</a></div>') +
          '<div class="share-row">' +
            '<button class="btn btn-ghost btn-sm" data-share="' + esc(id) + '">↗ Partilhar</button>' +
            '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(shareUrl) + '">Facebook</a>' +
            '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(p.name + " — " + shareUrl) + '">WhatsApp</a>' +
            '<button class="btn btn-ghost btn-sm" data-fav="' + esc(id) + '" aria-pressed="' + fav + '">♥ Favorito</button>' +
          "</div>" +
        "</div></div>";
    bd.hidden = false;
    document.body.style.overflow = "hidden";
    track("ViewContent", { content_ids: [id], content_name: p.name });
  }
  function closeModal() {
    var bd = $("#modalBackdrop");
    if (bd) bd.hidden = true;
    document.body.style.overflow = "";
  }

  function shareProduct(id) {
    var p = byId[id]; if (!p) return;
    var url = CONFIG.siteUrl + "#produto-" + encodeURIComponent(id);
    var data = { title: p.name, text: p.name + " — Produtos Green World", url: url };
    if (navigator.share) {
      navigator.share(data).catch(function () { /* cancelado */ });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { toast("Link copiado!"); });
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(data.text + " " + url), "_blank", "noopener");
    }
    track("Share", { content_ids: [id] });
  }

  /* ---------- Eventos globais (delegação) ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-add],[data-details],[data-fav],[data-share],[data-inc],[data-dec],[data-remove]");
    if (!t) return;
    if (t.hasAttribute("data-add")) addToCart(t.getAttribute("data-add"));
    else if (t.hasAttribute("data-details")) openModal(t.getAttribute("data-details"));
    else if (t.hasAttribute("data-fav")) toggleFav(t.getAttribute("data-fav"));
    else if (t.hasAttribute("data-share")) shareProduct(t.getAttribute("data-share"));
    else if (t.hasAttribute("data-inc")) setQty(t.getAttribute("data-inc"), (state.cart[t.getAttribute("data-inc")] || 0) + 1);
    else if (t.hasAttribute("data-dec")) setQty(t.getAttribute("data-dec"), (state.cart[t.getAttribute("data-dec")] || 0) - 1);
    else if (t.hasAttribute("data-remove")) setQty(t.getAttribute("data-remove"), 0);
  });

  /* Abrir ficha ao clicar no nome/visual do cartão */
  document.addEventListener("click", function (e) {
    if (e.target.closest("button, a")) return;
    var card = e.target.closest(".product-card");
    if (card) openModal(card.getAttribute("data-id"));
  });

  /* ---------- WhatsApp (links estáticos data-whatsapp) ---------- */
  function wireWhatsApp() {
    $$("[data-whatsapp]").forEach(function (a) {
      a.setAttribute("href", waLink(a.getAttribute("data-msg") || "Olá! Quero saber mais sobre os produtos Green World."));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });
  }

  /* ---------- Controlos da página ---------- */
  function wireControls() {
    var year = $("#year");
    if (year) year.textContent = new Date().getFullYear();

    var st = $("#searchToggle"), sb = $("#searchBar"), si = $("#searchInput");
    function closeSearch() {
      if (sb && !sb.hidden) {
        sb.hidden = true;
        if (st) st.setAttribute("aria-expanded", "false");
      }
    }
    if (st && sb) st.addEventListener("click", function () {
      var open = sb.hidden;
      sb.hidden = !open;
      st.setAttribute("aria-expanded", String(open));
      if (open && si) si.focus();
    });
    var catalogSearch = $("#catalogSearch");
    function updateSearch(value, source) {
      state.query = value;
      if (si && source !== si) si.value = value;
      if (catalogSearch && source !== catalogSearch) catalogSearch.value = value;
      renderProducts();
    }
    if (si) si.addEventListener("input", function () { updateSearch(si.value, si); });
    if (catalogSearch) catalogSearch.addEventListener("input", function () { updateSearch(catalogSearch.value, catalogSearch); });
    if (si) si.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        closeSearch();
        var target = $("#produtos");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }
    });
    document.addEventListener("click", function (e) {
      if (sb && !sb.hidden && !e.target.closest(".site-header")) closeSearch();
    });

    var mb = $("#menuBtn"), mn = $("#mobileNav");
    if (mb && mn) mb.addEventListener("click", function () {
      var open = mn.hidden;
      mn.hidden = !open;
      mb.setAttribute("aria-expanded", String(open));
    });
    if (mn) $$("a", mn).forEach(function (a) { a.addEventListener("click", function () { mn.hidden = true; }); });

    var ss = $("#sortSelect");
    if (ss) ss.addEventListener("change", function () { state.sort = ss.value; renderProducts(); });

    var ft = $("#favToggle");
    if (ft) ft.addEventListener("click", function () {
      state.favOnly = !state.favOnly;
      ft.setAttribute("aria-pressed", String(state.favOnly));
      renderProducts();
    });

    var cf = $("#clearFilters");
    if (cf) cf.addEventListener("click", function () {
      state.category = "todos"; state.query = ""; state.favOnly = false;
      if (si) si.value = "";
      if (catalogSearch) catalogSearch.value = "";
      if (ft) ft.setAttribute("aria-pressed", "false");
      renderPills(); renderProducts();
    });

    var co = $("#cartOpen"), cc = $("#cartClose"), bd = $("#drawerBackdrop"),
        mc = $("#mobileCart"), cs = $("#continueShopping"), cw = $("#checkoutWhats");
    if (co) co.addEventListener("click", openCart);
    if (mc) mc.addEventListener("click", openCart);
    if (cc) cc.addEventListener("click", closeCart);
    if (bd) bd.addEventListener("click", closeCart);
    if (cs) cs.addEventListener("click", closeCart);
    if (cw) cw.addEventListener("click", checkout);

    var mclose = $("#modalClose"), mbd = $("#modalBackdrop");
    if (mclose) mclose.addEventListener("click", closeModal);
    if (mbd) mbd.addEventListener("click", function (e) { if (e.target === mbd) closeModal(); });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeModal(); closeCart(); closeSearch(); }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function wireReveal() {
    var els = $$(".product-card, .cat-card, .step-card");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    els.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  /* ---------- Arranque ---------- */
  function init() {
    initTracking();
    wireWhatsApp();
    wireControls();
    renderHero();
    renderCategories();
    renderPills();
    renderFeatured();
    renderProducts();
    renderCart();
    updateCartBadges();
    wireReveal();
    track("PageView", { page: location.pathname });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
