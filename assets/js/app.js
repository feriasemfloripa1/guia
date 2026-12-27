/* ==========================================================================
   Férias em Floripa — Engine do Guia Digital (V1)
   Zero build step · Funciona abrindo direto no PC (file://) ou GitHub Pages
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.GUIDE_DATA;
  if (!DATA) return;

  const houseId = document.body.getAttribute("data-house") || "casa-5";
  const house = DATA.houses[houseId] || DATA.houses["casa-5"];
  const shared = DATA.shared;

  // Estado da aplicação
  let currentLang = detectInitialLang();
  let currentFilter = "all";
  let placesExpanded = false;
  let currentModalKey = null;
  let mapInstance = null;
  let markerLayer = null;
  let markersById = {};
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Ícones SVG minimalistas (traço uniforme)
     ------------------------------------------------------------------------ */
  const ICONS = {
    wifi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg>`,
    gates: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>`,
    jacuzzi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13h20v2a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5v-2Z"/><path d="M7 9c0-1.4 1.2-2.1 1.2-3.5S7 3.5 7 3.5"/><path d="M12 9c0-1.4 1.2-2.1 1.2-3.5S12 3.5 12 3.5"/><path d="M17 9c0-1.4 1.2-2.1 1.2-3.5S17 3.5 17 3.5"/><path d="M6 20v1.5M18 20v1.5"/></svg>`,
    poolTable: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="10.7" r="1"/><circle cx="12" cy="13.3" r="1.2"/></svg>`,
    hours: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
    rules: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>`,
    parking: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14v-5l-2-5H7l-2 5v5Z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/><path d="M5 12h14"/></svg>`,
    houseTips: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>`,
    beach: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8Z"/><path d="M12 12v8"/><path d="M2 20c2-1.2 4-1.2 6 0s4 1.2 6 0 4-1.2 6 0"/></svg>`,
    markets: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.4 12.2a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L21 7H6"/></svg>`,
    bakeries: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8Z"/><path d="M6 2v3M10 2v3M14 2v3"/></svg>`,
    map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`,
    host: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>`,
    emergency: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M12 8v6M9 11h6"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    route: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>`
  };

  const FLAGS = {
    pt: `<svg class="flag-svg" viewBox="0 0 24 16"><rect width="24" height="16" fill="#009c3b"/><polygon points="12,2 22,8 12,14 2,8" fill="#ffdf00"/><circle cx="12" cy="8" r="3.4" fill="#002776"/></svg>`,
    es: `<svg class="flag-svg" viewBox="0 0 24 16"><rect width="24" height="4" fill="#aa151b"/><rect y="4" width="24" height="8" fill="#f1bf00"/><rect y="12" width="24" height="4" fill="#aa151b"/></svg>`,
    en: `<svg class="flag-svg" viewBox="0 0 24 16"><rect width="24" height="16" fill="#fff"/><g fill="#b22234"><rect y="0" width="24" height="1.5"/><rect y="3" width="24" height="1.5"/><rect y="6" width="24" height="1.5"/><rect y="9" width="24" height="1.5"/><rect y="12" width="24" height="1.5"/><rect y="14.5" width="24" height="1.5"/></g><rect width="10" height="8.5" fill="#3c3b6e"/></svg>`
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get("lang");
      if (qLang && DATA.i18n[qLang]) return qLang;
      const saved = localStorage.getItem("fef_guide_lang");
      if (saved && DATA.i18n[saved]) return saved;
    } catch (_) {}
    return "pt";
  }

  function t() {
    return DATA.i18n[currentLang] || DATA.i18n.pt;
  }

  function buildGoogleMapsRoute(query) {
    const origin = `${shared.coords.lat},${shared.coords.lng}`;
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(query)}`;
  }

  function buildWhatsAppUrl(customTemplate) {
    const template = customTemplate || t().whatsappPrefill;
    const msg = template.replace("{UNIT}", house.unitNumber);
    return `https://wa.me/${shared.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2300);
  }

  function copyText(text, isPending, customToast) {
    if (isPending) {
      showToast(t().copyPendingToast);
      return;
    }
    const done = () => showToast(customToast || t().copiedToast);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    cb();
  }

  function isItemPending(key) {
    if (key === "wifi") return house.wifi.pending;
    if (key === "gates") return shared.pedestrianGatePrefixPending || shared.carGatePending;
    if (key === "jacuzzi") return house.jacuzzi && house.jacuzzi.pending;
    if (key === "poolTable") return house.poolTable && house.poolTable.pending;
    if (key === "parking") return shared.parkingPending;
    return false;
  }

  /* ------------------------------------------------------------------------
     Renderização Principal
     ------------------------------------------------------------------------ */
  function renderApp() {
    const tr = t();
    document.documentElement.lang = currentLang === "pt" ? "pt-BR" : currentLang;
    document.title = `${house.unitNumber} · ${tr.pageTitleSuffix}`;

    const root = document.getElementById("app");
    if (!root) return;

    root.innerHTML = `
      <header class="topbar">
        <div class="topbar-brand">
          <span class="topbar-brand__eyebrow">${shared.brand}</span>
          <span class="topbar-brand__title">${house.unitNumber} · Ingleses</span>
        </div>
        <div class="lang-switcher" role="group" aria-label="Idioma / Language">
          ${["pt", "es", "en"].map(code => `
            <button type="button" class="lang-btn ${currentLang === code ? "is-active" : ""}" data-lang="${code}" aria-pressed="${currentLang === code}">
              ${FLAGS[code]}
              <span>${code.toUpperCase()}</span>
            </button>
          `).join("")}
        </div>
      </header>

      <section class="hero">
        <div class="hero-arch">
          <img class="hero-arch__img" src="${house.heroImage}" alt="${house.title[currentLang]}">
          <div class="hero-arch__scrim"></div>
          <div class="hero-arch__content">
            <span class="hero-kicker">${tr.kicker}</span>
            <h1 class="hero-title">${tr.heroTitle}</h1>
            <div class="hero-house-pill">
              <span class="hero-house-pill__dot"></span>
              <span>${house.title[currentLang]}</span>
            </div>
          </div>
        </div>

        <div class="quick-strip">
          <div class="quick-pill">
            <span class="quick-pill__label">${tr.checkInLabel}</span>
            <span class="quick-pill__val">${shared.checkIn}</span>
          </div>
          <div class="quick-pill">
            <span class="quick-pill__label">${tr.checkOutLabel}</span>
            <span class="quick-pill__val">${shared.checkOut}</span>
          </div>
          <div class="quick-pill">
            <span class="quick-pill__label">${tr.quietLabel}</span>
            <span class="quick-pill__val">${shared.quietHours}</span>
          </div>
        </div>
      </section>

      ${house.menuItems.some(isItemPending) ? `
      <div class="v1-banner">
        ${ICONS.info}
        <div>${tr.v1Notice}</div>
      </div>
      ` : ""}

      <section class="section" id="menu">
        <div class="sec-header">
          <span class="sec-eyebrow">${tr.menuEyebrow}</span>
          <h2 class="sec-title">${tr.menuTitle}</h2>
          <p class="sec-sub">${tr.menuSub}</p>
        </div>

        <div class="icon-grid">
          ${house.menuItems.map(key => {
            const tileClass = "icon-tile--accent";
            const pendingDot = isItemPending(key) ? `<span class="icon-tile__dot" title="${tr.modals.pendingTag}"></span>` : "";
            return `
              <button type="button" class="icon-tile ${tileClass}" data-menu-key="${key}">
                ${pendingDot}
                <span class="icon-tile__box">${ICONS[key] || ICONS.info}</span>
                <span class="icon-tile__label">${tr.menu[key]}</span>
              </button>
            `;
          }).join("")}
        </div>

        <div class="address-card">
          <div class="address-card__meta">
            <div class="address-card__label">${tr.addressEyebrow}</div>
            <div class="address-card__text">${shared.addressLine1} · ${house.unitNumber}</div>
            <div class="address-card__sub">
              <span>${shared.addressCity}</span>
              <span class="address-card__cep">CEP ${shared.cep}</span>
            </div>
          </div>
          <div class="address-card__copy-group">
            <div class="address-card__copy-label">${tr.copyAddressLabel}</div>
            <div class="address-card__actions">
              <button type="button" class="btn-copy-light" id="copy-street-btn">
                ${ICONS.copy}
                <span>${tr.copyStreetBtn}</span>
              </button>
              <button type="button" class="btn-copy-light" id="copy-cep-btn">
                ${ICONS.copy}
                <span>${tr.copyCepBtn}</span>
              </button>
              <button type="button" class="btn-copy-light btn-copy-light--gold" id="copy-address-btn">
                ${ICONS.copy}
                <span>${tr.copyFullBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="mapa">
        <div class="sec-header">
          <span class="sec-eyebrow">${tr.mapEyebrow}</span>
          <h2 class="sec-title">${tr.mapTitle}</h2>
          <p class="sec-sub">${tr.mapSub}</p>
        </div>

        <div class="map-filters" role="tablist">
          ${[
            { id: "all", label: tr.filterAll },
            { id: "beach", label: tr.filterBeach },
            { id: "market", label: tr.filterMarket },
            { id: "bakery", label: tr.filterBakery }
          ].map(f => `
            <button type="button" class="filter-chip ${currentFilter === f.id ? "is-active" : ""}" data-filter="${f.id}">
              ${f.label}
            </button>
          `).join("")}
        </div>

        <div class="map-frame">
          <div id="region-map"></div>
          <div class="map-legend">
            <span class="legend-item"><span class="legend-dot" style="background:#0f303a"></span>${tr.legendHome}</span>
            <span class="legend-item"><span class="legend-dot" style="background:#0e7c9b"></span>${tr.legendBeach}</span>
            <span class="legend-item"><span class="legend-dot" style="background:#6b4cb0"></span>${tr.legendCenter}</span>
            <span class="legend-item"><span class="legend-dot" style="background:#1f7a46"></span>${tr.legendMarket}</span>
            <span class="legend-item"><span class="legend-dot" style="background:#c58427"></span>${tr.legendBakery}</span>
          </div>
        </div>

        <div class="places-panel ${placesExpanded ? "is-open" : ""}" id="places-panel">
          <button type="button" class="places-toggle" id="places-toggle" aria-expanded="${placesExpanded}" aria-controls="places-list">
            <div class="places-toggle__title-wrap">
              <span class="places-toggle__title">${tr.placesToggleTitle}</span>
              <span class="places-toggle__count" id="places-count">${getFilteredPlaces().length}</span>
            </div>
            <span class="places-toggle__action">
              <span id="places-toggle-label">${placesExpanded ? tr.placesCollapse : tr.placesExpand}</span>
              <svg class="places-toggle__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </span>
          </button>
          <div class="places-list ${placesExpanded ? "" : "is-collapsed"}" id="places-list"></div>
        </div>
      </section>

      <section class="section" id="contato">
        <div class="host-card">
          <div class="host-card__eyebrow">${tr.hostEyebrow}</div>
          <h2 class="host-card__title">${tr.hostTitle}</h2>
          <p class="host-card__text">${tr.hostText}</p>
          <div class="host-actions">
            <a class="btn-whatsapp" href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer">
              <span>${tr.whatsappBtn}</span>
            </a>
            <a class="btn-instagram" href="${shared.instagramUrl}" target="_blank" rel="noopener noreferrer">
              <span>${tr.instagramBtn}</span>
            </a>
            ${!house.menuItems.includes("emergency") ? `
              <button type="button" class="btn-instagram" data-open-modal="emergency">
                <span>${tr.emergencyShortcut}</span>
              </button>
            ` : ""}
          </div>
        </div>
      </section>

      <footer class="footer">
        <div>${tr.footerNote} · ${DATA.version}</div>
      </footer>
    `;

    bindEvents();
    initOrRefreshMap();
    renderPlacesList();

    // Se um modal estiver aberto durante troca de idioma, re-renderiza no novo idioma
    if (currentModalKey) {
      openModal(currentModalKey);
    }
  }

  /* ------------------------------------------------------------------------
     Eventos
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang && nextLang !== currentLang) {
          currentLang = nextLang;
          try { localStorage.setItem("fef_guide_lang", currentLang); } catch (_) {}
          renderApp();
        }
      });
    });

    document.querySelectorAll("[data-menu-key]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-menu-key");
        if (key === "map") {
          jumpToMapFilter("all");
        } else if (key === "beach") {
          jumpToMapFilter("beach");
        } else if (key === "markets") {
          jumpToMapFilter("market");
        } else if (key === "bakeries") {
          jumpToMapFilter("bakery");
        } else if (key === "host") {
          const hostSection = document.getElementById("contato");
          if (hostSection) hostSection.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          openModal(key);
        }
      });
    });

    document.querySelectorAll("[data-open-modal]").forEach(btn => {
      btn.addEventListener("click", () => openModal(btn.getAttribute("data-open-modal")));
    });

    const copyStreet = document.getElementById("copy-street-btn");
    if (copyStreet) {
      copyStreet.addEventListener("click", () => {
        copyText(shared.addressLine1, false, t().copiedStreetToast);
      });
    }

    const copyCep = document.getElementById("copy-cep-btn");
    if (copyCep) {
      copyCep.addEventListener("click", () => {
        copyText(shared.cep, false, t().copiedCepToast);
      });
    }

    const copyAddr = document.getElementById("copy-address-btn");
    if (copyAddr) {
      copyAddr.addEventListener("click", () => {
        copyText(`${shared.addressLine1} (${house.unitNumber}), ${shared.addressLine2}`, false, t().copiedFullToast);
      });
    }

    document.querySelectorAll(".filter-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const nextFilter = chip.getAttribute("data-filter");
        setMapFilter(nextFilter);
      });
    });

    const placesToggle = document.getElementById("places-toggle");
    if (placesToggle) {
      placesToggle.addEventListener("click", () => {
        placesExpanded = !placesExpanded;
        syncPlacesToggleUI();
      });
    }
  }

  function syncPlacesToggleUI() {
    const tr = t();
    const panel = document.getElementById("places-panel");
    const toggleBtn = document.getElementById("places-toggle");
    const listEl = document.getElementById("places-list");
    const labelEl = document.getElementById("places-toggle-label");
    const countEl = document.getElementById("places-count");
    if (panel) panel.classList.toggle("is-open", placesExpanded);
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(placesExpanded));
    if (listEl) listEl.classList.toggle("is-collapsed", !placesExpanded);
    if (labelEl) labelEl.textContent = placesExpanded ? tr.placesCollapse : tr.placesExpand;
    if (countEl) countEl.textContent = String(getFilteredPlaces().length);
  }

  function jumpToMapFilter(filter) {
    setMapFilter(filter);
    const mapSection = document.getElementById("mapa");
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function setMapFilter(filter) {
    currentFilter = filter;
    document.querySelectorAll(".filter-chip").forEach(c => {
      c.classList.toggle("is-active", c.getAttribute("data-filter") === filter);
    });
    renderMapMarkers();
    renderPlacesList();
    syncPlacesToggleUI();
  }

  /* ------------------------------------------------------------------------
     Mapa Interativo (Leaflet)
     ------------------------------------------------------------------------ */
  function getFilteredPlaces() {
    if (currentFilter === "all") return shared.places;
    if (currentFilter === "beach") {
      return shared.places.filter(p => p.category === "beach" || p.category === "center");
    }
    return shared.places.filter(p => p.category === currentFilter);
  }

  function makePinIcon(type, symbol) {
    return L.divIcon({
      className: "",
      html: `<div class="custom-pin custom-pin--${type}"><span>${symbol}</span></div>`,
      iconSize: type === "home" ? [36, 36] : [30, 30],
      iconAnchor: type === "home" ? [18, 36] : [15, 30],
      popupAnchor: [0, -32]
    });
  }

  function initOrRefreshMap() {
    const mapEl = document.getElementById("region-map");
    if (!mapEl) return;

    if (typeof window.L === "undefined") {
      mapEl.innerHTML = `<div style="display:grid;place-items:center;height:100%;padding:20px;text-align:center;color:#15424f;font-size:0.85rem;">Mapa interativo requer conexão com a internet. Use os botões "Abrir rota no Maps" abaixo.</div>`;
      return;
    }

    if (mapInstance) {
      mapInstance.remove();
      mapInstance = null;
    }

    mapInstance = L.map(mapEl, {
      scrollWheelZoom: false,
      zoomControl: true
    }).setView([shared.coords.lat, shared.coords.lng], 15);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 19
    }).addTo(mapInstance);

    markerLayer = L.layerGroup().addTo(mapInstance);
    renderMapMarkers();
  }

  function renderMapMarkers() {
    if (!mapInstance || !markerLayer || typeof window.L === "undefined") return;
    markerLayer.clearLayers();
    markersById = {};

    const tr = t();
    const bounds = [];

    // Pin fixo da Casa
    const homeMarker = L.marker([shared.coords.lat, shared.coords.lng], {
      icon: makePinIcon("home", "🏠"),
      zIndexOffset: 1000
    }).addTo(markerLayer);

    homeMarker.bindPopup(`
      <strong>${house.unitNumber} · ${tr.homePinLabel}</strong><br>
      ${shared.addressLine1}<br>
      <span style="color:#5b696e">Ingleses do Rio Vermelho</span>
    `);
    bounds.push([shared.coords.lat, shared.coords.lng]);

    const symbols = { beach: "🏖️", center: "🌴", market: "🛒", bakery: "🥐" };

    getFilteredPlaces().forEach(place => {
      const m = L.marker([place.lat, place.lng], {
        icon: makePinIcon(place.category, symbols[place.category] || "📍")
      }).addTo(markerLayer);

      m.bindPopup(`
        <strong>${place.name[currentLang]}</strong><br>
        <span style="color:#5b696e">${place.hours[currentLang]} · ${place.distance[currentLang]}</span><br>
        <a href="${buildGoogleMapsRoute(place.mapsQuery)}" target="_blank" rel="noopener noreferrer"
           style="display:inline-block;margin-top:6px;color:#15424f;font-weight:700;text-decoration:underline;">
          ${tr.openRoute} →
        </a>
      `);

      markersById[place.id] = m;
      bounds.push([place.lat, place.lng]);
    });

    if (bounds.length > 1) {
      mapInstance.fitBounds(bounds, { padding: [32, 32], maxZoom: 16 });
    }
  }

  function renderPlacesList() {
    const listEl = document.getElementById("places-list");
    if (!listEl) return;
    const tr = t();

    listEl.innerHTML = getFilteredPlaces().map(place => `
      <article class="place-card" data-place-card="${place.id}">
        <div class="place-card__top">
          <h3 class="place-card__title">${place.name[currentLang]}</h3>
          <span class="place-badge place-badge--${place.category}">${place.badge[currentLang]}</span>
        </div>
        <p class="place-card__desc">${place.desc[currentLang]}</p>
        <div class="place-card__meta">
          <span>🕒 ${place.hours[currentLang]}</span>
          <span>📍 ${place.distance[currentLang]}</span>
        </div>
        <div class="place-card__actions">
          <a class="btn-small btn-small--primary" href="${buildGoogleMapsRoute(place.mapsQuery)}" target="_blank" rel="noopener noreferrer">
            ${ICONS.route}
            <span>${tr.openRoute}</span>
          </a>
          <button type="button" class="btn-small btn-small--ghost" data-focus-place="${place.id}">
            ${ICONS.pin}
            <span>${tr.viewOnMap}</span>
          </button>
        </div>
      </article>
    `).join("");

    listEl.querySelectorAll("[data-focus-place]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-focus-place");
        const place = shared.places.find(p => p.id === id);
        if (!place || !mapInstance) return;
        document.getElementById("region-map").scrollIntoView({ behavior: "smooth", block: "center" });
        mapInstance.flyTo([place.lat, place.lng], 16, { duration: 0.6 });
        if (markersById[id]) {
          setTimeout(() => markersById[id].openPopup(), 450);
        }
        listEl.querySelectorAll(".place-card").forEach(c => c.classList.remove("is-highlighted"));
        const card = listEl.querySelector(`[data-place-card="${id}"]`);
        if (card) card.classList.add("is-highlighted");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Bottom Sheet Modals (Conteúdo de cada ícone)
     ------------------------------------------------------------------------ */
  function openModal(key) {
    currentModalKey = key;
    const tr = t();
    const m = tr.modals;
    const backdrop = document.getElementById("sheet-backdrop");
    const titleEl = document.getElementById("sheet-title");
    const iconEl = document.getElementById("sheet-icon");
    const bodyEl = document.getElementById("sheet-body");

    if (!backdrop || !titleEl || !bodyEl) return;

    iconEl.innerHTML = ICONS[key] || ICONS.info;

    let title = tr.menu[key] || "";
    let html = "";

    if (key === "wifi") {
      title = m.wifiTitle;
      html = `
        <div class="info-box info-box--highlight">
          ${house.wifi.pending ? `<span class="info-box__tag">${m.pendingTag}</span>` : ""}
          <h4>${house.unitNumber} · Wi-Fi</h4>
          <p>${m.wifiIntro}</p>
          <div class="copy-row">
            <div>
              <span class="copy-row__label">${m.wifiNetworkLabel}</span>
              <span class="copy-row__val">${house.wifi.network}</span>
            </div>
            <button type="button" class="btn-copy" data-copy-val="${house.wifi.network}" data-copy-pending="${house.wifi.pending}">${tr.copyBtn}</button>
          </div>
          <div class="copy-row">
            <div>
              <span class="copy-row__label">${m.wifiPassLabel}</span>
              <span class="copy-row__val">${house.wifi.password}</span>
            </div>
            <button type="button" class="btn-copy" data-copy-val="${house.wifi.password}" data-copy-pending="${house.wifi.pending}">${tr.copyBtn}</button>
          </div>
        </div>
        ${house.wifi.pending ? `
          <div class="info-box info-box--pending">
            <span class="info-box__tag">${m.pendingTag}</span>
            <p>${m.wifiPendingHint}</p>
          </div>
        ` : ""}
      `;
    } else if (key === "gates") {
      title = m.gatesTitle;
      const seq = shared.pedestrianGateSequence || ["Senha", "*", "*", "*", "*", "*", "*"];
      html = `
        <div class="info-box info-box--highlight">
          <h4>${m.pedGateTitle}</h4>
          <p>${m.pedGateHint}</p>
          <div class="keypad-seq" aria-label="${m.pedGateAriaLabel}">
            ${seq.map((btn, idx) => `
              <span class="keypad-key ${idx === 0 ? "keypad-key--action" : "keypad-key--masked"}">${btn}</span>
            `).join("")}
          </div>
          <a class="btn-whatsapp btn-whatsapp--gate" href="${buildWhatsAppUrl(m.pedGateWhatsappPrefill)}" target="_blank" rel="noopener noreferrer">
            <span>${m.pedGateWhatsappBtn}</span>
          </a>
        </div>
        <div class="info-box">
          <h4>${m.pedExitTitle}</h4>
          <p>${m.pedExitText}</p>
          <img class="sheet-photo sheet-photo--control" src="${shared.pedestrianExitIllustration}" alt="${m.pedExitImgAlt}">
        </div>
        <div class="info-box">
          <h4>${m.carGateTitle}</h4>
          <p>${house.parkingGateNote[currentLang]}</p>
        </div>
      `;
    } else if (key === "jacuzzi") {
      title = m.jacuzziTitle;
      html = `
        <img class="sheet-photo" src="${house.jacuzzi.photo}" alt="${m.jacuzziTitle}">
        <div class="info-box">
          <h4>${m.jacuzziRulesTitle}</h4>
          <ul class="rule-list">
            ${m.jacuzziRules.map((r, i) => `<li><span class="rule-bullet">${i + 1}</span><span>${r}</span></li>`).join("")}
          </ul>
        </div>
        <div class="info-box">
          <h4>${m.jacuzziRemoteTitle}</h4>
          <img class="sheet-photo sheet-photo--control" src="${house.jacuzzi.remotePhoto}" alt="${m.jacuzziRemoteTitle}">
          <ul class="control-list">
            ${m.jacuzziRemoteButtons.map(b => `<li><span class="control-key">${b.key}</span><span>${b.text}</span></li>`).join("")}
          </ul>
        </div>
        <div class="info-box">
          <h4>${m.jacuzziPanelTitle}</h4>
          <img class="sheet-photo sheet-photo--control" src="${house.jacuzzi.panelPhoto}" alt="${m.jacuzziPanelTitle}">
          <ul class="control-list">
            ${m.jacuzziPanelButtons.map(b => `<li><span class="control-key">${b.key}</span><span>${b.text}</span></li>`).join("")}
          </ul>
        </div>
      `;
    } else if (key === "poolTable") {
      title = m.poolTitle;
      html = `
        <img class="sheet-photo" src="${house.poolTable.photo}" alt="${m.poolTitle}">
        <div class="info-box">
          <h4>${m.poolIntroTitle}</h4>
          <p>${m.poolIntroText}</p>
        </div>
        <div class="info-box info-box--pending">
          <span class="info-box__tag">${m.pendingTag}</span>
          <h4>${m.poolPendingTitle}</h4>
          <p>${m.poolPendingText}</p>
        </div>
        <div class="photo-slot">📷 ${m.poolPhotoSlot}</div>
      `;
    } else if (key === "hours") {
      title = m.hoursTitle;
      html = `
        <div class="info-box">
          <ul class="rule-list">
            ${m.hoursList.map((r, i) => `<li><span class="rule-bullet">${i + 1}</span><span>${r}</span></li>`).join("")}
          </ul>
        </div>
      `;
    } else if (key === "rules") {
      title = m.rulesTitle;
      html = `
        <div class="info-box">
          <p style="margin-bottom:12px;">${m.rulesIntro}</p>
          <ul class="rule-list">
            ${m.rulesList.map((r, i) => `<li><span class="rule-bullet">${i + 1}</span><span>${r}</span></li>`).join("")}
          </ul>
        </div>
      `;
    } else if (key === "parking") {
      title = m.parkingTitle;
      const parkingItems = [house.parkingSpot[currentLang], ...m.parkingRules];
      html = `
        <div class="info-box">
          <ul class="rule-list">
            ${parkingItems.map((r, i) => `<li><span class="rule-bullet">${i + 1}</span><span>${r}</span></li>`).join("")}
          </ul>
        </div>
      `;
    } else if (key === "houseTips") {
      title = m.houseTipsTitle;
      html = `
        <div class="info-box">
          <h4>${m.trashTitle}</h4>
          <p>${m.trashText}</p>
          <img class="sheet-photo sheet-photo--control" src="${shared.trashIllustration}" alt="${m.trashImgAlt}">
        </div>
      `;
    } else if (key === "emergency") {
      title = m.emergencyTitle;
      html = `
        <div class="emergency-grid">
          <a class="emergency-card" href="tel:192">
            <span class="emergency-card__num">192</span>
            <span class="emergency-card__label">${m.samu}</span>
          </a>
          <a class="emergency-card" href="tel:193">
            <span class="emergency-card__num">193</span>
            <span class="emergency-card__label">${m.fire}</span>
          </a>
          <a class="emergency-card" href="tel:190">
            <span class="emergency-card__num">190</span>
            <span class="emergency-card__label">${m.police}</span>
          </a>
        </div>
        <div class="info-box">
          <h4>${m.upaTitle} — ${shared.upaLocation.name}</h4>
          <p style="margin-bottom:10px;">${m.upaText}<br><small>${shared.upaLocation.address}</small></p>
          <a class="btn-small btn-small--primary" style="width:100%" href="${shared.upaLocation.mapsUrl}" target="_blank" rel="noopener noreferrer">
            ${ICONS.route}
            <span>${tr.openRoute}</span>
          </a>
        </div>
        <div class="info-box">
          <p style="margin-bottom:10px;">${m.callHostNote}</p>
          <a class="btn-whatsapp" href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer">
            <span>${tr.whatsappBtn}</span>
          </a>
        </div>
      `;
    }

    titleEl.textContent = title;
    bodyEl.innerHTML = html;

    bodyEl.querySelectorAll("[data-copy-val]").forEach(btn => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-copy-val");
        const isPend = btn.getAttribute("data-copy-pending") === "true";
        copyText(val, isPend);
      });
    });

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    currentModalKey = null;
    const backdrop = document.getElementById("sheet-backdrop");
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function setupModalShell() {
    const backdrop = document.getElementById("sheet-backdrop");
    const closeBtn = document.getElementById("sheet-close");
    if (backdrop) {
      backdrop.addEventListener("click", e => {
        if (e.target === backdrop) closeModal();
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && currentModalKey) closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     Inicialização
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    setupModalShell();
    renderApp();
  });

  window.addEventListener("pageshow", () => {
    if (placesExpanded) {
      placesExpanded = false;
      syncPlacesToggleUI();
    }
  });
})();
