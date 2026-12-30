(() => {
  const SHOP = "https://fredjoclothing.com";
  const CLUB = "https://club.fredjoclothing.com";
  const FEATURED_COLLECTIONS = [
    "no-apologies-club",
    "hoodies",
    "t-shirts",
    "headwear",
    "joggers",
    "jackets",
  ];

  const I18N = {
    fr: {
      htmlLang: "fr",
      langSwitch: "EN",
      search: "Rechercher",
      searchPlaceholder: "Une pièce, une coupe, une matière",
      close: "Fermer",
      back: "Retour",
      home: "Accueil",
      catalogue: "Catalogue",
      favoris: "Favoris",
      panier: "Panier",
      kicker: "Refined in Paris",
      heroTitle: "No Apologies",
      heroLede: "Une coupe oversized. Une présence calme. Un standard sans compromis.",
      enterClub: "Entrer dans le Club",
      seeCapsule: "La capsule",
      clubKicker: "No Apologies Club",
      clubLine: "Créateurs et ambassadeurs.",
      seeAll: "Tout voir",
      capsule: "La capsule",
      pieces: "Les pièces",
      collections: "Collections",
      products: "produits",
      productOne: "produit",
      sortDefault: "Ordre boutique",
      sortPriceAsc: "Prix croissant",
      sortPriceDesc: "Prix décroissant",
      sortTitle: "Nom",
      choose: "Choisir",
      add: "Ajouter au panier",
      added: "Ajouté au panier",
      soldOut: "Épuisé",
      inStock: "En stock",
      qty: "Quantité",
      checkout: "Paiement",
      checkoutNote: "Le paiement se termine sur Fredjo.Paris. La commande arrive dans la boutique Shopify.",
      emptyCartTitle: "Panier",
      emptyCart: "Le panier attend une pièce.",
      emptyFavTitle: "Favoris",
      emptyFav: "Les pièces retenues restent ici.",
      emptySearch: "Aucune pièce ne correspond.",
      missingProduct: "Cette pièce n'est plus dans le catalogue.",
      loading: "Le catalogue arrive.",
      error: "Le catalogue est indisponible.",
      retry: "Réessayer",
      total: "Total",
      remove: "Retirer",
      quote: "A garment does not explain itself. It holds.",
      currencyNote: "Prix en euros.",
    },
    en: {
      htmlLang: "en",
      langSwitch: "FR",
      search: "Search",
      searchPlaceholder: "A piece, a cut, a cloth",
      close: "Close",
      back: "Back",
      home: "Home",
      catalogue: "Shop",
      favoris: "Saved",
      panier: "Bag",
      kicker: "Refined in Paris",
      heroTitle: "No Apologies",
      heroLede: "An oversized cut. A quiet presence. A standard without compromise.",
      enterClub: "Enter the Club",
      seeCapsule: "The capsule",
      clubKicker: "No Apologies Club",
      clubLine: "Creators and ambassadors.",
      seeAll: "See all",
      capsule: "The capsule",
      pieces: "The pieces",
      collections: "Collections",
      products: "products",
      productOne: "product",
      sortDefault: "Store order",
      sortPriceAsc: "Price, low to high",
      sortPriceDesc: "Price, high to low",
      sortTitle: "Name",
      choose: "Choose",
      add: "Add to bag",
      added: "Added to bag",
      soldOut: "Sold out",
      inStock: "In stock",
      qty: "Quantity",
      checkout: "Checkout",
      checkoutNote: "Payment finishes on Fredjo.Paris. The order lands in the Shopify store.",
      emptyCartTitle: "Bag",
      emptyCart: "The bag waits for a piece.",
      emptyFavTitle: "Saved",
      emptyFav: "Saved pieces stay here.",
      emptySearch: "No piece matches.",
      missingProduct: "This piece is no longer in the catalogue.",
      loading: "The catalogue is arriving.",
      error: "The catalogue is unavailable.",
      retry: "Retry",
      total: "Total",
      remove: "Remove",
      quote: "A garment does not explain itself. It holds.",
      currencyNote: "Prices in US dollars.",
    },
  };

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5V20H4v-8.5Z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    catalogue: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h6v6H5V5Zm8 0h6v6h-6V5ZM5 13h6v6H5v-6Zm8 0h6v6h-6v-6Z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    favoris: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19s-7-4.4-7-9.1A3.9 3.9 0 0 1 12 7a3.9 3.9 0 0 1 7 2.9C19 14.6 12 19 12 19Z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    panier: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9 8V7a3 3 0 0 1 6 0v1" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19s-7-4.4-7-9.1A3.9 3.9 0 0 1 12 7a3.9 3.9 0 0 1 7 2.9C19 14.6 12 19 12 19Z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    heartOn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19s-7-4.4-7-9.1A3.9 3.9 0 0 1 12 7a3.9 3.9 0 0 1 7 2.9C19 14.6 12 19 12 19Z" fill="currentColor"/></svg>',
  };

  const state = {
    lang: localStorage.getItem("fredjo.lang") || "fr",
    products: [],
    collections: [],
    collectionProducts: {},
    favorites: readJson("fredjo.favorites", []),
    cart: readJson("fredjo.cart", []),
    query: "",
    sort: "default",
    loading: true,
    error: "",
    selected: {},
    qty: 1,
    galleryIndex: 0,
  };

  const els = {
    main: document.getElementById("main"),
    back: document.getElementById("btn-back"),
    lang: document.getElementById("btn-lang"),
    searchBtn: document.getElementById("btn-search"),
    searchbar: document.getElementById("searchbar"),
    searchInput: document.getElementById("search-input"),
    searchClose: document.getElementById("btn-search-close"),
    bagCount: document.getElementById("bag-count"),
    tabbar: document.getElementById("tabbar"),
  };

  function t(key) {
    return I18N[state.lang][key];
  }

  function currency() {
    return state.lang === "fr" ? "EUR" : "USD";
  }

  function readJson(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      return value == null ? fallback : value;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function htmlToText(html) {
    const doc = new DOMParser().parseFromString(html || "", "text/html");
    return (doc.body.textContent || "").replace(/\s+/g, " ").trim();
  }

  function productCountLabel(count) {
    return `${count} ${count === 1 ? t("productOne") : t("products")}`;
  }

  function money(amount) {
    return new Intl.NumberFormat(state.lang === "fr" ? "fr-FR" : "en-US", {
      style: "currency",
      currency: currency(),
    }).format(Number(amount || 0));
  }

  function displayVendor(vendor) {
    const value = String(vendor || "").trim();
    if (!value || /myshopify\.com$/i.test(value)) return "FredJo";
    return value;
  }

  function imgUrl(src, width) {
    if (!src) return "";
    try {
      const url = new URL(src);
      url.searchParams.set("width", String(width || 800));
      return url.toString();
    } catch {
      return src;
    }
  }

  function productByHandle(handle) {
    return state.products.find((product) => product.handle === handle);
  }

  function minPrice(product) {
    return Math.min(...product.variants.map((variant) => Number(variant.price)));
  }

  function isAvailable(product) {
    return product.variants.some((variant) => variant.available);
  }

  function optionNames(product) {
    return (product.options || [])
      .map((option) => option.name)
      .filter((name) => name && name !== "Title");
  }

  function imageSrcKey(src) {
    return String(src || "").split("?")[0];
  }

  function galleryIndexForVariant(product, variant) {
    if (!product || !variant) return 0;
    const images = product.images || [];
    const byVariant = images.findIndex((image) => (image.variant_ids || []).includes(variant.id));
    if (byVariant >= 0) return byVariant;
    const featured = variant.featured_image && variant.featured_image.src;
    if (!featured) return 0;
    const key = imageSrcKey(featured);
    const bySrc = images.findIndex((image) => imageSrcKey(image.src) === key);
    return bySrc >= 0 ? bySrc : 0;
  }

  function isColorOption(name) {
    return /^(color|colour|couleur)$/i.test(String(name || "").trim());
  }

  function currentVariant(product) {
    const names = optionNames(product);
    if (!names.length) return product.variants[0];
    return product.variants.find((variant) =>
      names.every((name, index) => variant["option" + (index + 1)] === state.selected[name])
    );
  }

  function defaultSelection(product) {
    const selected = {};
    const firstAvailable = product.variants.find((variant) => variant.available) || product.variants[0];
    optionNames(product).forEach((name, index) => {
      selected[name] = firstAvailable["option" + (index + 1)];
    });
    return selected;
  }

  function cartCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function cartTotal() {
    return state.cart.reduce((sum, item) => sum + Number(item.price) * item.qty, 0);
  }

  function isFavorite(handle) {
    return state.favorites.includes(handle);
  }

  function toggleFavorite(handle) {
    state.favorites = isFavorite(handle)
      ? state.favorites.filter((item) => item !== handle)
      : state.favorites.concat(handle);
    writeJson("fredjo.favorites", state.favorites);
  }

  function addToCart(product, variant, qty) {
    const existing = state.cart.find((item) => item.variantId === variant.id);
    if (existing) existing.qty = Math.min(10, existing.qty + qty);
    else {
      state.cart.push({
        variantId: variant.id,
        handle: product.handle,
        title: product.title,
        variantTitle: variant.title === "Default Title" ? "" : variant.title,
        price: variant.price,
        image: (variant.featured_image && variant.featured_image.src) || (product.images[0] && product.images[0].src) || "",
        qty,
      });
    }
    writeJson("fredjo.cart", state.cart);
    updateChrome();
  }

  function setCartQty(variantId, qty) {
    state.cart = state.cart
      .map((item) => (item.variantId === variantId ? { ...item, qty } : item))
      .filter((item) => item.qty > 0);
    writeJson("fredjo.cart", state.cart);
    updateChrome();
  }

  function syncCartPrices() {
    state.cart = state.cart
      .map((item) => {
        const product = productByHandle(item.handle);
        const variant = product && product.variants.find((entry) => entry.id === item.variantId);
        if (!variant) return item;
        return {
          ...item,
          price: variant.price,
          title: product.title,
          variantTitle: variant.title === "Default Title" ? "" : variant.title,
          image: (variant.featured_image && variant.featured_image.src) || (product.images[0] && product.images[0].src) || item.image,
        };
      })
      .filter((item) => productByHandle(item.handle));
    writeJson("fredjo.cart", state.cart);
  }

  function checkoutUrl() {
    const parts = state.cart
      .filter((item) => Number.isInteger(item.variantId) && item.qty > 0)
      .map((item) => `${item.variantId}:${item.qty}`);
    return `${SHOP}/cart/${parts.join(",")}`;
  }

  function route() {
    const hash = location.hash.replace(/^#/, "") || "/";
    const parts = hash.split("/").filter(Boolean);
    if (!parts.length) return { name: "home" };
    if (parts[0] === "catalogue") return { name: "catalogue" };
    if (parts[0] === "favoris") return { name: "favoris" };
    if (parts[0] === "panier") return { name: "panier" };
    if (parts[0] === "collection" && parts[1]) return { name: "collection", handle: parts[1] };
    if (parts[0] === "product" && parts[1]) return { name: "product", handle: parts[1] };
    if (parts[0] === "search") return { name: "search" };
    return { name: "home" };
  }

  async function fetchJson(path) {
    const join = path.includes("?") ? "&" : "?";
    const response = await fetch(`${SHOP}${path}${join}currency=${currency()}`);
    if (!response.ok) throw new Error("catalog");
    return response.json();
  }

  function applyPack(pack) {
    state.products = pack.products || [];
    state.collections = pack.collections || [];
    const byHandle = Object.fromEntries(state.products.map((product) => [product.handle, product]));
    state.collectionProducts = {};
    Object.entries(pack.collectionProducts || {}).forEach(([handle, handles]) => {
      state.collectionProducts[handle] = (handles || []).map((item) => byHandle[item]).filter(Boolean);
    });
    syncCartPrices();
  }

  async function loadSnapshot() {
    const response = await fetch("./catalog.json");
    if (!response.ok) throw new Error("snapshot");
    const data = await response.json();
    const pack = data[currency()];
    if (!pack || !Array.isArray(pack.products) || !pack.products.length) throw new Error("snapshot");
    applyPack(pack);
  }

  async function loadCatalog() {
    state.loading = true;
    state.error = "";
    render();
    let snapshotOk = false;
    try {
      await loadSnapshot();
      snapshotOk = true;
      state.loading = false;
      render();
    } catch {
      snapshotOk = false;
    }
    try {
      const [productsPayload, collectionsPayload] = await Promise.all([
        fetchJson("/products.json?limit=250"),
        fetchJson("/collections.json?limit=50"),
      ]);
      state.products = productsPayload.products || [];
      state.collections = (collectionsPayload.collections || []).filter((collection) => collection.products_count > 0);
      if (!snapshotOk) state.collectionProducts = {};
      syncCartPrices();
      state.loading = false;
      state.error = "";
    } catch {
      state.loading = false;
      if (!state.products.length) state.error = t("error");
    }
    render();
  }

  async function loadCollection(handle) {
    try {
      const payload = await fetchJson(`/collections/${encodeURIComponent(handle)}/products.json?limit=250`);
      state.collectionProducts[handle] = payload.products || [];
      return state.collectionProducts[handle];
    } catch (error) {
      if (state.collectionProducts[handle]) return state.collectionProducts[handle];
      throw error;
    }
  }

  function filteredProducts(list) {
    const query = state.query.trim().toLowerCase();
    let products = list.slice();
    if (query) {
      products = products.filter((product) => {
        const hay = [product.title, product.vendor, product.product_type, (product.tags || []).join(" ")]
          .join(" ")
          .toLowerCase();
        return hay.includes(query);
      });
    }
    if (state.sort === "price-asc") products.sort((a, b) => minPrice(a) - minPrice(b));
    if (state.sort === "price-desc") products.sort((a, b) => minPrice(b) - minPrice(a));
    if (state.sort === "title") products.sort((a, b) => a.title.localeCompare(b.title, state.lang));
    return products;
  }

  function card(product) {
    const image = product.images[0] ? imgUrl(product.images[0].src, 700) : "";
    const fav = isFavorite(product.handle);
    return `
      <article class="card">
        <a href="#/product/${encodeURIComponent(product.handle)}">
          <div class="card__media">
            ${image ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(product.title)}" width="700" height="875" loading="lazy">` : ""}
            ${isAvailable(product) ? "" : `<span class="sold">${escapeHtml(t("soldOut"))}</span>`}
          </div>
          <h3>${escapeHtml(product.title)}</h3>
          <div class="price">${escapeHtml(money(minPrice(product)))}</div>
        </a>
        <button class="heart ${fav ? "is-on" : ""}" type="button" data-fav="${escapeHtml(product.handle)}" aria-label="${escapeHtml(t("favoris"))}">
          ${fav ? ICONS.heartOn : ICONS.heart}
        </button>
      </article>
    `;
  }

  function renderHome() {
    const heroProduct =
      productByHandle("fredjo-classic-hoodie") ||
      productByHandle("no-apologies-club-heavyweight-crewneck") ||
      state.products[0];
    const heroImage = heroProduct && heroProduct.images[0] ? imgUrl(heroProduct.images[0].src, 1400) : "";
    const nac = state.collections.find((collection) => collection.handle === "no-apologies-club");
    const capsule = state.products.filter((product) =>
      (product.tags || []).some((tag) => /no apologies club/i.test(tag))
    );
    const chips = FEATURED_COLLECTIONS.map((handle) => state.collections.find((collection) => collection.handle === handle))
      .filter(Boolean)
      .map(
        (collection) =>
          `<a class="chip" href="#/collection/${encodeURIComponent(collection.handle)}">${escapeHtml(collection.title)}</a>`
      )
      .join("");

    return `
      <section class="hero">
        ${heroImage ? `<img src="${escapeHtml(heroImage)}" alt="${escapeHtml(heroProduct.title)}" width="1400" height="1866">` : ""}
        <div class="hero__scrim"></div>
        <div class="hero__copy">
          <p class="kicker">${escapeHtml(t("kicker"))}</p>
          <h1>${escapeHtml(t("heroTitle"))}</h1>
          <p class="lede">${escapeHtml(t("heroLede"))}</p>
          <div class="hero__actions">
            <a class="btn" href="${CLUB}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("enterClub"))}</a>
            <a class="btn btn--ghost" href="#/collection/no-apologies-club">${escapeHtml(t("seeCapsule"))}</a>
          </div>
        </div>
      </section>
      <div class="chips">${chips}</div>
      <section class="section">
        <div class="section__head">
          <h2>${escapeHtml(t("capsule"))}</h2>
          <a class="section__link" href="#/collection/no-apologies-club">${escapeHtml(t("seeAll"))}</a>
        </div>
      </section>
      <div class="rail">${(capsule.length ? capsule : state.products).slice(0, 8).map(card).join("")}</div>
      <section class="section">
        <div class="section__head">
          <h2>${escapeHtml(t("pieces"))}</h2>
          <a class="section__link" href="#/catalogue">${escapeHtml(t("seeAll"))}</a>
        </div>
      </section>
      <div class="grid">${state.products.slice(0, 6).map(card).join("")}</div>
      <section class="club">
        <p class="kicker">${escapeHtml(t("clubKicker"))}</p>
        <p class="serif">${escapeHtml(t("clubLine"))}</p>
        <a class="btn" href="${CLUB}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("enterClub"))}</a>
      </section>
      <blockquote class="quote">
        <p>${escapeHtml(t("quote"))}</p>
        <span>—Fred</span>
      </blockquote>
      ${nac ? "" : ""}
    `;
  }

  function renderCatalogue(products, title, countLabel) {
    const items = filteredProducts(products);
    return `
      <div class="page-head">
        <h1 class="page-title">${escapeHtml(title)}</h1>
        <div class="meta">${escapeHtml(productCountLabel(items.length))}</div>
      </div>
      <div class="toolbar">
        <span class="meta">${escapeHtml(countLabel || t("currencyNote"))}</span>
        <select id="sort">
          <option value="default">${escapeHtml(t("sortDefault"))}</option>
          <option value="price-asc">${escapeHtml(t("sortPriceAsc"))}</option>
          <option value="price-desc">${escapeHtml(t("sortPriceDesc"))}</option>
          <option value="title">${escapeHtml(t("sortTitle"))}</option>
        </select>
      </div>
      ${
        items.length
          ? `<div class="grid">${items.map(card).join("")}</div>`
          : `<div class="empty"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(t("emptySearch"))}</p></div>`
      }
    `;
  }

  function renderProduct(product) {
    if (!state.selected._handle || state.selected._handle !== product.handle) {
      state.selected = { ...defaultSelection(product), _handle: product.handle };
      state.qty = 1;
      state.galleryIndex = galleryIndexForVariant(product, currentVariant(product) || product.variants[0]);
    }
    const variant = currentVariant(product) || product.variants[0];
    const images = product.images.length ? product.images : [{ src: "" }];
    const names = optionNames(product);
    const optionsHtml = names
      .map((name, index) => {
        const values = product.options[index].values || [];
        const pills = values
          .map((value) => {
            const active = state.selected[name] === value;
            return `<button class="pill ${active ? "is-active" : ""}" type="button" data-option="${escapeHtml(name)}" data-value="${escapeHtml(value)}">${escapeHtml(value)}</button>`;
          })
          .join("");
        return `<div class="option"><div class="option__label"><span>${escapeHtml(name)}</span><span>${escapeHtml(state.selected[name] || "")}</span></div><div class="pills">${pills}</div></div>`;
      })
      .join("");
    const description = htmlToText(product.body_html);
    const available = Boolean(variant && variant.available);

    return `
      <section class="product-gallery">
        <div class="product-gallery__track" id="gallery">
          ${images
            .map(
              (image, index) =>
                `<img src="${escapeHtml(imgUrl(image.src, 1200))}" alt="${escapeHtml(product.title)}" width="1200" height="1600" ${index ? 'loading="lazy"' : ""}>`
            )
            .join("")}
        </div>
        <div class="gallery-count">${state.galleryIndex + 1} / ${images.length}</div>
        <button class="heart ${isFavorite(product.handle) ? "is-on" : ""}" type="button" data-fav="${escapeHtml(product.handle)}" aria-label="${escapeHtml(t("favoris"))}">
          ${isFavorite(product.handle) ? ICONS.heartOn : ICONS.heart}
        </button>
      </section>
      <div class="product-body">
        <div class="vendor">${escapeHtml(displayVendor(product.vendor))}</div>
        <h1>${escapeHtml(product.title)}</h1>
        <div class="product-price">${escapeHtml(money(variant.price))}</div>
        ${optionsHtml}
        <div class="stock ${available ? "" : "is-out"}">${escapeHtml(available ? t("inStock") : t("soldOut"))}</div>
        ${description ? `<div class="copy">${escapeHtml(description)}</div>` : ""}
      </div>
      <div class="buybar">
        <div class="qty">
          <button type="button" data-qty="-1" aria-label="-">−</button>
          <span>${state.qty}</span>
          <button type="button" data-qty="1" aria-label="+">+</button>
        </div>
        <button class="btn btn--gold btn--block" type="button" id="add-to-cart" ${available ? "" : "disabled"}>
          ${escapeHtml(available ? `${t("add")} · ${money(variant.price)}` : t("soldOut"))}
        </button>
      </div>
    `;
  }

  function renderFavorites() {
    const products = state.favorites.map(productByHandle).filter(Boolean);
    if (!products.length) {
      return `<div class="empty"><h2>${escapeHtml(t("emptyFavTitle"))}</h2><p>${escapeHtml(t("emptyFav"))}</p><a class="btn" href="#/catalogue">${escapeHtml(t("catalogue"))}</a></div>`;
    }
    return `
      <div class="page-head">
        <h1 class="page-title">${escapeHtml(t("favoris"))}</h1>
        <div class="meta">${escapeHtml(productCountLabel(products.length))}</div>
      </div>
      <div class="grid">${products.map(card).join("")}</div>
    `;
  }

  function renderCart() {
    if (!state.cart.length) {
      return `<div class="empty"><h2>${escapeHtml(t("emptyCartTitle"))}</h2><p>${escapeHtml(t("emptyCart"))}</p><a class="btn" href="#/catalogue">${escapeHtml(t("catalogue"))}</a></div>`;
    }
    const lines = state.cart
      .map(
        (item) => `
        <article class="line">
          <a href="#/product/${encodeURIComponent(item.handle)}">
            <img src="${escapeHtml(imgUrl(item.image, 300))}" alt="${escapeHtml(item.title)}" width="84" height="105">
          </a>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <div class="line__meta">${escapeHtml(item.variantTitle || "")}</div>
            <div class="price">${escapeHtml(money(item.price))}</div>
            <div class="line__row">
              <div class="qty">
                <button type="button" data-cart-qty="${item.variantId}" data-delta="-1">−</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-qty="${item.variantId}" data-delta="1">+</button>
              </div>
              <button class="text-btn" type="button" data-remove="${item.variantId}">${escapeHtml(t("remove"))}</button>
            </div>
          </div>
        </article>`
      )
      .join("");
    return `
      <div class="page-head"><h1 class="page-title">${escapeHtml(t("panier"))}</h1></div>
      ${lines}
      <div class="summary">
        <div class="summary__row"><span>${escapeHtml(t("total"))}</span><strong class="price">${escapeHtml(money(cartTotal()))}</strong></div>
        <p class="note">${escapeHtml(t("checkoutNote"))}</p>
        <a class="btn btn--gold btn--block" id="checkout" href="${escapeHtml(checkoutUrl())}">${escapeHtml(t("checkout"))}</a>
      </div>
    `;
  }

  function renderStatus() {
    if (state.loading) {
      return `<div class="status"><h2>FredJo</h2><p>${escapeHtml(t("loading"))}</p></div>`;
    }
    if (state.error) {
      return `<div class="status"><h2>FredJo</h2><p>${escapeHtml(state.error)}</p><button class="btn" type="button" id="retry">${escapeHtml(t("retry"))}</button></div>`;
    }
    return "";
  }

  function updateChrome() {
    const current = route();
    document.documentElement.lang = t("htmlLang");
    els.lang.textContent = t("langSwitch");
    els.searchBtn.setAttribute("aria-label", t("search"));
    els.searchInput.placeholder = t("searchPlaceholder");
    els.searchClose.textContent = t("close");
    els.back.classList.toggle("is-invisible", current.name === "home");
    els.back.setAttribute("aria-label", t("back"));
    document.getElementById("btn-bag").setAttribute("aria-label", t("panier"));
    const count = cartCount();
    els.bagCount.hidden = count === 0;
    els.bagCount.textContent = String(count);
    [...els.tabbar.querySelectorAll("a")].forEach((link) => {
      const tab = link.dataset.tab;
      link.innerHTML = `${ICONS[tab]}<span>${escapeHtml(t(tab))}</span>`;
      const active =
        (tab === "home" && current.name === "home") ||
        (tab === "catalogue" && (current.name === "catalogue" || current.name === "collection" || current.name === "search")) ||
        (tab === "favoris" && current.name === "favoris") ||
        (tab === "panier" && current.name === "panier");
      link.classList.toggle("is-active", active);
    });
  }

  async function render() {
    updateChrome();
    const current = route();
    const status = renderStatus();
    if (status) {
      els.main.innerHTML = status;
      return;
    }

    if (current.name === "home") els.main.innerHTML = renderHome();
    else if (current.name === "catalogue" || current.name === "search") {
      els.main.innerHTML = renderCatalogue(state.products, t("catalogue"));
    } else if (current.name === "favoris") els.main.innerHTML = renderFavorites();
    else if (current.name === "panier") els.main.innerHTML = renderCart();
    else if (current.name === "product") {
      const product = productByHandle(current.handle);
      els.main.innerHTML = product
        ? renderProduct(product)
        : `<div class="empty"><h2>FredJo</h2><p>${escapeHtml(t("missingProduct"))}</p></div>`;
    } else if (current.name === "collection") {
      els.main.innerHTML = `<div class="status"><h2>FredJo</h2><p>${escapeHtml(t("loading"))}</p></div>`;
      try {
        const products = await loadCollection(current.handle);
        const collection = state.collections.find((item) => item.handle === current.handle);
        els.main.innerHTML = renderCatalogue(products, collection ? collection.title : t("catalogue"));
      } catch {
        els.main.innerHTML = `<div class="status"><h2>FredJo</h2><p>${escapeHtml(t("error"))}</p></div>`;
      }
    }

    const sort = document.getElementById("sort");
    if (sort) sort.value = state.sort;
    const gallery = document.getElementById("gallery");
    if (gallery) {
      gallery.scrollLeft = state.galleryIndex * gallery.clientWidth;
      gallery.addEventListener("scroll", () => {
        const index = Math.round(gallery.scrollLeft / gallery.clientWidth);
        if (index !== state.galleryIndex) {
          state.galleryIndex = index;
          const count = document.querySelector(".gallery-count");
          if (count) count.textContent = `${index + 1} / ${gallery.children.length}`;
        }
      });
    }
  }

  function toast(message) {
    document.querySelector(".toast")?.remove();
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 1800);
  }

  function openSearch(open) {
    els.searchbar.hidden = !open;
    if (open) {
      els.searchInput.focus();
    } else if (route().name === "search") {
      state.query = "";
      location.hash = "#/catalogue";
    }
  }

  document.body.addEventListener("click", (event) => {
    const fav = event.target.closest("[data-fav]");
    if (fav) {
      event.preventDefault();
      toggleFavorite(fav.dataset.fav);
      render();
      return;
    }
    const option = event.target.closest("[data-option]");
    if (option) {
      state.selected[option.dataset.option] = option.dataset.value;
      if (isColorOption(option.dataset.option)) {
        const product = productByHandle(route().handle);
        const variant = product && currentVariant(product);
        state.galleryIndex = galleryIndexForVariant(product, variant);
      }
      render();
      return;
    }
    const qtyBtn = event.target.closest("[data-qty]");
    if (qtyBtn) {
      state.qty = Math.min(10, Math.max(1, state.qty + Number(qtyBtn.dataset.qty)));
      render();
      return;
    }
    const cartQty = event.target.closest("[data-cart-qty]");
    if (cartQty) {
      const item = state.cart.find((entry) => String(entry.variantId) === cartQty.dataset.cartQty);
      if (item) setCartQty(item.variantId, Math.min(10, item.qty + Number(cartQty.dataset.delta)));
      render();
      return;
    }
    const remove = event.target.closest("[data-remove]");
    if (remove) {
      setCartQty(Number(remove.dataset.remove), 0);
      render();
      return;
    }
    if (event.target.id === "add-to-cart") {
      const product = productByHandle(route().handle);
      const variant = product && currentVariant(product);
      if (product && variant && variant.available) {
        addToCart(product, variant, state.qty);
        toast(t("added"));
      }
      return;
    }
    if (event.target.id === "retry") loadCatalog();
  });

  document.body.addEventListener("change", (event) => {
    if (event.target.id === "sort") {
      state.sort = event.target.value;
      render();
    }
  });

  els.back.addEventListener("click", () => {
    if (history.length > 1) history.back();
    else location.hash = "#/";
  });
  els.lang.addEventListener("click", () => {
    state.lang = state.lang === "fr" ? "en" : "fr";
    localStorage.setItem("fredjo.lang", state.lang);
    state.collectionProducts = {};
    loadCatalog();
  });
  els.searchBtn.addEventListener("click", () => openSearch(els.searchbar.hidden));
  els.searchClose.addEventListener("click", () => openSearch(false));
  document.getElementById("btn-bag").addEventListener("click", () => {
    location.hash = "#/panier";
  });
  els.searchInput.addEventListener("input", () => {
    state.query = els.searchInput.value;
    if (route().name !== "search" && route().name !== "catalogue" && route().name !== "collection") {
      location.hash = "#/search";
    } else {
      render();
    }
  });

  window.addEventListener("hashchange", () => {
    window.scrollTo(0, 0);
    render();
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  loadCatalog();
})();
