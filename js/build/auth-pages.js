(() => {
  // js/storage.js
  var KEYS = Object.freeze({
    cart: "lamsa-cart",
    wishlist: "lamsa-wishlist",
    coupon: "lamsa-coupon",
    users: "lamsa-users",
    session: "lamsa-session",
    orders: "lamsa-orders",
    db: "lamsa-db",
    signal: "lamsa-data",
    theme: "lamsa-theme",
    sidebar: "lamsa-sidebar"
  });
  function read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }
  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("lamsa:change", { detail: { key } }));
  }
  function remove(key) {
    localStorage.removeItem(key);
    window.dispatchEvent(new CustomEvent("lamsa:change", { detail: { key } }));
  }

  // js/data/store.js
  var cache = /* @__PURE__ */ new Map();
  var simulate = new URLSearchParams(location.search).get("simulate");
  window.addEventListener("storage", (e) => {
    if (e.key !== KEYS.signal || !e.newValue) return;
    const { resource } = JSON.parse(e.newValue);
    cache.delete(resource);
    window.dispatchEvent(new CustomEvent("lamsa:data", { detail: { resource, remote: true } }));
  });

  // js/config.js
  var ORDER_STATUSES = Object.freeze({
    pending: { label: "\u0642\u064A\u062F \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631", en: "Pending", icon: "clock" },
    processing: { label: "\u0642\u064A\u062F \u0627\u0644\u062A\u062C\u0647\u064A\u0632", en: "Processing", icon: "box" },
    delivered: { label: "\u062A\u0645 \u0627\u0644\u062A\u0648\u0635\u064A\u0644", en: "Delivered", icon: "check" },
    cancelled: { label: "\u0645\u0644\u063A\u0649", en: "Cancelled", icon: "close" }
  });
  var STOCK_STATUSES = Object.freeze({
    in: { label: "\u0645\u062A\u0648\u0641\u0631", icon: "check" },
    low: { label: "\u0645\u062E\u0632\u0648\u0646 \u0645\u0646\u062E\u0641\u0636", icon: "alert" },
    out: { label: "\u0646\u0641\u062F\u062A \u0627\u0644\u0643\u0645\u064A\u0629", icon: "close" },
    off: { label: "\u0627\u0644\u0628\u064A\u0639 \u0645\u0648\u0642\u0648\u0641", icon: "pause" }
  });

  // js/cart.js
  var MAX_QTY = 99;
  var SHIPPING = Object.freeze({ fee: 20, freeFrom: 300 });
  var COUPONS = Object.freeze({
    LAMSA10: { type: "percent", value: 10, label: "\u062E\u0635\u0645 10% \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628" },
    WELCOME50: { type: "fixed", value: 50, min: 200, label: "\u062E\u0635\u0645 50 \u20AA \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0645\u0646 200 \u20AA" }
  });
  function getCart() {
    const saved = read(KEYS.cart, []);
    return Array.isArray(saved) ? saved.filter((i) => Number.isInteger(i?.id) && Number.isInteger(i?.qty) && i.qty > 0).map((i) => ({ id: i.id, qty: Math.min(i.qty, MAX_QTY) })) : [];
  }
  var cartCount = () => getCart().reduce((sum, i) => sum + i.qty, 0);

  // js/wishlist.js
  function getWishlist() {
    const saved = read(KEYS.wishlist, []);
    return Array.isArray(saved) ? saved.filter(Number.isInteger) : [];
  }

  // js/theme.js
  var ICON = (body) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  var SUN = ICON('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>');
  var MOON = ICON('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>');
  var current = () => document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  function paint(button) {
    const dark = current() === "dark";
    button.innerHTML = dark ? SUN : MOON;
    button.setAttribute("aria-pressed", String(dark));
    button.setAttribute("aria-label", "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646");
    button.title = dark ? "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0641\u0627\u062A\u062D" : "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646";
  }
  function bindThemeToggle(button) {
    paint(button);
    button.addEventListener("click", () => {
      const next2 = current() === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next2;
      write(KEYS.theme, next2);
      paint(button);
    });
    window.addEventListener("storage", (e) => {
      if (e.key !== KEYS.theme) return;
      document.documentElement.dataset.theme = read(KEYS.theme, "light");
      paint(button);
    });
  }

  // js/auth.js
  var normalizeEmail = (email) => email.trim().toLowerCase();
  async function hashPassword(password, salt) {
    const bytes = new TextEncoder().encode(`${salt}:${password}`);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  var getUsers = () => {
    const users = read(KEYS.users, []);
    return Array.isArray(users) ? users : [];
  };
  var publicUser = ({ name, email }) => ({ name, email });
  async function register({ name, email, password }) {
    const users = getUsers();
    const cleanEmail = normalizeEmail(email);
    if (users.some((u) => u.email === cleanEmail)) throw new Error("\u0647\u0630\u0627 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0645\u0633\u062C\u0651\u0644 \u0645\u0633\u0628\u0642\u064B\u0627\u060C \u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 \u0630\u0644\u0643");
    const salt = crypto.randomUUID();
    const user = { name: name.trim(), email: cleanEmail, salt, hash: await hashPassword(password, salt), createdAt: (/* @__PURE__ */ new Date()).toISOString() };
    write(KEYS.users, [...users, user]);
    write(KEYS.session, { email: cleanEmail });
    return publicUser(user);
  }
  async function login({ email, password }) {
    const user = getUsers().find((u) => u.email === normalizeEmail(email));
    if (!user || await hashPassword(password, user.salt) !== user.hash) {
      throw new Error("\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0623\u0648 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629");
    }
    write(KEYS.session, { email: user.email });
    return publicUser(user);
  }
  var DEMO_ADMIN = Object.freeze({ name: "\u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u062A\u062C\u0631", email: "admin@lamsa.example" });
  function loginDemoAdmin() {
    const users = getUsers();
    if (!users.some((u) => u.email === DEMO_ADMIN.email)) {
      write(KEYS.users, [...users, { ...DEMO_ADMIN, salt: crypto.randomUUID(), hash: "", createdAt: (/* @__PURE__ */ new Date()).toISOString() }]);
    }
    write(KEYS.session, { email: DEMO_ADMIN.email });
    return { ...DEMO_ADMIN };
  }
  function currentUser() {
    const session = read(KEYS.session, null);
    const user = session && getUsers().find((u) => u.email === session.email);
    return user ? publicUser(user) : null;
  }
  var logout = () => remove(KEYS.session);
  function safeNext(fallback = "index.html") {
    const next2 = new URLSearchParams(location.search).get("next") || "";
    return /^[a-z-]+\.html(\?[\w=&%-]*)?$/i.test(next2) ? next2 : fallback;
  }

  // js/ui.js
  var $ = (selector, root = document) => root.querySelector(selector);
  var ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var escapeHtml = (text) => String(text ?? "").replace(/[&<>"']/g, (c) => ENTITIES[c]);
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName !== "IMG" || img.dataset.fallback) return;
    img.dataset.fallback = "true";
    img.src = "images/logo.svg";
  }, true);
  var svg = (body) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  var ICONS = {
    cart: svg('<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>'),
    heart: svg('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>'),
    user: svg('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
    logout: svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
    menu: svg('<path d="M3 6h18M3 12h18M3 18h18"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
    arrow: svg('<path d="M19 12H5M12 19l-7-7 7-7"/>'),
    trash: svg('<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>'),
    check: svg('<path d="M20 6 9 17l-5-5"/>'),
    alert: svg('<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>'),
    tag: svg('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>')
  };
  function toast(message, { type = "success", link } = {}) {
    const host = $("dialog[open]") ?? document.body;
    let box = $(":scope > .toasts", host);
    if (!box) {
      box = document.createElement("div");
      box.className = "toasts";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      host.append(box);
    }
    const el = document.createElement("div");
    el.className = `toast toast-${type}`;
    el.innerHTML = type === "error" ? ICONS.alert : ICONS.check;
    el.append(document.createTextNode(message));
    if (link) {
      const a = document.createElement("a");
      a.href = link.href;
      a.textContent = link.label;
      el.append(a);
    }
    box.append(el);
    setTimeout(() => {
      el.classList.add("leaving");
      setTimeout(() => el.remove(), 200);
    }, 3500);
  }
  var NAV = [
    { href: "index.html", label: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", page: "home" },
    { href: "products.html", label: "\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A", page: "products" },
    { href: "wishlist.html", label: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629", page: "wishlist" },
    { href: "cart.html", label: "\u0627\u0644\u0633\u0644\u0629", page: "cart" },
    { href: "contact.html", label: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627", page: "contact" }
  ];
  var ACTIVE = { product: "products", checkout: "cart" };
  function accountHtml() {
    const user = currentUser();
    if (!user) return `<a href="login.html" class="btn btn-outline btn-sm">${ICONS.user}<span class="hide-sm">\u062F\u062E\u0648\u0644</span></a>`;
    return `<span class="hello"><span class="hide-sm">\u0645\u0631\u062D\u0628\u064B\u0627\u060C </span><b>${escapeHtml(user.name.split(" ")[0])}</b></span>
    <button type="button" class="icon-btn" data-logout aria-label="\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C" title="\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C">${ICONS.logout}</button>`;
  }
  function updateCounts() {
    const counts = { cart: cartCount(), wishlist: getWishlist().length };
    for (const [name, count] of Object.entries(counts)) {
      const badge = $(`[data-count-${name}]`);
      badge.textContent = count > 99 ? "99+" : count;
      badge.hidden = count === 0;
    }
    $("[data-cart-link]").setAttribute("aria-label", `\u0633\u0644\u0629 \u0627\u0644\u062A\u0633\u0648\u0642: ${counts.cart} \u0642\u0637\u0639\u0629`);
    $("[data-wish-link]").setAttribute("aria-label", `\u0627\u0644\u0645\u0641\u0636\u0644\u0629: ${counts.wishlist} \u0645\u0646\u062A\u062C`);
  }
  function renderLayout(page2) {
    const active = ACTIVE[page2] ?? page2;
    const links = NAV.map((l) => `<li><a href="${l.href}"${l.page === active ? ' aria-current="page"' : ""}>${l.label}</a></li>`).join("");
    $("[data-header]").outerHTML = `
    <a href="#main" class="skip-link">\u062A\u062E\u0637\u064E\u0651 \u0625\u0644\u0649 \u0627\u0644\u0645\u062D\u062A\u0648\u0649</a>
    <header class="site-header">
      <div class="container header-row">
        <a href="index.html" class="brand">
          <img src="images/logo.svg" alt="" width="64" height="64">
          <span><span class="brand-name">\u0644\u0645\u0633\u0629</span><span class="brand-tag">\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0648\u0633\u0627\u0639\u0627\u062A \u0648\u0646\u0638\u0627\u0631\u0627\u062A</span></span>
        </a>
        <nav class="nav" id="main-nav" aria-label="\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"><ul>${links}</ul></nav>
        <div class="header-actions">
          <div class="account" data-account>${accountHtml()}</div>
          <button type="button" class="icon-btn" data-theme-toggle></button>
          <a href="wishlist.html" class="icon-btn" data-wish-link>${ICONS.heart}<span class="count" data-count-wishlist hidden></span></a>
          <a href="cart.html" class="icon-btn" data-cart-link>${ICONS.cart}<span class="count" data-count-cart hidden></span></a>
          <button type="button" class="icon-btn menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="\u0641\u062A\u062D \u0627\u0644\u0642\u0627\u0626\u0645\u0629">${ICONS.menu}</button>
        </div>
      </div>
    </header>`;
    $("[data-footer]").outerHTML = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-about">
          <img src="images/logo.svg" alt="" width="64" height="64" loading="lazy">
          <p>\u0644\u0645\u0633\u0629: \u0645\u0646\u0635\u0629 \u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0645\u062E\u062A\u0627\u0631\u0629 \u0628\u0639\u0646\u0627\u064A\u0629 \u2014 \u0642\u0644\u0627\u0626\u062F \u0648\u0623\u0633\u0627\u0648\u0631 \u0648\u062E\u0648\u0627\u062A\u0645 \u0648\u0633\u0627\u0639\u0627\u062A \u0648\u0646\u0638\u0627\u0631\u0627\u062A \u0628\u062C\u0648\u062F\u0629 \u0645\u0636\u0645\u0648\u0646\u0629 \u0648\u062A\u0648\u0635\u064A\u0644 \u0633\u0631\u064A\u0639.</p>
        </div>
        <div><h3>\u0631\u0648\u0627\u0628\u0637 \u0633\u0631\u064A\u0639\u0629</h3><ul>${links}</ul></div>
        <div><h3>\u062D\u0633\u0627\u0628\u064A</h3><ul>
          <li><a href="login.html">\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644</a></li>
          <li><a href="register.html">\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628</a></li>
          <li><a href="checkout.html">\u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628</a></li>
          <li><a href="admin.html">\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645</a></li>
        </ul></div>
        <div><h3>\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627</h3><ul>
          <li><a href="tel:+970599000000" dir="ltr">+970 599 000 000</a></li>
          <li><a href="mailto:hello@lamsa.store">hello@lamsa.store</a></li>
          <li>\u063A\u0632\u0629 \u2014 \u0641\u0644\u0633\u0637\u064A\u0646</li>
        </ul></div>
      </div>
      <p class="footer-copy">\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} \u0644\u0645\u0633\u0629 \u0644\u0644\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A. \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629.</p>
    </footer>`;
    bindThemeToggle($("[data-theme-toggle]"));
    const menuBtn = $(".menu-btn");
    menuBtn.addEventListener("click", () => {
      const open = $("#main-nav").classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629" : "\u0641\u062A\u062D \u0627\u0644\u0642\u0627\u0626\u0645\u0629");
    });
    $("[data-account]").addEventListener("click", (e) => {
      if (!e.target.closest("[data-logout]")) return;
      logout();
      toast("\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C \u0628\u0646\u062C\u0627\u062D");
      if (document.body.dataset.auth === "required") location.href = "index.html";
      else $("[data-account]").innerHTML = accountHtml();
    });
    updateCounts();
    window.addEventListener("lamsa:change", updateCounts);
    window.addEventListener("storage", (e) => {
      if (!Object.values(KEYS).includes(e.key)) return;
      updateCounts();
      $("[data-account]").innerHTML = accountHtml();
    });
  }

  // js/forms.js
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var rules = {
    required: (message) => (v) => v.trim() ? "" : message,
    minLength: (n, message) => (v) => v.trim().length >= n ? "" : message,
    name: (v) => v.trim().length >= 3 ? "" : "\u0627\u0643\u062A\u0628 \u0627\u0644\u0627\u0633\u0645 (3 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)",
    email: (v) => EMAIL.test(v.trim()) ? "" : "\u0627\u0643\u062A\u0628 \u0628\u0631\u064A\u062F\u064B\u0627 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627 \u0645\u062B\u0644 name@mail.com",
    phone: (v) => /^(\+?97[02]|0)5\d{8}$/.test(v.replace(/[\s-]/g, "")) ? "" : "\u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u062C\u0648\u0627\u0644 \u0635\u062D\u064A\u062D\u064B\u0627 \u0645\u062B\u0644 0599123456",
    password: (v) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) ? "" : "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631: 8 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0648\u062A\u062D\u062A\u0648\u064A \u062D\u0631\u0641\u064B\u0627 \u0625\u0646\u062C\u0644\u064A\u0632\u064A\u064B\u0627 \u0648\u0631\u0642\u0645\u064B\u0627",
    card: (v) => {
      const digits = v.replace(/\s/g, "");
      if (!/^\d{16}$/.test(digits)) return "\u0631\u0642\u0645 \u0627\u0644\u0628\u0637\u0627\u0642\u0629 16 \u0631\u0642\u0645\u064B\u0627";
      const sum = [...digits].reverse().reduce((s, d, i) => {
        let n = Number(d);
        if (i % 2) n = n * 2 > 9 ? n * 2 - 9 : n * 2;
        return s + n;
      }, 0);
      return sum % 10 === 0 ? "" : "\u0631\u0642\u0645 \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D";
    },
    expiry: (v) => {
      const m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v.trim());
      if (!m) return "\u0627\u0644\u0635\u064A\u063A\u0629 MM/YY";
      const end = new Date(2e3 + Number(m[2]), Number(m[1]));
      return end > /* @__PURE__ */ new Date() ? "" : "\u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0645\u0646\u062A\u0647\u064A\u0629";
    },
    cvv: (v) => /^\d{3}$/.test(v.trim()) ? "" : "3 \u0623\u0631\u0642\u0627\u0645"
  };
  function bindForm(form, schema, onValid) {
    const errorBox = form.querySelector("[data-form-error]");
    function check(field) {
      const message = field.matches(":disabled") ? "" : schema[field.name](field.value, form);
      field.setAttribute("aria-invalid", String(Boolean(message)));
      const slot = form.querySelector(`#${field.id}-error`);
      if (slot) slot.textContent = message;
      return !message;
    }
    form.addEventListener("focusout", (e) => {
      if (schema[e.target.name] && e.target.value) check(e.target);
    });
    form.addEventListener("input", (e) => {
      if (schema[e.target.name] && e.target.getAttribute("aria-invalid") === "true") check(e.target);
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (errorBox) errorBox.hidden = true;
      const fields = Object.keys(schema).map((name) => form.elements[name]).filter(Boolean);
      const invalid = fields.filter((f) => !check(f));
      if (invalid.length) {
        invalid[0].focus();
        return;
      }
      const submit = form.querySelector('[type="submit"]');
      submit.disabled = true;
      try {
        await onValid(Object.fromEntries(new FormData(form)));
      } catch (error) {
        if (!errorBox) throw error;
        errorBox.textContent = error.message;
        errorBox.hidden = false;
      } finally {
        submit.disabled = false;
      }
    });
  }

  // js/pages/auth-pages.js
  var page = document.body.dataset.page;
  renderLayout(page);
  var next = safeNext();
  if (currentUser()) location.replace(next);
  document.querySelectorAll("[data-keep-next]").forEach((a) => {
    const n = new URLSearchParams(location.search).get("next");
    if (n) a.setAttribute("href", `${a.getAttribute("href")}?next=${encodeURIComponent(n)}`);
  });
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle-password]");
    if (!btn) return;
    const input = $(`#${btn.dataset.togglePassword}`);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.textContent = show ? "\u0625\u062E\u0641\u0627\u0621" : "\u0625\u0638\u0647\u0627\u0631";
    btn.setAttribute("aria-pressed", String(show));
  });
  function goNext(message) {
    toast(message);
    setTimeout(() => location.assign(next), 700);
  }
  if (page === "login") {
    $("[data-demo-admin]").addEventListener("click", () => {
      loginDemoAdmin();
      location.assign(safeNext("admin.html"));
    });
    bindForm($("[data-login]"), {
      email: rules.email,
      password: rules.required("\u0627\u0643\u062A\u0628 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631")
    }, async (data) => {
      const user = await login(data);
      goNext(`\u0623\u0647\u0644\u064B\u0627 \u0628\u0639\u0648\u062F\u062A\u0643 \u064A\u0627 ${user.name.split(" ")[0]}`);
    });
  }
  if (page === "register") {
    bindForm($("[data-register]"), {
      name: rules.name,
      email: rules.email,
      password: rules.password,
      confirm: (v, form) => v && v === form.elements.password.value ? "" : "\u0643\u0644\u0645\u062A\u0627 \u0627\u0644\u0645\u0631\u0648\u0631 \u063A\u064A\u0631 \u0645\u062A\u0637\u0627\u0628\u0642\u062A\u064A\u0646",
      terms: (_, form) => form.elements.terms.checked ? "" : "\u064A\u062C\u0628 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629 \u0639\u0644\u0649 \u0627\u0644\u0634\u0631\u0648\u0637"
    }, async (data) => {
      const user = await register(data);
      goNext(`\u062A\u0645 \u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628\u0643 \u0628\u0646\u062C\u0627\u062D\u060C \u0645\u0631\u062D\u0628\u064B\u0627 ${user.name.split(" ")[0]}`);
    });
  }
})();
