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

  // js/data/rest-source.js
  async function request(path, { method = "GET", body } = {}) {
    let response;
    try {
      response = await fetch(`api/${path}`, {
        method,
        headers: body ? { "Content-Type": "application/json" } : void 0,
        body: body ? JSON.stringify(body) : void 0
      });
    } catch {
      throw new Error("\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u062E\u0627\u062F\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A. \u062A\u0623\u0643\u062F \u0645\u0646 \u062A\u0634\u063A\u064A\u0644\u0647 \u0628\u0627\u0644\u0623\u0645\u0631 npm start");
    }
    if (!response.ok) throw new Error(`\u062A\u0639\u0630\u0651\u0631 \u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u0639\u0645\u0644\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u062E\u0627\u062F\u0645 (\u0631\u0645\u0632 ${response.status})`);
    return response.json();
  }
  var item = (resource, id) => `${resource}/${encodeURIComponent(id)}`;
  var restSource = {
    mode: "server",
    list: (resource) => request(resource),
    create: (resource, data) => request(resource, { method: "POST", body: data }),
    update: (resource, id, patch) => request(item(resource, id), { method: "PATCH", body: patch }),
    remove: async (resource, id) => {
      await request(item(resource, id), { method: "DELETE" });
    }
  };

  // data/db.json
  var db_default = {
    categories: [
      {
        id: "necklaces",
        name: "\u0627\u0644\u0642\u0644\u0627\u0626\u062F",
        note: "\u0644\u0624\u0644\u0624 \u0648\u0641\u0636\u0629 \u0648\u0623\u062D\u062C\u0627\u0631"
      },
      {
        id: "bracelets",
        name: "\u0627\u0644\u0623\u0633\u0627\u0648\u0631",
        note: "\u0641\u0636\u0629 \u0648\u062E\u0631\u0632"
      },
      {
        id: "rings",
        name: "\u0627\u0644\u062E\u0648\u0627\u062A\u0645",
        note: "\u0630\u0647\u0628 \u0648\u0641\u0636\u0629 \u0648\u0623\u0644\u0645\u0627\u0633"
      },
      {
        id: "earrings",
        name: "\u0627\u0644\u0623\u0642\u0631\u0627\u0637",
        note: "\u0645\u062A\u062F\u0644\u064A\u0629 \u0648\u0623\u0637\u0642\u0645"
      },
      {
        id: "watches",
        name: "\u0627\u0644\u0633\u0627\u0639\u0627\u062A",
        note: "\u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629 \u0648\u0630\u0643\u064A\u0629"
      },
      {
        id: "sunglasses",
        name: "\u0627\u0644\u0646\u0638\u0627\u0631\u0627\u062A \u0627\u0644\u0634\u0645\u0633\u064A\u0629",
        note: "\u062D\u0645\u0627\u064A\u0629 \u0628\u0623\u0646\u0627\u0642\u0629"
      }
    ],
    products: [
      {
        id: 1,
        name: "\u0642\u0644\u0627\u062F\u0629 \u0628\u0623\u062D\u062C\u0627\u0631 \u0643\u0631\u064A\u0645\u0629 \u0645\u0644\u0648\u0651\u0646\u0629",
        category: "necklaces",
        price: 390,
        badge: "\u0627\u0644\u0623\u0643\u062B\u0631 \u0637\u0644\u0628\u064B\u0627",
        image: "images/products/p1.jpg",
        material: "\u0641\u0636\u0629 \u0639\u064A\u0627\u0631 925 \u0648\u0623\u062D\u062C\u0627\u0631 \u0645\u0644\u0648\u0651\u0646\u0629",
        warranty: "\u0633\u0646\u0629",
        description: "\u0642\u0644\u0627\u062F\u0629 \u0631\u0627\u0642\u064A\u0629 \u0628\u0633\u0644\u0633\u0644\u0629 \u0631\u0641\u064A\u0639\u0629 \u0648\u062A\u062F\u0631\u0651\u062C \u0645\u0646 \u0627\u0644\u0623\u062D\u062C\u0627\u0631 \u0627\u0644\u0645\u0644\u0648\u0651\u0646\u0629\u060C \u062A\u0645\u0646\u062D \u0625\u0637\u0644\u0627\u0644\u0629 \u0627\u0644\u0645\u0633\u0627\u0621 \u0644\u0645\u0633\u0629 \u0641\u062E\u0645\u0629 \u062F\u0648\u0646 \u0645\u0628\u0627\u0644\u063A\u0629.",
        quantity: 14,
        available: true
      },
      {
        id: 2,
        name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0628\u064A\u0639\u064A",
        category: "necklaces",
        price: 520,
        image: "images/products/p2.jpg",
        material: "\u0644\u0624\u0644\u0624 \u0645\u064A\u0627\u0647 \u0639\u0630\u0628\u0629",
        warranty: "\u0633\u0646\u0629",
        description: "\u0639\u0642\u062F \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0645\u0646 \u062D\u0628\u0627\u062A \u0627\u0644\u0644\u0624\u0644\u0624 \u0627\u0644\u0645\u062A\u0646\u0627\u0633\u0642\u0629 \u0628\u0642\u0641\u0644 \u0641\u0636\u064A\u060C \u0642\u0637\u0639\u0629 \u062E\u0627\u0644\u062F\u0629 \u062A\u0646\u0627\u0633\u0628 \u0643\u0644 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0627\u062A.",
        quantity: 8,
        available: true
      },
      {
        id: 3,
        name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0648\u064A\u0644",
        category: "necklaces",
        price: 610,
        badge: "\u062C\u062F\u064A\u062F",
        image: "images/products/p3.jpg",
        material: "\u0644\u0624\u0644\u0624 \u0645\u064A\u0627\u0647 \u0639\u0630\u0628\u0629",
        warranty: "\u0633\u0646\u0629",
        description: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0628\u0637\u0648\u0644 \u0645\u0632\u062F\u0648\u062C \u064A\u0645\u0643\u0646 \u0627\u0631\u062A\u062F\u0627\u0624\u0647 \u0644\u0641\u0629 \u0648\u0627\u062D\u062F\u0629 \u0623\u0648 \u0644\u0641\u0651\u062A\u064A\u0646 \u062D\u0633\u0628 \u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629.",
        quantity: 3,
        available: true
      },
      {
        id: 4,
        name: "\u0642\u0644\u0627\u062F\u0629 \u0641\u0636\u0629 \u0628\u062D\u062C\u0631 \u0627\u0644\u0639\u0642\u064A\u0642",
        category: "necklaces",
        price: 240,
        image: "images/products/p4.jpg",
        material: "\u0641\u0636\u0629 \u0645\u0637\u0631\u0648\u0642\u0629 \u0648\u0639\u0642\u064A\u0642 \u0623\u062D\u0645\u0631",
        warranty: "6 \u0623\u0634\u0647\u0631",
        description: "\u0642\u0644\u0627\u062F\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0647\u0646\u062F\u0633\u064A \u0645\u0646 \u0627\u0644\u0641\u0636\u0629 \u0627\u0644\u0645\u0637\u0631\u0648\u0642\u0629 \u064A\u062A\u0648\u0633\u0637\u0647\u0627 \u062D\u062C\u0631 \u0639\u0642\u064A\u0642 \u0623\u062D\u0645\u0631 \u0645\u0635\u0642\u0648\u0644.",
        quantity: 17,
        available: true
      },
      {
        id: 5,
        name: "\u0633\u0648\u0627\u0631 \u0641\u0636\u0629 \u0645\u0637\u0631\u0648\u0642",
        category: "bracelets",
        price: 210,
        image: "images/products/p5.jpg",
        material: "\u0641\u0636\u0629 \u0639\u064A\u0627\u0631 925",
        warranty: "6 \u0623\u0634\u0647\u0631",
        description: "\u0633\u0648\u0627\u0631 \u0639\u0631\u064A\u0636 \u0645\u0641\u062A\u0648\u062D \u0645\u0646 \u0627\u0644\u0641\u0636\u0629 \u0627\u0644\u0645\u0637\u0631\u0648\u0642\u0629 \u064A\u062F\u0648\u064A\u064B\u0627\u060C \u064A\u0639\u0643\u0633 \u0627\u0644\u0636\u0648\u0621 \u0628\u0644\u0645\u0633\u0629 \u0639\u0635\u0631\u064A\u0629.",
        quantity: 22,
        available: true
      },
      {
        id: 6,
        name: "\u0633\u0648\u0627\u0631 \u062E\u0631\u0632 \u0645\u0644\u0648\u0651\u0646",
        category: "bracelets",
        price: 65,
        badge: "\u0647\u062F\u064A\u0629",
        image: "images/products/p6.jpg",
        material: "\u062E\u0631\u0632 \u0632\u062C\u0627\u062C\u064A \u0645\u0646\u0633\u0648\u062C",
        warranty: "3 \u0623\u0634\u0647\u0631",
        description: "\u0633\u0648\u0627\u0631 \u0645\u0646\u0633\u0648\u062C \u064A\u062F\u0648\u064A\u064B\u0627 \u0645\u0646 \u0627\u0644\u062E\u0631\u0632 \u0627\u0644\u0645\u0644\u0648\u0651\u0646 \u0628\u0646\u0642\u0648\u0634 \u0647\u0646\u062F\u0633\u064A\u0629\u060C \u062E\u0641\u064A\u0641 \u0648\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u064A\u0648\u0645\u064A.",
        quantity: 40,
        available: true
      },
      {
        id: 7,
        name: "\u0633\u0648\u0627\u0631 \u0633\u0644\u0633\u0644\u0629 \u0641\u0636\u064A\u0629",
        category: "bracelets",
        price: 150,
        image: "images/products/p7.jpg",
        material: "\u0641\u0636\u0629 \u0645\u0624\u0643\u0633\u062F\u0629",
        warranty: "6 \u0623\u0634\u0647\u0631",
        description: "\u0633\u0648\u0627\u0631 \u0633\u0644\u0633\u0644\u0629 \u0628\u062D\u0644\u0642\u0627\u062A \u0645\u0646\u0642\u0648\u0634\u0629 \u0648\u0642\u0641\u0644 \u0622\u0645\u0646\u060C \u064A\u064F\u0644\u0628\u0633 \u0645\u0646\u0641\u0631\u062F\u064B\u0627 \u0623\u0648 \u0645\u0639 \u0633\u0627\u0639\u0629.",
        quantity: 4,
        available: true
      },
      {
        id: 8,
        name: "\u062E\u0627\u062A\u0645 \u0623\u0644\u0645\u0627\u0633 \u0630\u0647\u0628\u064A",
        category: "rings",
        price: 1450,
        badge: "\u0642\u0637\u0639\u0629 \u0641\u0627\u062E\u0631\u0629",
        image: "images/products/p8.jpg",
        material: "\u0630\u0647\u0628 \u0639\u064A\u0627\u0631 18 \u0648\u0623\u0644\u0645\u0627\u0633",
        warranty: "\u0633\u0646\u062A\u0627\u0646",
        description: "\u062E\u0627\u062A\u0645 \u062E\u0637\u0648\u0628\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0628\u0641\u0635 \u0623\u0644\u0645\u0627\u0633 \u0645\u0646\u0641\u0631\u062F \u0639\u0644\u0649 \u062D\u0644\u0642\u0629 \u0645\u0646 \u0627\u0644\u0630\u0647\u0628 \u0627\u0644\u0623\u0635\u0641\u0631.",
        quantity: 2,
        available: true
      },
      {
        id: 9,
        name: "\u062E\u0627\u062A\u0645 \u0641\u0636\u0629 \u0639\u0631\u064A\u0636",
        category: "rings",
        price: 180,
        image: "images/products/p9.jpg",
        material: "\u0641\u0636\u0629 \u0639\u064A\u0627\u0631 925",
        warranty: "6 \u0623\u0634\u0647\u0631",
        description: "\u062E\u0627\u062A\u0645 \u0639\u0631\u064A\u0636 \u0628\u0637\u0628\u0642\u0627\u062A \u0645\u062A\u0639\u062F\u062F\u0629 \u0648\u0646\u0642\u0634 \u0646\u0627\u0639\u0645\u060C \u062A\u0635\u0645\u064A\u0645 \u062C\u0631\u064A\u0621 \u0644\u0644\u0625\u0637\u0644\u0627\u0644\u0627\u062A \u0627\u0644\u064A\u0648\u0645\u064A\u0629.",
        quantity: 19,
        available: false
      },
      {
        id: 10,
        name: "\u062E\u0627\u062A\u0645 \u0641\u0636\u0629 \u0645\u0644\u062A\u0641\u0651",
        category: "rings",
        price: 120,
        image: "images/products/p10.jpg",
        material: "\u0641\u0636\u0629 \u0639\u064A\u0627\u0631 925",
        warranty: "6 \u0623\u0634\u0647\u0631",
        description: "\u062E\u0627\u062A\u0645 \u0628\u062A\u0635\u0645\u064A\u0645 \u0645\u0644\u062A\u0641\u0651 \u0645\u0633\u062A\u0648\u062D\u0649 \u0645\u0646 \u0623\u063A\u0635\u0627\u0646 \u0627\u0644\u0634\u062C\u0631\u060C \u0642\u0627\u0628\u0644 \u0644\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u0642\u0627\u0633.",
        quantity: 26,
        available: true
      },
      {
        id: 11,
        name: "\u062E\u0627\u062A\u0645 \u0630\u0647\u0628\u064A \u0628\u062D\u062C\u0631 \u0627\u0644\u0623\u0648\u0628\u0627\u0644",
        category: "rings",
        price: 980,
        image: "images/products/p11.jpg",
        material: "\u0630\u0647\u0628 \u0639\u064A\u0627\u0631 18 \u0648\u0623\u0648\u0628\u0627\u0644",
        warranty: "\u0633\u0646\u0629",
        description: "\u062E\u0627\u062A\u0645 \u0630\u0647\u0628\u064A \u064A\u062D\u062A\u0636\u0646 \u062D\u062C\u0631 \u0623\u0648\u0628\u0627\u0644 \u0628\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0623\u0632\u0631\u0642 \u0648\u0627\u0644\u0623\u062E\u0636\u0631 \u0627\u0644\u0645\u062A\u0644\u0623\u0644\u0626\u0629 \u0645\u0639 \u0641\u0635 \u0644\u0627\u0645\u0639.",
        quantity: 6,
        available: true
      },
      {
        id: 12,
        name: "\u0623\u0642\u0631\u0627\u0637 \u0630\u0647\u0628\u064A\u0629 \u0645\u062A\u062F\u0644\u064A\u0629",
        category: "earrings",
        price: 430,
        badge: "\u0627\u0644\u0623\u0643\u062B\u0631 \u0637\u0644\u0628\u064B\u0627",
        image: "images/products/p12.jpg",
        material: "\u0630\u0647\u0628 \u0639\u064A\u0627\u0631 18",
        warranty: "\u0633\u0646\u0629",
        description: "\u0623\u0642\u0631\u0627\u0637 \u0630\u0647\u0628\u064A\u0629 \u0645\u0646\u0642\u0648\u0634\u0629 \u0628\u062A\u0641\u0627\u0635\u064A\u0644 \u0645\u062A\u062F\u0644\u064A\u0629\u060C \u0645\u0633\u062A\u0648\u062D\u0627\u0629 \u0645\u0646 \u0627\u0644\u062D\u0644\u064A\u0651 \u0627\u0644\u0634\u0631\u0642\u064A\u0629 \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A\u0629.",
        quantity: 11,
        available: true
      },
      {
        id: 13,
        name: "\u0637\u0642\u0645 \u0623\u0642\u0631\u0627\u0637 \u0645\u0644\u0648\u0651\u0646\u0629",
        category: "earrings",
        price: 95,
        image: "images/products/p13.jpg",
        material: "\u0641\u0636\u0629 \u0648\u0623\u062D\u062C\u0627\u0631 \u0645\u0644\u0648\u0651\u0646\u0629",
        warranty: "3 \u0623\u0634\u0647\u0631",
        description: "\u0645\u062C\u0645\u0648\u0639\u0629 \u0623\u0642\u0631\u0627\u0637 \u0635\u063A\u064A\u0631\u0629 \u0628\u0623\u062D\u062C\u0627\u0631 \u0645\u0644\u0648\u0651\u0646\u0629 \u0644\u062A\u0646\u0633\u064A\u0642 \u0645\u062E\u062A\u0644\u0641 \u0643\u0644 \u064A\u0648\u0645.",
        quantity: 33,
        available: true
      },
      {
        id: 14,
        name: "\u0633\u0627\u0639\u0629 \u0641\u0636\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629",
        category: "watches",
        price: 560,
        image: "images/products/p14.jpg",
        material: "\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644",
        warranty: "\u0633\u0646\u062A\u0627\u0646",
        description: "\u0633\u0627\u0639\u0629 \u0631\u062C\u0627\u0644\u064A\u0629 \u0628\u0645\u064A\u0646\u0627 \u0623\u0633\u0648\u062F \u0648\u0623\u0631\u0642\u0627\u0645 \u0631\u0648\u0645\u0627\u0646\u064A\u0629 \u0648\u0633\u0648\u0627\u0631 \u0645\u0639\u062F\u0646\u064A \u0641\u0636\u064A \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0645\u0627\u0621.",
        quantity: 9,
        available: true
      },
      {
        id: 15,
        name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
        category: "watches",
        price: 890,
        badge: "\u0627\u0644\u0623\u0643\u062B\u0631 \u0637\u0644\u0628\u064B\u0627",
        image: "images/products/p15.jpg",
        material: "\u0633\u062A\u0627\u0646\u0644\u0633 \u0633\u062A\u064A\u0644 \u0645\u0637\u0644\u064A",
        warranty: "\u0633\u0646\u062A\u0627\u0646",
        description: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0628\u062B\u0644\u0627\u062B \u0645\u0648\u0627\u0646\u0626 \u0641\u0631\u0639\u064A\u0629 \u0648\u0633\u0648\u0627\u0631 \u0630\u0647\u0628\u064A-\u0641\u0636\u064A\u060C \u062A\u062C\u0645\u0639 \u0627\u0644\u0631\u064A\u0627\u0636\u0629 \u0648\u0627\u0644\u0623\u0646\u0627\u0642\u0629.",
        quantity: 7,
        available: true
      },
      {
        id: 16,
        name: "\u0633\u0627\u0639\u0629 \u0628\u0633\u0648\u0627\u0631 \u062C\u0644\u062F\u064A",
        category: "watches",
        price: 340,
        image: "images/products/p16.jpg",
        material: "\u062C\u0644\u062F \u0637\u0628\u064A\u0639\u064A",
        warranty: "\u0633\u0646\u0629",
        description: "\u0633\u0627\u0639\u0629 \u0628\u0637\u0627\u0628\u0639 \u0639\u062A\u064A\u0642 \u0648\u0633\u0648\u0627\u0631 \u062C\u0644\u062F\u064A \u0645\u062F\u0631\u0651\u0632\u060C \u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0644\u0625\u0637\u0644\u0627\u0644\u0627\u062A \u0627\u0644\u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629.",
        quantity: 0,
        available: true
      },
      {
        id: 17,
        name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
        category: "watches",
        price: 690,
        badge: "\u062C\u062F\u064A\u062F",
        image: "images/products/p17.jpg",
        material: "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0648\u0633\u0648\u0627\u0631 \u0645\u0639\u062F\u0646\u064A",
        warranty: "\u0633\u0646\u0629",
        description: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629 \u062A\u062A\u0627\u0628\u0639 \u0627\u0644\u0646\u0634\u0627\u0637 \u0648\u0627\u0644\u0646\u0648\u0645 \u0648\u0646\u0628\u0636 \u0627\u0644\u0642\u0644\u0628 \u0648\u062A\u0639\u0631\u0636 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A\u060C \u0628\u0634\u0627\u0634\u0629 \u0645\u0644\u0648\u0651\u0646\u0629.",
        quantity: 12,
        available: true
      },
      {
        id: 18,
        name: "\u0646\u0638\u0627\u0631\u0629 \u0634\u0645\u0633\u064A\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0637\u064A\u0627\u0631",
        category: "sunglasses",
        price: 260,
        image: "images/products/p18.jpg",
        material: "\u0625\u0637\u0627\u0631 \u0645\u0639\u062F\u0646\u064A \u0648\u0639\u062F\u0633\u0627\u062A \u0645\u0633\u062A\u0642\u0637\u0628\u0629",
        warranty: "\u0633\u0646\u0629",
        description: "\u0646\u0638\u0627\u0631\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0637\u064A\u0627\u0631 \u0627\u0644\u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0648\u0639\u062F\u0633\u0627\u062A \u062F\u0627\u0643\u0646\u0629 \u0645\u0633\u062A\u0642\u0637\u0628\u0629 \u062A\u062D\u0645\u064A \u0645\u0646 \u0627\u0644\u0623\u0634\u0639\u0629 \u0641\u0648\u0642 \u0627\u0644\u0628\u0646\u0641\u0633\u062C\u064A\u0629.",
        quantity: 15,
        available: true
      },
      {
        id: 19,
        name: "\u0646\u0638\u0627\u0631\u0629 \u0637\u064A\u0627\u0631 \u0628\u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064A",
        category: "sunglasses",
        price: 290,
        image: "images/products/p19.jpg",
        material: "\u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064A \u0648\u0639\u062F\u0633\u0627\u062A \u0628\u0646\u064A\u0629",
        warranty: "\u0633\u0646\u0629",
        description: "\u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064A \u0631\u0641\u064A\u0639 \u0648\u0639\u062F\u0633\u0627\u062A \u0628\u0644\u0648\u0646 \u0628\u0646\u064A \u062F\u0627\u0641\u0626\u060C \u0625\u0637\u0644\u0627\u0644\u0629 \u0635\u064A\u0641\u064A\u0629 \u0623\u0646\u064A\u0642\u0629.",
        quantity: 1,
        available: true
      },
      {
        id: 20,
        name: "\u0646\u0638\u0627\u0631\u0629 \u0628\u0639\u062F\u0633\u0627\u062A \u0632\u0631\u0642\u0627\u0621 \u0639\u0627\u0643\u0633\u0629",
        category: "sunglasses",
        price: 220,
        image: "images/products/p20.jpg",
        material: "\u0625\u0637\u0627\u0631 \u0645\u0639\u062F\u0646\u064A \u0648\u0639\u062F\u0633\u0627\u062A \u0639\u0627\u0643\u0633\u0629",
        warranty: "6 \u0623\u0634\u0647\u0631",
        description: "\u0646\u0638\u0627\u0631\u0629 \u0634\u0645\u0633\u064A\u0629 \u0628\u0639\u062F\u0633\u0627\u062A \u0632\u0631\u0642\u0627\u0621 \u0639\u0627\u0643\u0633\u0629 \u062A\u0646\u0627\u0633\u0628 \u0627\u0644\u0623\u064A\u0627\u0645 \u0627\u0644\u0645\u0634\u0645\u0633\u0629 \u0648\u0627\u0644\u0631\u062D\u0644\u0627\u062A.",
        quantity: 18,
        available: true
      }
    ],
    orders: [
      {
        id: "LM-D1001",
        user: "customer1@example.com",
        daysAgo: 177,
        time: "13:21",
        items: [
          {
            id: 13,
            name: "\u0637\u0642\u0645 \u0623\u0642\u0631\u0627\u0637 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 95,
            qty: 2
          }
        ],
        totals: {
          count: 2,
          subtotal: 190,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 210
        },
        customer: {
          name: "\u0633\u0627\u0631\u0629 \u0623\u062D\u0645\u062F",
          phone: "0590000010",
          email: "customer1@example.com",
          city: "\u0627\u0644\u062E\u0644\u064A\u0644",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 10",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1002",
        user: "customer14@example.com",
        daysAgo: 175,
        time: "19:57",
        items: [
          {
            id: 20,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0628\u0639\u062F\u0633\u0627\u062A \u0632\u0631\u0642\u0627\u0621 \u0639\u0627\u0643\u0633\u0629",
            price: 220,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 220,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 240
        },
        customer: {
          name: "\u0643\u0631\u064A\u0645 \u0641\u0627\u062F\u064A",
          phone: "0590000023",
          email: "customer14@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 4",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1003",
        user: "customer11@example.com",
        daysAgo: 168,
        time: "19:11",
        items: [
          {
            id: 19,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0637\u064A\u0627\u0631 \u0628\u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064A",
            price: 290,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 290,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 310
        },
        customer: {
          name: "\u0645\u0631\u064A\u0645 \u0633\u0639\u064A\u062F",
          phone: "0590000020",
          email: "customer11@example.com",
          city: "\u0631\u0641\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 16",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1004",
        user: "customer3@example.com",
        daysAgo: 165,
        time: "14:01",
        items: [
          {
            id: 3,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0648\u064A\u0644",
            price: 610,
            qty: 1
          },
          {
            id: 12,
            name: "\u0623\u0642\u0631\u0627\u0637 \u0630\u0647\u0628\u064A\u0629 \u0645\u062A\u062F\u0644\u064A\u0629",
            price: 430,
            qty: 1
          },
          {
            id: 7,
            name: "\u0633\u0648\u0627\u0631 \u0633\u0644\u0633\u0644\u0629 \u0641\u0636\u064A\u0629",
            price: 150,
            qty: 1
          }
        ],
        totals: {
          count: 3,
          subtotal: 1190,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1190
        },
        customer: {
          name: "\u0644\u064A\u0627\u0646 \u064A\u0648\u0633\u0641",
          phone: "0590000012",
          email: "customer3@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 20",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1005",
        user: "customer12@example.com",
        daysAgo: 163,
        time: "15:12",
        items: [
          {
            id: 15,
            name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
            price: 890,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 890,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 890
        },
        customer: {
          name: "\u0628\u0634\u0627\u0631 \u0639\u0627\u062F\u0644",
          phone: "0590000021",
          email: "customer12@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 19",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1006",
        user: "customer13@example.com",
        daysAgo: 157,
        time: "20:45",
        items: [
          {
            id: 2,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0628\u064A\u0639\u064A",
            price: 520,
            qty: 1
          },
          {
            id: 14,
            name: "\u0633\u0627\u0639\u0629 \u0641\u0636\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629",
            price: 560,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 1080,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1080
        },
        customer: {
          name: "\u0622\u064A\u0629 \u0632\u064A\u0627\u062F",
          phone: "0590000022",
          email: "customer13@example.com",
          city: "\u0627\u0644\u062E\u0644\u064A\u0644",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 10",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1007",
        user: "customer12@example.com",
        daysAgo: 148,
        time: "13:16",
        items: [
          {
            id: 12,
            name: "\u0623\u0642\u0631\u0627\u0637 \u0630\u0647\u0628\u064A\u0629 \u0645\u062A\u062F\u0644\u064A\u0629",
            price: 430,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 430,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 430
        },
        customer: {
          name: "\u0628\u0634\u0627\u0631 \u0639\u0627\u062F\u0644",
          phone: "0590000021",
          email: "customer12@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 16",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1008",
        user: "customer13@example.com",
        daysAgo: 145,
        time: "11:02",
        items: [
          {
            id: 10,
            name: "\u062E\u0627\u062A\u0645 \u0641\u0636\u0629 \u0645\u0644\u062A\u0641\u0651",
            price: 120,
            qty: 2
          }
        ],
        totals: {
          count: 2,
          subtotal: 240,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 260
        },
        customer: {
          name: "\u0622\u064A\u0629 \u0632\u064A\u0627\u062F",
          phone: "0590000022",
          email: "customer13@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 13",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1009",
        user: "customer9@example.com",
        daysAgo: 145,
        time: "10:19",
        items: [
          {
            id: 1,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0628\u0623\u062D\u062C\u0627\u0631 \u0643\u0631\u064A\u0645\u0629 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 390,
            qty: 1
          },
          {
            id: 3,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0648\u064A\u0644",
            price: 610,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 1e3,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1e3
        },
        customer: {
          name: "\u062F\u0627\u0646\u0627 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
          phone: "0590000018",
          email: "customer9@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 4",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1010",
        user: "customer8@example.com",
        daysAgo: 142,
        time: "15:27",
        items: [
          {
            id: 1,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0628\u0623\u062D\u062C\u0627\u0631 \u0643\u0631\u064A\u0645\u0629 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 390,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 390,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 390
        },
        customer: {
          name: "\u0639\u0645\u0631 \u062D\u0633\u0646",
          phone: "0590000017",
          email: "customer8@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 16",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1011",
        user: "customer4@example.com",
        daysAgo: 142,
        time: "17:44",
        items: [
          {
            id: 14,
            name: "\u0633\u0627\u0639\u0629 \u0641\u0636\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629",
            price: 560,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 560,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 560
        },
        customer: {
          name: "\u0623\u062D\u0645\u062F \u0646\u0627\u0635\u0631",
          phone: "0590000013",
          email: "customer4@example.com",
          city: "\u0631\u0641\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 13",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1012",
        user: "customer14@example.com",
        daysAgo: 140,
        time: "18:05",
        items: [
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 690,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 690
        },
        customer: {
          name: "\u0643\u0631\u064A\u0645 \u0641\u0627\u062F\u064A",
          phone: "0590000023",
          email: "customer14@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 2",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1013",
        user: "customer10@example.com",
        daysAgo: 140,
        time: "11:21",
        items: [
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          },
          {
            id: 7,
            name: "\u0633\u0648\u0627\u0631 \u0633\u0644\u0633\u0644\u0629 \u0641\u0636\u064A\u0629",
            price: 150,
            qty: 2
          }
        ],
        totals: {
          count: 3,
          subtotal: 990,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 990
        },
        customer: {
          name: "\u062E\u0627\u0644\u062F \u0645\u062D\u0645\u0648\u062F",
          phone: "0590000019",
          email: "customer10@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 8",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1014",
        user: "customer14@example.com",
        daysAgo: 140,
        time: "12:37",
        items: [
          {
            id: 10,
            name: "\u062E\u0627\u062A\u0645 \u0641\u0636\u0629 \u0645\u0644\u062A\u0641\u0651",
            price: 120,
            qty: 2
          },
          {
            id: 20,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0628\u0639\u062F\u0633\u0627\u062A \u0632\u0631\u0642\u0627\u0621 \u0639\u0627\u0643\u0633\u0629",
            price: 220,
            qty: 1
          }
        ],
        totals: {
          count: 3,
          subtotal: 460,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 460
        },
        customer: {
          name: "\u0643\u0631\u064A\u0645 \u0641\u0627\u062F\u064A",
          phone: "0590000023",
          email: "customer14@example.com",
          city: "\u0627\u0644\u0646\u0635\u064A\u0631\u0627\u062A",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 6",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1015",
        user: "customer11@example.com",
        daysAgo: 136,
        time: "20:46",
        items: [
          {
            id: 16,
            name: "\u0633\u0627\u0639\u0629 \u0628\u0633\u0648\u0627\u0631 \u062C\u0644\u062F\u064A",
            price: 340,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 340,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 340
        },
        customer: {
          name: "\u0645\u0631\u064A\u0645 \u0633\u0639\u064A\u062F",
          phone: "0590000020",
          email: "customer11@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 4",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1016",
        user: "customer10@example.com",
        daysAgo: 135,
        time: "13:05",
        items: [
          {
            id: 18,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0634\u0645\u0633\u064A\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0637\u064A\u0627\u0631",
            price: 260,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 260,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 280
        },
        customer: {
          name: "\u062E\u0627\u0644\u062F \u0645\u062D\u0645\u0648\u062F",
          phone: "0590000019",
          email: "customer10@example.com",
          city: "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 14",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1017",
        user: "customer10@example.com",
        daysAgo: 134,
        time: "20:07",
        items: [
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 690,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 690
        },
        customer: {
          name: "\u062E\u0627\u0644\u062F \u0645\u062D\u0645\u0648\u062F",
          phone: "0590000019",
          email: "customer10@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 3",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1018",
        user: "customer5@example.com",
        daysAgo: 128,
        time: "20:56",
        items: [
          {
            id: 1,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0628\u0623\u062D\u062C\u0627\u0631 \u0643\u0631\u064A\u0645\u0629 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 390,
            qty: 1
          },
          {
            id: 10,
            name: "\u062E\u0627\u062A\u0645 \u0641\u0636\u0629 \u0645\u0644\u062A\u0641\u0651",
            price: 120,
            qty: 2
          }
        ],
        totals: {
          count: 3,
          subtotal: 630,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 630
        },
        customer: {
          name: "\u0646\u0648\u0631 \u0627\u0644\u0647\u062F\u0649",
          phone: "0590000014",
          email: "customer5@example.com",
          city: "\u0631\u0641\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 11",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1019",
        user: "customer10@example.com",
        daysAgo: 127,
        time: "12:01",
        items: [
          {
            id: 2,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0628\u064A\u0639\u064A",
            price: 520,
            qty: 1
          },
          {
            id: 1,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0628\u0623\u062D\u062C\u0627\u0631 \u0643\u0631\u064A\u0645\u0629 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 390,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 910,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 910
        },
        customer: {
          name: "\u062E\u0627\u0644\u062F \u0645\u062D\u0645\u0648\u062F",
          phone: "0590000019",
          email: "customer10@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 19",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1020",
        user: "customer10@example.com",
        daysAgo: 123,
        time: "18:24",
        items: [
          {
            id: 14,
            name: "\u0633\u0627\u0639\u0629 \u0641\u0636\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629",
            price: 560,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 560,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 560
        },
        customer: {
          name: "\u062E\u0627\u0644\u062F \u0645\u062D\u0645\u0648\u062F",
          phone: "0590000019",
          email: "customer10@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 11",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1021",
        user: "customer7@example.com",
        daysAgo: 116,
        time: "17:10",
        items: [
          {
            id: 13,
            name: "\u0637\u0642\u0645 \u0623\u0642\u0631\u0627\u0637 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 95,
            qty: 1
          },
          {
            id: 4,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0641\u0636\u0629 \u0628\u062D\u062C\u0631 \u0627\u0644\u0639\u0642\u064A\u0642",
            price: 240,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 335,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 335
        },
        customer: {
          name: "\u0631\u0647\u0641 \u0639\u0644\u064A",
          phone: "0590000016",
          email: "customer7@example.com",
          city: "\u0631\u0641\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 4",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1022",
        user: "customer12@example.com",
        daysAgo: 116,
        time: "17:05",
        items: [
          {
            id: 15,
            name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
            price: 890,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 890,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 890
        },
        customer: {
          name: "\u0628\u0634\u0627\u0631 \u0639\u0627\u062F\u0644",
          phone: "0590000021",
          email: "customer12@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 17",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1023",
        user: "customer10@example.com",
        daysAgo: 115,
        time: "13:05",
        items: [
          {
            id: 6,
            name: "\u0633\u0648\u0627\u0631 \u062E\u0631\u0632 \u0645\u0644\u0648\u0651\u0646",
            price: 65,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 65,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 85
        },
        customer: {
          name: "\u062E\u0627\u0644\u062F \u0645\u062D\u0645\u0648\u062F",
          phone: "0590000019",
          email: "customer10@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 18",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1024",
        user: "customer6@example.com",
        daysAgo: 115,
        time: "13:35",
        items: [
          {
            id: 16,
            name: "\u0633\u0627\u0639\u0629 \u0628\u0633\u0648\u0627\u0631 \u062C\u0644\u062F\u064A",
            price: 340,
            qty: 1
          },
          {
            id: 18,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0634\u0645\u0633\u064A\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0637\u064A\u0627\u0631",
            price: 260,
            qty: 1
          },
          {
            id: 2,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0628\u064A\u0639\u064A",
            price: 520,
            qty: 1
          }
        ],
        totals: {
          count: 3,
          subtotal: 1120,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1120
        },
        customer: {
          name: "\u064A\u0632\u0646 \u0633\u0645\u064A\u0631",
          phone: "0590000015",
          email: "customer6@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 15",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1025",
        user: "customer9@example.com",
        daysAgo: 113,
        time: "10:50",
        items: [
          {
            id: 14,
            name: "\u0633\u0627\u0639\u0629 \u0641\u0636\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629",
            price: 560,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 560,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 560
        },
        customer: {
          name: "\u062F\u0627\u0646\u0627 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
          phone: "0590000018",
          email: "customer9@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 8",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1026",
        user: "customer14@example.com",
        daysAgo: 111,
        time: "10:36",
        items: [
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 690,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 690
        },
        customer: {
          name: "\u0643\u0631\u064A\u0645 \u0641\u0627\u062F\u064A",
          phone: "0590000023",
          email: "customer14@example.com",
          city: "\u0646\u0627\u0628\u0644\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 13",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1027",
        user: "customer3@example.com",
        daysAgo: 110,
        time: "15:13",
        items: [
          {
            id: 14,
            name: "\u0633\u0627\u0639\u0629 \u0641\u0636\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629",
            price: 560,
            qty: 1
          },
          {
            id: 16,
            name: "\u0633\u0627\u0639\u0629 \u0628\u0633\u0648\u0627\u0631 \u062C\u0644\u062F\u064A",
            price: 340,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 900,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 900
        },
        customer: {
          name: "\u0644\u064A\u0627\u0646 \u064A\u0648\u0633\u0641",
          phone: "0590000012",
          email: "customer3@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 15",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1028",
        user: "customer5@example.com",
        daysAgo: 107,
        time: "19:06",
        items: [
          {
            id: 4,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0641\u0636\u0629 \u0628\u062D\u062C\u0631 \u0627\u0644\u0639\u0642\u064A\u0642",
            price: 240,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 240,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 260
        },
        customer: {
          name: "\u0646\u0648\u0631 \u0627\u0644\u0647\u062F\u0649",
          phone: "0590000014",
          email: "customer5@example.com",
          city: "\u0627\u0644\u0646\u0635\u064A\u0631\u0627\u062A",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 19",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1029",
        user: "customer8@example.com",
        daysAgo: 106,
        time: "20:35",
        items: [
          {
            id: 3,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0648\u064A\u0644",
            price: 610,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 610,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 610
        },
        customer: {
          name: "\u0639\u0645\u0631 \u062D\u0633\u0646",
          phone: "0590000017",
          email: "customer8@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 19",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1030",
        user: "customer4@example.com",
        daysAgo: 105,
        time: "17:34",
        items: [
          {
            id: 12,
            name: "\u0623\u0642\u0631\u0627\u0637 \u0630\u0647\u0628\u064A\u0629 \u0645\u062A\u062F\u0644\u064A\u0629",
            price: 430,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 430,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 430
        },
        customer: {
          name: "\u0623\u062D\u0645\u062F \u0646\u0627\u0635\u0631",
          phone: "0590000013",
          email: "customer4@example.com",
          city: "\u0646\u0627\u0628\u0644\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 16",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1031",
        user: "customer9@example.com",
        daysAgo: 100,
        time: "19:55",
        items: [
          {
            id: 19,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0637\u064A\u0627\u0631 \u0628\u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064A",
            price: 290,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 290,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 310
        },
        customer: {
          name: "\u062F\u0627\u0646\u0627 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
          phone: "0590000018",
          email: "customer9@example.com",
          city: "\u0631\u0641\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 9",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1032",
        user: "customer9@example.com",
        daysAgo: 98,
        time: "11:09",
        items: [
          {
            id: 5,
            name: "\u0633\u0648\u0627\u0631 \u0641\u0636\u0629 \u0645\u0637\u0631\u0648\u0642",
            price: 210,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 210,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 230
        },
        customer: {
          name: "\u062F\u0627\u0646\u0627 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
          phone: "0590000018",
          email: "customer9@example.com",
          city: "\u0627\u0644\u062E\u0644\u064A\u0644",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 20",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1033",
        user: "customer9@example.com",
        daysAgo: 93,
        time: "18:57",
        items: [
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 690,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 690
        },
        customer: {
          name: "\u062F\u0627\u0646\u0627 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
          phone: "0590000018",
          email: "customer9@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 5",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1034",
        user: "customer1@example.com",
        daysAgo: 90,
        time: "15:26",
        items: [
          {
            id: 8,
            name: "\u062E\u0627\u062A\u0645 \u0623\u0644\u0645\u0627\u0633 \u0630\u0647\u0628\u064A",
            price: 1450,
            qty: 1
          },
          {
            id: 13,
            name: "\u0637\u0642\u0645 \u0623\u0642\u0631\u0627\u0637 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 95,
            qty: 2
          }
        ],
        totals: {
          count: 3,
          subtotal: 1640,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1640
        },
        customer: {
          name: "\u0633\u0627\u0631\u0629 \u0623\u062D\u0645\u062F",
          phone: "0590000010",
          email: "customer1@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 11",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1035",
        user: "customer2@example.com",
        daysAgo: 89,
        time: "20:07",
        items: [
          {
            id: 7,
            name: "\u0633\u0648\u0627\u0631 \u0633\u0644\u0633\u0644\u0629 \u0641\u0636\u064A\u0629",
            price: 150,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 150,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 170
        },
        customer: {
          name: "\u0645\u062D\u0645\u062F \u062E\u0644\u064A\u0644",
          phone: "0590000011",
          email: "customer2@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 20",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1036",
        user: "customer7@example.com",
        daysAgo: 88,
        time: "14:58",
        items: [
          {
            id: 2,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0628\u064A\u0639\u064A",
            price: 520,
            qty: 1
          },
          {
            id: 11,
            name: "\u062E\u0627\u062A\u0645 \u0630\u0647\u0628\u064A \u0628\u062D\u062C\u0631 \u0627\u0644\u0623\u0648\u0628\u0627\u0644",
            price: 980,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 1500,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1500
        },
        customer: {
          name: "\u0631\u0647\u0641 \u0639\u0644\u064A",
          phone: "0590000016",
          email: "customer7@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 16",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1037",
        user: "customer6@example.com",
        daysAgo: 85,
        time: "15:03",
        items: [
          {
            id: 16,
            name: "\u0633\u0627\u0639\u0629 \u0628\u0633\u0648\u0627\u0631 \u062C\u0644\u062F\u064A",
            price: 340,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 340,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 340
        },
        customer: {
          name: "\u064A\u0632\u0646 \u0633\u0645\u064A\u0631",
          phone: "0590000015",
          email: "customer6@example.com",
          city: "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 9",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1038",
        user: "customer12@example.com",
        daysAgo: 82,
        time: "13:40",
        items: [
          {
            id: 5,
            name: "\u0633\u0648\u0627\u0631 \u0641\u0636\u0629 \u0645\u0637\u0631\u0648\u0642",
            price: 210,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 210,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 230
        },
        customer: {
          name: "\u0628\u0634\u0627\u0631 \u0639\u0627\u062F\u0644",
          phone: "0590000021",
          email: "customer12@example.com",
          city: "\u0627\u0644\u0646\u0635\u064A\u0631\u0627\u062A",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 8",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1039",
        user: "customer12@example.com",
        daysAgo: 80,
        time: "10:17",
        items: [
          {
            id: 12,
            name: "\u0623\u0642\u0631\u0627\u0637 \u0630\u0647\u0628\u064A\u0629 \u0645\u062A\u062F\u0644\u064A\u0629",
            price: 430,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 430,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 430
        },
        customer: {
          name: "\u0628\u0634\u0627\u0631 \u0639\u0627\u062F\u0644",
          phone: "0590000021",
          email: "customer12@example.com",
          city: "\u0646\u0627\u0628\u0644\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 20",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1040",
        user: "customer14@example.com",
        daysAgo: 78,
        time: "13:58",
        items: [
          {
            id: 13,
            name: "\u0637\u0642\u0645 \u0623\u0642\u0631\u0627\u0637 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 95,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 95,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 115
        },
        customer: {
          name: "\u0643\u0631\u064A\u0645 \u0641\u0627\u062F\u064A",
          phone: "0590000023",
          email: "customer14@example.com",
          city: "\u0646\u0627\u0628\u0644\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 7",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1041",
        user: "customer11@example.com",
        daysAgo: 77,
        time: "18:19",
        items: [
          {
            id: 16,
            name: "\u0633\u0627\u0639\u0629 \u0628\u0633\u0648\u0627\u0631 \u062C\u0644\u062F\u064A",
            price: 340,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 340,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 340
        },
        customer: {
          name: "\u0645\u0631\u064A\u0645 \u0633\u0639\u064A\u062F",
          phone: "0590000020",
          email: "customer11@example.com",
          city: "\u0627\u0644\u062E\u0644\u064A\u0644",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 6",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1042",
        user: "customer8@example.com",
        daysAgo: 75,
        time: "20:07",
        items: [
          {
            id: 10,
            name: "\u062E\u0627\u062A\u0645 \u0641\u0636\u0629 \u0645\u0644\u062A\u0641\u0651",
            price: 120,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 120,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 140
        },
        customer: {
          name: "\u0639\u0645\u0631 \u062D\u0633\u0646",
          phone: "0590000017",
          email: "customer8@example.com",
          city: "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 15",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1043",
        user: "customer5@example.com",
        daysAgo: 70,
        time: "09:01",
        items: [
          {
            id: 15,
            name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
            price: 890,
            qty: 1
          },
          {
            id: 16,
            name: "\u0633\u0627\u0639\u0629 \u0628\u0633\u0648\u0627\u0631 \u062C\u0644\u062F\u064A",
            price: 340,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 1230,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1230
        },
        customer: {
          name: "\u0646\u0648\u0631 \u0627\u0644\u0647\u062F\u0649",
          phone: "0590000014",
          email: "customer5@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 7",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1044",
        user: "customer4@example.com",
        daysAgo: 62,
        time: "17:13",
        items: [
          {
            id: 15,
            name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
            price: 890,
            qty: 1
          },
          {
            id: 5,
            name: "\u0633\u0648\u0627\u0631 \u0641\u0636\u0629 \u0645\u0637\u0631\u0648\u0642",
            price: 210,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 1100,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1100
        },
        customer: {
          name: "\u0623\u062D\u0645\u062F \u0646\u0627\u0635\u0631",
          phone: "0590000013",
          email: "customer4@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 2",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1045",
        user: "customer2@example.com",
        daysAgo: 57,
        time: "17:18",
        items: [
          {
            id: 8,
            name: "\u062E\u0627\u062A\u0645 \u0623\u0644\u0645\u0627\u0633 \u0630\u0647\u0628\u064A",
            price: 1450,
            qty: 1
          },
          {
            id: 15,
            name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
            price: 890,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 2340,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 2340
        },
        customer: {
          name: "\u0645\u062D\u0645\u062F \u062E\u0644\u064A\u0644",
          phone: "0590000011",
          email: "customer2@example.com",
          city: "\u0627\u0644\u0646\u0635\u064A\u0631\u0627\u062A",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 13",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1046",
        user: "customer7@example.com",
        daysAgo: 53,
        time: "16:49",
        items: [
          {
            id: 6,
            name: "\u0633\u0648\u0627\u0631 \u062E\u0631\u0632 \u0645\u0644\u0648\u0651\u0646",
            price: 65,
            qty: 2
          },
          {
            id: 20,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0628\u0639\u062F\u0633\u0627\u062A \u0632\u0631\u0642\u0627\u0621 \u0639\u0627\u0643\u0633\u0629",
            price: 220,
            qty: 1
          }
        ],
        totals: {
          count: 3,
          subtotal: 350,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 350
        },
        customer: {
          name: "\u0631\u0647\u0641 \u0639\u0644\u064A",
          phone: "0590000016",
          email: "customer7@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 16",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1047",
        user: "customer6@example.com",
        daysAgo: 47,
        time: "09:43",
        items: [
          {
            id: 2,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0628\u064A\u0639\u064A",
            price: 520,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 520,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 520
        },
        customer: {
          name: "\u064A\u0632\u0646 \u0633\u0645\u064A\u0631",
          phone: "0590000015",
          email: "customer6@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 15",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1048",
        user: "customer14@example.com",
        daysAgo: 46,
        time: "19:42",
        items: [
          {
            id: 3,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0648\u064A\u0644",
            price: 610,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 610,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 610
        },
        customer: {
          name: "\u0643\u0631\u064A\u0645 \u0641\u0627\u062F\u064A",
          phone: "0590000023",
          email: "customer14@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 9",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1049",
        user: "customer14@example.com",
        daysAgo: 43,
        time: "19:01",
        items: [
          {
            id: 19,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0637\u064A\u0627\u0631 \u0628\u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064A",
            price: 290,
            qty: 1
          },
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          },
          {
            id: 8,
            name: "\u062E\u0627\u062A\u0645 \u0623\u0644\u0645\u0627\u0633 \u0630\u0647\u0628\u064A",
            price: 1450,
            qty: 1
          }
        ],
        totals: {
          count: 3,
          subtotal: 2430,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 2430
        },
        customer: {
          name: "\u0643\u0631\u064A\u0645 \u0641\u0627\u062F\u064A",
          phone: "0590000023",
          email: "customer14@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 3",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1050",
        user: "customer1@example.com",
        daysAgo: 37,
        time: "10:28",
        items: [
          {
            id: 13,
            name: "\u0637\u0642\u0645 \u0623\u0642\u0631\u0627\u0637 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 95,
            qty: 1
          },
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 785,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 785
        },
        customer: {
          name: "\u0633\u0627\u0631\u0629 \u0623\u062D\u0645\u062F",
          phone: "0590000010",
          email: "customer1@example.com",
          city: "\u0631\u0641\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 6",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1051",
        user: "customer13@example.com",
        daysAgo: 37,
        time: "16:16",
        items: [
          {
            id: 19,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0637\u064A\u0627\u0631 \u0628\u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064A",
            price: 290,
            qty: 1
          },
          {
            id: 11,
            name: "\u062E\u0627\u062A\u0645 \u0630\u0647\u0628\u064A \u0628\u062D\u062C\u0631 \u0627\u0644\u0623\u0648\u0628\u0627\u0644",
            price: 980,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 1270,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1270
        },
        customer: {
          name: "\u0622\u064A\u0629 \u0632\u064A\u0627\u062F",
          phone: "0590000022",
          email: "customer13@example.com",
          city: "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 4",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1052",
        user: "customer1@example.com",
        daysAgo: 33,
        time: "14:07",
        items: [
          {
            id: 18,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0634\u0645\u0633\u064A\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0637\u064A\u0627\u0631",
            price: 260,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 260,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 280
        },
        customer: {
          name: "\u0633\u0627\u0631\u0629 \u0623\u062D\u0645\u062F",
          phone: "0590000010",
          email: "customer1@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 17",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1053",
        user: "customer3@example.com",
        daysAgo: 29,
        time: "13:43",
        items: [
          {
            id: 18,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0634\u0645\u0633\u064A\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0637\u064A\u0627\u0631",
            price: 260,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 260,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 280
        },
        customer: {
          name: "\u0644\u064A\u0627\u0646 \u064A\u0648\u0633\u0641",
          phone: "0590000012",
          email: "customer3@example.com",
          city: "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 6",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1054",
        user: "customer1@example.com",
        daysAgo: 28,
        time: "10:56",
        items: [
          {
            id: 19,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0637\u064A\u0627\u0631 \u0628\u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064A",
            price: 290,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 290,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 310
        },
        customer: {
          name: "\u0633\u0627\u0631\u0629 \u0623\u062D\u0645\u062F",
          phone: "0590000010",
          email: "customer1@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 2",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1055",
        user: "customer9@example.com",
        daysAgo: 27,
        time: "16:46",
        items: [
          {
            id: 12,
            name: "\u0623\u0642\u0631\u0627\u0637 \u0630\u0647\u0628\u064A\u0629 \u0645\u062A\u062F\u0644\u064A\u0629",
            price: 430,
            qty: 1
          },
          {
            id: 5,
            name: "\u0633\u0648\u0627\u0631 \u0641\u0636\u0629 \u0645\u0637\u0631\u0648\u0642",
            price: 210,
            qty: 1
          },
          {
            id: 14,
            name: "\u0633\u0627\u0639\u0629 \u0641\u0636\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629",
            price: 560,
            qty: 1
          }
        ],
        totals: {
          count: 3,
          subtotal: 1200,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1200
        },
        customer: {
          name: "\u062F\u0627\u0646\u0627 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
          phone: "0590000018",
          email: "customer9@example.com",
          city: "\u0631\u0641\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 10",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1056",
        user: "customer12@example.com",
        daysAgo: 26,
        time: "10:02",
        items: [
          {
            id: 10,
            name: "\u062E\u0627\u062A\u0645 \u0641\u0636\u0629 \u0645\u0644\u062A\u0641\u0651",
            price: 120,
            qty: 2
          }
        ],
        totals: {
          count: 2,
          subtotal: 240,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 260
        },
        customer: {
          name: "\u0628\u0634\u0627\u0631 \u0639\u0627\u062F\u0644",
          phone: "0590000021",
          email: "customer12@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 13",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1057",
        user: "customer3@example.com",
        daysAgo: 25,
        time: "11:00",
        items: [
          {
            id: 4,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0641\u0636\u0629 \u0628\u062D\u062C\u0631 \u0627\u0644\u0639\u0642\u064A\u0642",
            price: 240,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 240,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 260
        },
        customer: {
          name: "\u0644\u064A\u0627\u0646 \u064A\u0648\u0633\u0641",
          phone: "0590000012",
          email: "customer3@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 5",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1058",
        user: "customer11@example.com",
        daysAgo: 25,
        time: "10:24",
        items: [
          {
            id: 16,
            name: "\u0633\u0627\u0639\u0629 \u0628\u0633\u0648\u0627\u0631 \u062C\u0644\u062F\u064A",
            price: 340,
            qty: 1
          },
          {
            id: 5,
            name: "\u0633\u0648\u0627\u0631 \u0641\u0636\u0629 \u0645\u0637\u0631\u0648\u0642",
            price: 210,
            qty: 1
          },
          {
            id: 1,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0628\u0623\u062D\u062C\u0627\u0631 \u0643\u0631\u064A\u0645\u0629 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 390,
            qty: 1
          }
        ],
        totals: {
          count: 3,
          subtotal: 940,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 940
        },
        customer: {
          name: "\u0645\u0631\u064A\u0645 \u0633\u0639\u064A\u062F",
          phone: "0590000020",
          email: "customer11@example.com",
          city: "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 20",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1059",
        user: "customer13@example.com",
        daysAgo: 24,
        time: "20:23",
        items: [
          {
            id: 12,
            name: "\u0623\u0642\u0631\u0627\u0637 \u0630\u0647\u0628\u064A\u0629 \u0645\u062A\u062F\u0644\u064A\u0629",
            price: 430,
            qty: 1
          },
          {
            id: 1,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0628\u0623\u062D\u062C\u0627\u0631 \u0643\u0631\u064A\u0645\u0629 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 390,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 820,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 820
        },
        customer: {
          name: "\u0622\u064A\u0629 \u0632\u064A\u0627\u062F",
          phone: "0590000022",
          email: "customer13@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 16",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1060",
        user: "customer11@example.com",
        daysAgo: 23,
        time: "14:30",
        items: [
          {
            id: 10,
            name: "\u062E\u0627\u062A\u0645 \u0641\u0636\u0629 \u0645\u0644\u062A\u0641\u0651",
            price: 120,
            qty: 1
          },
          {
            id: 20,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0628\u0639\u062F\u0633\u0627\u062A \u0632\u0631\u0642\u0627\u0621 \u0639\u0627\u0643\u0633\u0629",
            price: 220,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 340,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 340
        },
        customer: {
          name: "\u0645\u0631\u064A\u0645 \u0633\u0639\u064A\u062F",
          phone: "0590000020",
          email: "customer11@example.com",
          city: "\u063A\u0632\u0629",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 6",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1061",
        user: "customer10@example.com",
        daysAgo: 22,
        time: "16:26",
        items: [
          {
            id: 12,
            name: "\u0623\u0642\u0631\u0627\u0637 \u0630\u0647\u0628\u064A\u0629 \u0645\u062A\u062F\u0644\u064A\u0629",
            price: 430,
            qty: 1
          },
          {
            id: 19,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0637\u064A\u0627\u0631 \u0628\u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064A",
            price: 290,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 720,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 720
        },
        customer: {
          name: "\u062E\u0627\u0644\u062F \u0645\u062D\u0645\u0648\u062F",
          phone: "0590000019",
          email: "customer10@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 5",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1062",
        user: "customer9@example.com",
        daysAgo: 21,
        time: "11:20",
        items: [
          {
            id: 3,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0648\u064A\u0644",
            price: 610,
            qty: 1
          },
          {
            id: 15,
            name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
            price: 890,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 1500,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1500
        },
        customer: {
          name: "\u062F\u0627\u0646\u0627 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
          phone: "0590000018",
          email: "customer9@example.com",
          city: "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 18",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1063",
        user: "customer7@example.com",
        daysAgo: 20,
        time: "16:25",
        items: [
          {
            id: 4,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0641\u0636\u0629 \u0628\u062D\u062C\u0631 \u0627\u0644\u0639\u0642\u064A\u0642",
            price: 240,
            qty: 1
          },
          {
            id: 19,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0637\u064A\u0627\u0631 \u0628\u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064A",
            price: 290,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 530,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 530
        },
        customer: {
          name: "\u0631\u0647\u0641 \u0639\u0644\u064A",
          phone: "0590000016",
          email: "customer7@example.com",
          city: "\u0627\u0644\u0646\u0635\u064A\u0631\u0627\u062A",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 9",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1064",
        user: "customer8@example.com",
        daysAgo: 20,
        time: "14:07",
        items: [
          {
            id: 3,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0648\u064A\u0644",
            price: 610,
            qty: 1
          },
          {
            id: 4,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0641\u0636\u0629 \u0628\u062D\u062C\u0631 \u0627\u0644\u0639\u0642\u064A\u0642",
            price: 240,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 850,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 850
        },
        customer: {
          name: "\u0639\u0645\u0631 \u062D\u0633\u0646",
          phone: "0590000017",
          email: "customer8@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 4",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1065",
        user: "customer6@example.com",
        daysAgo: 19,
        time: "14:46",
        items: [
          {
            id: 2,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0628\u064A\u0639\u064A",
            price: 520,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 520,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 520
        },
        customer: {
          name: "\u064A\u0632\u0646 \u0633\u0645\u064A\u0631",
          phone: "0590000015",
          email: "customer6@example.com",
          city: "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 15",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1066",
        user: "customer12@example.com",
        daysAgo: 18,
        time: "09:00",
        items: [
          {
            id: 2,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0628\u064A\u0639\u064A",
            price: 520,
            qty: 1
          },
          {
            id: 6,
            name: "\u0633\u0648\u0627\u0631 \u062E\u0631\u0632 \u0645\u0644\u0648\u0651\u0646",
            price: 65,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 585,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 585
        },
        customer: {
          name: "\u0628\u0634\u0627\u0631 \u0639\u0627\u062F\u0644",
          phone: "0590000021",
          email: "customer12@example.com",
          city: "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 7",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1067",
        user: "customer6@example.com",
        daysAgo: 17,
        time: "18:54",
        items: [
          {
            id: 10,
            name: "\u062E\u0627\u062A\u0645 \u0641\u0636\u0629 \u0645\u0644\u062A\u0641\u0651",
            price: 120,
            qty: 2
          }
        ],
        totals: {
          count: 2,
          subtotal: 240,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 260
        },
        customer: {
          name: "\u064A\u0632\u0646 \u0633\u0645\u064A\u0631",
          phone: "0590000015",
          email: "customer6@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 9",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1068",
        user: "customer2@example.com",
        daysAgo: 16,
        time: "10:38",
        items: [
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 690,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 690
        },
        customer: {
          name: "\u0645\u062D\u0645\u062F \u062E\u0644\u064A\u0644",
          phone: "0590000011",
          email: "customer2@example.com",
          city: "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 6",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1069",
        user: "customer1@example.com",
        daysAgo: 15,
        time: "18:22",
        items: [
          {
            id: 18,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0634\u0645\u0633\u064A\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0637\u064A\u0627\u0631",
            price: 260,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 260,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 280
        },
        customer: {
          name: "\u0633\u0627\u0631\u0629 \u0623\u062D\u0645\u062F",
          phone: "0590000010",
          email: "customer1@example.com",
          city: "\u0627\u0644\u0646\u0635\u064A\u0631\u0627\u062A",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 15",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1070",
        user: "customer1@example.com",
        daysAgo: 15,
        time: "10:59",
        items: [
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          },
          {
            id: 11,
            name: "\u062E\u0627\u062A\u0645 \u0630\u0647\u0628\u064A \u0628\u062D\u062C\u0631 \u0627\u0644\u0623\u0648\u0628\u0627\u0644",
            price: 980,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 1670,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1670
        },
        customer: {
          name: "\u0633\u0627\u0631\u0629 \u0623\u062D\u0645\u062F",
          phone: "0590000010",
          email: "customer1@example.com",
          city: "\u0627\u0644\u062E\u0644\u064A\u0644",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 11",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1071",
        user: "customer14@example.com",
        daysAgo: 14,
        time: "15:48",
        items: [
          {
            id: 15,
            name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
            price: 890,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 890,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 890
        },
        customer: {
          name: "\u0643\u0631\u064A\u0645 \u0641\u0627\u062F\u064A",
          phone: "0590000023",
          email: "customer14@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 17",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1072",
        user: "customer9@example.com",
        daysAgo: 13,
        time: "17:20",
        items: [
          {
            id: 7,
            name: "\u0633\u0648\u0627\u0631 \u0633\u0644\u0633\u0644\u0629 \u0641\u0636\u064A\u0629",
            price: 150,
            qty: 2
          }
        ],
        totals: {
          count: 2,
          subtotal: 300,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 300
        },
        customer: {
          name: "\u062F\u0627\u0646\u0627 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
          phone: "0590000018",
          email: "customer9@example.com",
          city: "\u0627\u0644\u062E\u0644\u064A\u0644",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 17",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1073",
        user: "customer9@example.com",
        daysAgo: 12,
        time: "17:28",
        items: [
          {
            id: 2,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0628\u064A\u0639\u064A",
            price: 520,
            qty: 1
          },
          {
            id: 14,
            name: "\u0633\u0627\u0639\u0629 \u0641\u0636\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629",
            price: 560,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 1080,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1080
        },
        customer: {
          name: "\u062F\u0627\u0646\u0627 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
          phone: "0590000018",
          email: "customer9@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 17",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1074",
        user: "customer5@example.com",
        daysAgo: 11,
        time: "13:34",
        items: [
          {
            id: 4,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0641\u0636\u0629 \u0628\u062D\u062C\u0631 \u0627\u0644\u0639\u0642\u064A\u0642",
            price: 240,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 240,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 260
        },
        customer: {
          name: "\u0646\u0648\u0631 \u0627\u0644\u0647\u062F\u0649",
          phone: "0590000014",
          email: "customer5@example.com",
          city: "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 13",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1075",
        user: "customer9@example.com",
        daysAgo: 10,
        time: "09:49",
        items: [
          {
            id: 19,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0637\u064A\u0627\u0631 \u0628\u0625\u0637\u0627\u0631 \u0630\u0647\u0628\u064A",
            price: 290,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 290,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 310
        },
        customer: {
          name: "\u062F\u0627\u0646\u0627 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
          phone: "0590000018",
          email: "customer9@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 7",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "cancelled",
        stockApplied: false
      },
      {
        id: "LM-D1076",
        user: "customer6@example.com",
        daysAgo: 10,
        time: "11:04",
        items: [
          {
            id: 13,
            name: "\u0637\u0642\u0645 \u0623\u0642\u0631\u0627\u0637 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 95,
            qty: 1
          },
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 785,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 785
        },
        customer: {
          name: "\u064A\u0632\u0646 \u0633\u0645\u064A\u0631",
          phone: "0590000015",
          email: "customer6@example.com",
          city: "\u0627\u0644\u0646\u0635\u064A\u0631\u0627\u062A",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 3",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1077",
        user: "customer3@example.com",
        daysAgo: 9,
        time: "16:48",
        items: [
          {
            id: 18,
            name: "\u0646\u0638\u0627\u0631\u0629 \u0634\u0645\u0633\u064A\u0629 \u0628\u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0637\u064A\u0627\u0631",
            price: 260,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 260,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 280
        },
        customer: {
          name: "\u0644\u064A\u0627\u0646 \u064A\u0648\u0633\u0641",
          phone: "0590000012",
          email: "customer3@example.com",
          city: "\u0631\u0641\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 17",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1078",
        user: "customer8@example.com",
        daysAgo: 8,
        time: "14:28",
        items: [
          {
            id: 7,
            name: "\u0633\u0648\u0627\u0631 \u0633\u0644\u0633\u0644\u0629 \u0641\u0636\u064A\u0629",
            price: 150,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 150,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 20,
          total: 170
        },
        customer: {
          name: "\u0639\u0645\u0631 \u062D\u0633\u0646",
          phone: "0590000017",
          email: "customer8@example.com",
          city: "\u062E\u0627\u0646\u064A\u0648\u0646\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 11",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1079",
        user: "customer12@example.com",
        daysAgo: 7,
        time: "20:08",
        items: [
          {
            id: 3,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0648\u064A\u0644",
            price: 610,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 610,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 610
        },
        customer: {
          name: "\u0628\u0634\u0627\u0631 \u0639\u0627\u062F\u0644",
          phone: "0590000021",
          email: "customer12@example.com",
          city: "\u0646\u0627\u0628\u0644\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 2",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "delivered",
        stockApplied: true
      },
      {
        id: "LM-D1080",
        user: "customer6@example.com",
        daysAgo: 6,
        time: "10:40",
        items: [
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          },
          {
            id: 16,
            name: "\u0633\u0627\u0639\u0629 \u0628\u0633\u0648\u0627\u0631 \u062C\u0644\u062F\u064A",
            price: 340,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 1030,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1030
        },
        customer: {
          name: "\u064A\u0632\u0646 \u0633\u0645\u064A\u0631",
          phone: "0590000015",
          email: "customer6@example.com",
          city: "\u0631\u0641\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 5",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "processing",
        stockApplied: true
      },
      {
        id: "LM-D1081",
        user: "customer9@example.com",
        daysAgo: 5,
        time: "14:36",
        items: [
          {
            id: 10,
            name: "\u062E\u0627\u062A\u0645 \u0641\u0636\u0629 \u0645\u0644\u062A\u0641\u0651",
            price: 120,
            qty: 1
          },
          {
            id: 1,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0628\u0623\u062D\u062C\u0627\u0631 \u0643\u0631\u064A\u0645\u0629 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 390,
            qty: 1
          },
          {
            id: 15,
            name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
            price: 890,
            qty: 1
          }
        ],
        totals: {
          count: 3,
          subtotal: 1400,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 1400
        },
        customer: {
          name: "\u062F\u0627\u0646\u0627 \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
          phone: "0590000018",
          email: "customer9@example.com",
          city: "\u0646\u0627\u0628\u0644\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 14",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "processing",
        stockApplied: true
      },
      {
        id: "LM-D1082",
        user: "customer7@example.com",
        daysAgo: 5,
        time: "17:51",
        items: [
          {
            id: 1,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0628\u0623\u062D\u062C\u0627\u0631 \u0643\u0631\u064A\u0645\u0629 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 390,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 390,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 390
        },
        customer: {
          name: "\u0631\u0647\u0641 \u0639\u0644\u064A",
          phone: "0590000016",
          email: "customer7@example.com",
          city: "\u0646\u0627\u0628\u0644\u0633",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 10",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "pending",
        stockApplied: true
      },
      {
        id: "LM-D1083",
        user: "customer13@example.com",
        daysAgo: 4,
        time: "12:12",
        items: [
          {
            id: 1,
            name: "\u0642\u0644\u0627\u062F\u0629 \u0628\u0623\u062D\u062C\u0627\u0631 \u0643\u0631\u064A\u0645\u0629 \u0645\u0644\u0648\u0651\u0646\u0629",
            price: 390,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 390,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 390
        },
        customer: {
          name: "\u0622\u064A\u0629 \u0632\u064A\u0627\u062F",
          phone: "0590000022",
          email: "customer13@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 14",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "processing",
        stockApplied: true
      },
      {
        id: "LM-D1084",
        user: "customer14@example.com",
        daysAgo: 3,
        time: "20:38",
        items: [
          {
            id: 17,
            name: "\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629",
            price: 690,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 690,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 690
        },
        customer: {
          name: "\u0643\u0631\u064A\u0645 \u0641\u0627\u062F\u064A",
          phone: "0590000023",
          email: "customer14@example.com",
          city: "\u0627\u0644\u062E\u0644\u064A\u0644",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 13",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "processing",
        stockApplied: true
      },
      {
        id: "LM-D1085",
        user: "customer4@example.com",
        daysAgo: 2,
        time: "20:06",
        items: [
          {
            id: 15,
            name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
            price: 890,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 890,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 890
        },
        customer: {
          name: "\u0623\u062D\u0645\u062F \u0646\u0627\u0635\u0631",
          phone: "0590000013",
          email: "customer4@example.com",
          city: "\u0627\u0644\u062E\u0644\u064A\u0644",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 13",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "pending",
        stockApplied: true
      },
      {
        id: "LM-D1086",
        user: "customer12@example.com",
        daysAgo: 1,
        time: "18:37",
        items: [
          {
            id: 14,
            name: "\u0633\u0627\u0639\u0629 \u0641\u0636\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629",
            price: 560,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 560,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 560
        },
        customer: {
          name: "\u0628\u0634\u0627\u0631 \u0639\u0627\u062F\u0644",
          phone: "0590000021",
          email: "customer12@example.com",
          city: "\u0627\u0644\u0646\u0635\u064A\u0631\u0627\u062A",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 9",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "pending",
        stockApplied: true
      },
      {
        id: "LM-D1087",
        user: "customer10@example.com",
        daysAgo: 1,
        time: "17:09",
        items: [
          {
            id: 2,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0628\u064A\u0639\u064A",
            price: 520,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 520,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 520
        },
        customer: {
          name: "\u062E\u0627\u0644\u062F \u0645\u062D\u0645\u0648\u062F",
          phone: "0590000019",
          email: "customer10@example.com",
          city: "\u0631\u0641\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 9",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "pending",
        stockApplied: true
      },
      {
        id: "LM-D1088",
        user: "customer11@example.com",
        daysAgo: 0,
        time: "18:29",
        items: [
          {
            id: 3,
            name: "\u0639\u0642\u062F \u0644\u0624\u0644\u0624 \u0637\u0648\u064A\u0644",
            price: 610,
            qty: 1
          },
          {
            id: 16,
            name: "\u0633\u0627\u0639\u0629 \u0628\u0633\u0648\u0627\u0631 \u062C\u0644\u062F\u064A",
            price: 340,
            qty: 1
          }
        ],
        totals: {
          count: 2,
          subtotal: 950,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 950
        },
        customer: {
          name: "\u0645\u0631\u064A\u0645 \u0633\u0639\u064A\u062F",
          phone: "0590000020",
          email: "customer11@example.com",
          city: "\u0631\u0641\u062D",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 6",
          notes: ""
        },
        payment: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)",
        status: "pending",
        stockApplied: true
      },
      {
        id: "LM-D1089",
        user: "customer8@example.com",
        daysAgo: 0,
        time: "17:45",
        items: [
          {
            id: 15,
            name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
            price: 890,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 890,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 890
        },
        customer: {
          name: "\u0639\u0645\u0631 \u062D\u0633\u0646",
          phone: "0590000017",
          email: "customer8@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 17",
          notes: ""
        },
        payment: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
        status: "pending",
        stockApplied: true
      },
      {
        id: "LM-D1090",
        user: "customer14@example.com",
        daysAgo: 0,
        time: "14:26",
        items: [
          {
            id: 15,
            name: "\u0633\u0627\u0639\u0629 \u0643\u0631\u0648\u0646\u0648\u063A\u0631\u0627\u0641 \u0630\u0647\u0628\u064A\u0629",
            price: 890,
            qty: 1
          }
        ],
        totals: {
          count: 1,
          subtotal: 890,
          code: null,
          discount: 0,
          couponNote: "",
          shipping: 0,
          total: 890
        },
        customer: {
          name: "\u0643\u0631\u064A\u0645 \u0641\u0627\u062F\u064A",
          phone: "0590000023",
          email: "customer14@example.com",
          city: "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647",
          address: "\u0639\u0646\u0648\u0627\u0646 \u062A\u062C\u0631\u064A\u0628\u064A \u2014 \u0634\u0627\u0631\u0639 \u0631\u0642\u0645 12",
          notes: ""
        },
        payment: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A) \u062A\u0646\u062A\u0647\u064A \u0628\u0640 4242",
        status: "pending",
        stockApplied: true
      }
    ]
  };

  // js/data/seed.js
  function toDate({ daysAgo, time }, now) {
    const [hours, minutes] = time.split(":").map(Number);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);
    date.setHours(hours, minutes, 0, 0);
    return date > now ? new Date(now.getTime() - minutes * 6e4) : date;
  }
  function hydrate(seed, now = /* @__PURE__ */ new Date()) {
    return {
      categories: structuredClone(seed.categories),
      products: structuredClone(seed.products),
      orders: seed.orders.map(({ daysAgo, time, ...order }) => ({ ...order, date: toDate({ daysAgo, time }, now).toISOString() }))
    };
  }

  // js/data/local-source.js
  var seeding = null;
  var isValid = (db) => ["categories", "products", "orders"].every((key) => Array.isArray(db?.[key]));
  async function fetchSeed() {
    if (location.protocol === "file:") return db_default;
    const response = await fetch("data/db.json");
    if (!response.ok) throw new Error(`\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u0629 (\u0631\u0645\u0632 ${response.status})`);
    return response.json();
  }
  var legacyOrders = () => {
    const orders = read(KEYS.orders, []);
    return Array.isArray(orders) ? orders.map((o) => ({ ...o, status: "pending", stockApplied: false })) : [];
  };
  async function createDb() {
    const db = hydrate(await fetchSeed());
    db.orders.push(...legacyOrders());
    save(db);
    return db;
  }
  function save(db) {
    try {
      write(KEYS.db, db);
    } catch {
      throw new Error("\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0645\u062A\u0644\u0626\u0629\u060C \u0627\u0633\u062A\u062E\u062F\u0645 \u0635\u0648\u0631\u0629 \u0623\u0635\u063A\u0631 \u0623\u0648 \u0623\u0639\u062F \u0636\u0628\u0637 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A");
    }
  }
  async function open() {
    const db = read(KEYS.db, null);
    if (isValid(db)) return db;
    seeding ?? (seeding = createDb().finally(() => {
      seeding = null;
    }));
    return seeding;
  }
  function indexOf(list, id) {
    const index = list.findIndex((x) => String(x.id) === String(id));
    if (index === -1) throw new Error("\u0627\u0644\u0639\u0646\u0635\u0631 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u060C \u0631\u0628\u0645\u0627 \u062D\u064F\u0630\u0641 \u0645\u0646 \u0646\u0627\u0641\u0630\u0629 \u0623\u062E\u0631\u0649");
    return index;
  }
  var localSource = {
    mode: "local",
    async list(resource) {
      return (await open())[resource];
    },
    async create(resource, data) {
      const db = await open();
      db[resource].push(data);
      save(db);
      return data;
    },
    async update(resource, id, patch) {
      const db = await open();
      const index = indexOf(db[resource], id);
      db[resource][index] = { ...db[resource][index], ...patch };
      save(db);
      return db[resource][index];
    },
    async remove(resource, id) {
      const db = await open();
      db[resource].splice(indexOf(db[resource], id), 1);
      save(db);
    },
    reset() {
      remove(KEYS.db);
      remove(KEYS.orders);
    }
  };

  // js/data/store.js
  var cache = /* @__PURE__ */ new Map();
  var sourcePromise = null;
  var simulate = new URLSearchParams(location.search).get("simulate");
  var failNext = simulate === "error";
  async function detectSource() {
    if (location.protocol === "file:") return localSource;
    let response;
    try {
      response = await fetch("api/health");
    } catch {
      throw new Error("\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u062E\u0627\u062F\u0645\u060C \u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u062A\u0634\u063A\u064A\u0644\u0647 \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629");
    }
    const isServer = response.ok && response.headers.get("content-type")?.includes("json");
    return isServer ? restSource : localSource;
  }
  function getSource() {
    sourcePromise ?? (sourcePromise = detectSource().catch((error) => {
      sourcePromise = null;
      throw error;
    }));
    return sourcePromise;
  }
  async function fetchList(resource) {
    if (simulate === "slow") await new Promise((resolve) => setTimeout(resolve, 2e3));
    if (failNext) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      failNext = false;
      throw new Error("\u062E\u0637\u0623 \u062A\u062C\u0631\u064A\u0628\u064A: \u062A\u0639\u0630\u0651\u0631 \u062C\u0644\u0628 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A. \u0627\u0636\u063A\u0637 \xAB\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629\xBB");
    }
    if (simulate === "empty" && resource !== "categories") return [];
    const list = await (await getSource()).list(resource);
    if (!Array.isArray(list)) throw new Error("\u0648\u0635\u0644\u062A \u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629 \u0645\u0646 \u0627\u0644\u062E\u0627\u062F\u0645");
    return list;
  }
  function load(resource) {
    if (!cache.has(resource)) {
      cache.set(resource, fetchList(resource).catch((error) => {
        cache.delete(resource);
        throw error;
      }));
    }
    return cache.get(resource);
  }
  function refresh(resource) {
    cache.delete(resource);
    return load(resource);
  }
  function announce(resource) {
    write(KEYS.signal, { resource, at: Date.now() });
    window.dispatchEvent(new CustomEvent("lamsa:data", { detail: { resource } }));
  }
  function patchCache(resource, change) {
    if (cache.has(resource)) cache.set(resource, cache.get(resource).then(change));
  }
  var sameId = (a, b) => String(a) === String(b);
  async function create(resource, data) {
    const saved = await (await getSource()).create(resource, data);
    patchCache(resource, (list) => [...list.filter((x) => !sameId(x.id, saved.id)), saved]);
    announce(resource);
    return saved;
  }
  async function update(resource, id, patch) {
    const saved = await (await getSource()).update(resource, id, patch);
    patchCache(resource, (list) => list.map((x) => sameId(x.id, id) ? saved : x));
    announce(resource);
    return saved;
  }
  async function destroy(resource, id) {
    await (await getSource()).remove(resource, id);
    patchCache(resource, (list) => list.filter((x) => !sameId(x.id, id)));
    announce(resource);
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== KEYS.signal || !e.newValue) return;
    const { resource } = JSON.parse(e.newValue);
    cache.delete(resource);
    window.dispatchEvent(new CustomEvent("lamsa:data", { detail: { resource, remote: true } }));
  });

  // js/config.js
  var LOW_STOCK = 5;
  var PAGE_SIZE = 8;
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

  // js/stock.js
  function stockStatus(product) {
    if (!product.available) return "off";
    if (product.quantity <= 0) return "out";
    return product.quantity < LOW_STOCK ? "low" : "in";
  }

  // js/cart.js
  var SHIPPING = Object.freeze({ fee: 20, freeFrom: 300 });
  var COUPONS = Object.freeze({
    LAMSA10: { type: "percent", value: 10, label: "\u062E\u0635\u0645 10% \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628" },
    WELCOME50: { type: "fixed", value: 50, min: 200, label: "\u062E\u0635\u0645 50 \u20AA \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0645\u0646 200 \u20AA" }
  });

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
      const next = current() === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      write(KEYS.theme, next);
      paint(button);
    });
    window.addEventListener("storage", (e) => {
      if (e.key !== KEYS.theme) return;
      document.documentElement.dataset.theme = read(KEYS.theme, "light");
      paint(button);
    });
  }

  // js/auth.js
  var getUsers = () => {
    const users = read(KEYS.users, []);
    return Array.isArray(users) ? users : [];
  };
  var publicUser = ({ name, email }) => ({ name, email });
  var DEMO_ADMIN = Object.freeze({ name: "\u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u062A\u062C\u0631", email: "admin@lamsa.example" });
  function currentUser() {
    const session = read(KEYS.session, null);
    const user = session && getUsers().find((u) => u.email === session.email);
    return user ? publicUser(user) : null;
  }
  var logout = () => remove(KEYS.session);
  function requireUser() {
    const user = currentUser();
    if (!user) location.replace(`login.html?next=${encodeURIComponent(location.pathname.split("/").pop() + location.search)}`);
    return user;
  }

  // js/ui.js
  var $ = (selector, root = document) => root.querySelector(selector);
  var formatPrice = (value) => `${value.toLocaleString("en-US")} \u20AA`;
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
  var loadingBlock = (text = "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0645\u064A\u0644\u2026") => `<div class="state" aria-busy="true"><span class="spinner" aria-hidden="true"></span><p>${text}</p></div>`;
  var errorState = (message) => `<div class="state state-error" role="alert">
  <span class="state-icon" aria-hidden="true">${ICONS.alert}</span>
  <h2>\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A</h2>
  <p>${escapeHtml(message)}</p>
  <button type="button" class="btn btn-primary" data-retry>\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629</button>
</div>`;
  var emptyState = ({ title, text, action, icon = "cart" }) => `<div class="empty">
  <span class="empty-icon pattern-light" aria-hidden="true">${ICONS[icon]}</span>
  <h2>${title}</h2>
  <p>${text}</p>
  ${action ? `<a href="${action.href}" class="btn btn-primary">${action.label}</a>` : ""}
</div>`;
  var params = () => new URLSearchParams(location.search);

  // js/services/products.js
  var listProducts = () => load("products");
  var listCategories = () => load("categories");
  var createProduct = (data) => create("products", { ...data, id: Date.now() });
  var updateProduct = (id, data) => update("products", id, data);
  var deleteProduct = (id) => destroy("products", id);

  // js/services/orders.js
  var listOrders = () => load("orders");

  // js/admin/icons.js
  var svg2 = (body) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  var ICONS2 = {
    ...ICONS,
    dashboard: svg2('<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'),
    box: svg2('<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>'),
    orders: svg2('<path d="M9 4h6v3H9z"/><path d="M15 5h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3M9 12h6M9 16h4"/>'),
    store: svg2('<path d="M4 10v10h16V10M2 10l2-6h16l2 6H2z"/><path d="M10 20v-5h4v5"/>'),
    plus: svg2('<path d="M12 5v14M5 12h14"/>'),
    edit: svg2('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
    eye: svg2('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    close: svg2('<path d="M18 6 6 18M6 6l12 12"/>'),
    clock: svg2('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    pause: svg2('<circle cx="12" cy="12" r="10"/><path d="M10 9v6M14 9v6"/>'),
    download: svg2('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'),
    refresh: svg2('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8M21 3v5h-5"/>'),
    money: svg2('<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>'),
    prev: svg2('<path d="m9 18 6-6-6-6"/>'),
    next: svg2('<path d="m15 18-6-6 6-6"/>')
  };

  // js/admin/dialog.js
  function openDialog({ title, body, className = "" }) {
    const opener = document.activeElement;
    const dialog = document.createElement("dialog");
    dialog.className = `modal ${className}`;
    dialog.setAttribute("aria-labelledby", "modal-title");
    dialog.innerHTML = `
    <div class="modal-head">
      <h2 id="modal-title">${title}</h2>
      <button type="button" class="icon-btn" data-close aria-label="\u0625\u063A\u0644\u0627\u0642">${ICONS2.close}</button>
    </div>
    <div class="modal-body">${body}</div>`;
    document.body.append(dialog);
    dialog.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]") || e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      dialog.remove();
      if (opener?.isConnected) opener.focus();
      else document.querySelector(`[data-focus="${opener?.dataset?.focus}"]`)?.focus();
    });
    dialog.showModal();
    return dialog;
  }
  function confirmDialog({ title, message, confirmLabel = "\u062A\u0623\u0643\u064A\u062F" }) {
    return new Promise((resolve) => {
      const dialog = openDialog({
        title,
        className: "modal-sm",
        body: `<p>${message}</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-danger" data-confirm>${confirmLabel}</button>
          <button type="button" class="btn btn-outline" data-close autofocus>\u062A\u0631\u0627\u062C\u0639</button>
        </div>`
      });
      let confirmed = false;
      dialog.querySelector("[data-confirm]").addEventListener("click", () => {
        confirmed = true;
        dialog.close();
      });
      dialog.addEventListener("close", () => resolve(confirmed));
    });
  }

  // js/admin/layout.js
  var NAV = [
    { href: "admin.html", label: "\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A", page: "admin", icon: "dashboard" },
    { href: "admin-products.html", label: "\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A", page: "admin-products", icon: "box" },
    { href: "admin-orders.html", label: "\u0627\u0644\u0637\u0644\u0628\u0627\u062A", page: "admin-orders", icon: "orders" },
    { href: "index.html", label: "\u0639\u0631\u0636 \u0627\u0644\u0645\u062A\u062C\u0631", page: "store", icon: "store" }
  ];
  function sidebarHtml(page) {
    return `
    <a href="admin.html" class="sidebar-brand">
      <img src="images/logo.svg" alt="" width="44" height="44">
      <span class="label"><b>\u0644\u0645\u0633\u0629</b><small>\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645</small></span>
    </a>
    <nav aria-label="\u0623\u0642\u0633\u0627\u0645 \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645"><ul>${NAV.map((l) => `
      <li><a href="${l.href}" title="${l.label}"${l.page === page ? ' aria-current="page"' : ""}>
        ${ICONS2[l.icon]}<span class="label">${l.label}</span>${l.page === "admin-orders" ? '<span class="nav-badge" data-pending hidden></span>' : ""}
      </a></li>`).join("")}
    </ul></nav>
    <div class="sidebar-foot">
      <p class="source label" data-source></p>
      <button type="button" class="side-btn" data-reset hidden title="\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u0629">${ICONS2.refresh}<span class="label">\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A</span></button>
      <button type="button" class="side-btn" data-logout title="\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C">${ICONS2.logout}<span class="label">\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C</span></button>
    </div>`;
  }
  function topbarHtml(user) {
    return `
    <button type="button" class="icon-btn" data-toggle-sidebar aria-controls="sidebar">${ICONS2.menu}</button>
    <form class="search global-search" role="search" data-global-search>
      <label for="admin-search" class="sr-only">\u0628\u062D\u062B \u0641\u064A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0648\u0627\u0644\u0637\u0644\u0628\u0627\u062A</label>
      ${ICONS2.search}
      <input id="admin-search" type="search" class="input" placeholder="\u0627\u0628\u062D\u062B \u0639\u0646 \u0645\u0646\u062A\u062C \u0623\u0648 \u0637\u0644\u0628\u2026" autocomplete="off">
      <div class="search-results" data-results hidden></div>
    </form>
    <button type="button" class="icon-btn" data-refresh aria-label="\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A" title="\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A">${ICONS2.refresh}</button>
    <button type="button" class="icon-btn" data-theme-toggle></button>
    <div class="admin-user">
      <span class="avatar" aria-hidden="true">${escapeHtml(user.name.trim()[0])}</span>
      <span class="admin-name"><b>${escapeHtml(user.name)}</b><small>\u062D\u0633\u0627\u0628 \u062A\u062C\u0631\u064A\u0628\u064A</small></span>
    </div>`;
  }
  function bindSidebar() {
    const app = $(".admin-app");
    const sidebar = $("#sidebar");
    const toggle = $("[data-toggle-sidebar]");
    const backdrop = $("[data-backdrop]");
    const desktop = matchMedia("(min-width: 64rem)");
    let drawerOpen = false;
    function apply() {
      const collapsed = read(KEYS.sidebar, false);
      const open2 = desktop.matches ? !collapsed : drawerOpen;
      app.classList.toggle("is-collapsed", desktop.matches && collapsed);
      app.classList.toggle("is-drawer-open", !desktop.matches && drawerOpen);
      backdrop.hidden = desktop.matches || !drawerOpen;
      sidebar.inert = !desktop.matches && !drawerOpen;
      $(".admin-main").inert = !desktop.matches && drawerOpen;
      toggle.setAttribute("aria-expanded", String(open2));
      toggle.setAttribute("aria-label", open2 ? "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629" : "\u0641\u062A\u062D \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629");
    }
    function setDrawer(open2) {
      drawerOpen = open2;
      apply();
      if (open2) sidebar.querySelector("a").focus();
      else toggle.focus();
    }
    toggle.addEventListener("click", () => {
      if (!desktop.matches) return setDrawer(!drawerOpen);
      write(KEYS.sidebar, !read(KEYS.sidebar, false));
      apply();
    });
    backdrop.addEventListener("click", () => setDrawer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawerOpen && !desktop.matches) setDrawer(false);
    });
    desktop.addEventListener("change", () => {
      drawerOpen = false;
      apply();
    });
    apply();
  }
  function bindSearch() {
    const form = $("[data-global-search]");
    const input = $("#admin-search");
    const results = $("[data-results]");
    async function search() {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        results.hidden = true;
        return;
      }
      try {
        const [products, orders] = await Promise.all([listProducts(), listOrders()]);
        const foundProducts = products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 5);
        const foundOrders = orders.filter((o) => `${o.id} ${o.customer.name}`.toLowerCase().includes(q)).slice(0, 5);
        results.innerHTML = [
          foundProducts.length ? `<p>\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A</p>${foundProducts.map((p) => `<a href="admin-products.html?edit=${p.id}">${escapeHtml(p.name)}<small>${formatPrice(p.price)}</small></a>`).join("")}` : "",
          foundOrders.length ? `<p>\u0627\u0644\u0637\u0644\u0628\u0627\u062A</p>${foundOrders.map((o) => `<a href="admin-orders.html?order=${encodeURIComponent(o.id)}"><bdi>${escapeHtml(o.id)}</bdi><small>${escapeHtml(o.customer.name)}</small></a>`).join("")}` : ""
        ].join("") || "<p>\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C</p>";
        results.hidden = false;
      } catch (error) {
        results.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
        results.hidden = false;
      }
    }
    input.addEventListener("input", search);
    input.addEventListener("focus", search);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      results.querySelector("a")?.click();
    });
    form.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      results.hidden = true;
      input.focus();
    });
    form.addEventListener("focusout", (e) => {
      if (!form.contains(e.relatedTarget)) results.hidden = true;
    });
  }
  async function updatePending() {
    try {
      const count = (await listOrders()).filter((o) => o.status === "pending").length;
      const badge = $("[data-pending]");
      badge.textContent = count;
      badge.hidden = count === 0;
      badge.setAttribute("aria-label", `${count} \u0637\u0644\u0628 \u0642\u064A\u062F \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631`);
    } catch {
    }
  }
  function renderAdmin(page) {
    const user = requireUser();
    if (!user) return null;
    $("#sidebar").innerHTML = sidebarHtml(page);
    $("[data-topbar]").innerHTML = topbarHtml(user);
    bindSidebar();
    bindSearch();
    bindThemeToggle($("[data-theme-toggle]"));
    $("[data-logout]").addEventListener("click", () => {
      logout();
      location.assign("index.html");
    });
    $("[data-refresh]").addEventListener("click", async () => {
      try {
        await Promise.all([refresh("categories"), refresh("products"), refresh("orders")]);
        window.dispatchEvent(new CustomEvent("lamsa:data", { detail: {} }));
        toast("\u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A");
      } catch (error) {
        toast(error.message, { type: "error" });
      }
    });
    getSource().then((source) => {
      $("[data-source]").textContent = source.mode === "server" ? "\u25CF \u0645\u0635\u062F\u0631 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A: JSON Server" : "\u25CF \u0645\u0635\u062F\u0631 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A: \u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0645\u062A\u0635\u0641\u062D";
      if (source.mode !== "local") return;
      const reset = $("[data-reset]");
      reset.hidden = false;
      reset.addEventListener("click", async () => {
        if (!await confirmDialog({ title: "\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", message: "\u0633\u062A\u064F\u062D\u0630\u0641 \u0643\u0644 \u062A\u0639\u062F\u064A\u0644\u0627\u062A\u0643 \u0648\u0637\u0644\u0628\u0627\u062A\u0643 \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0648\u062A\u0639\u0648\u062F \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u0635\u0644\u064A\u0629.", confirmLabel: "\u0623\u0639\u062F \u0627\u0644\u0636\u0628\u0637" })) return;
        source.reset();
        location.reload();
      });
    }).catch(() => {
    });
    updatePending();
    window.addEventListener("lamsa:data", updatePending);
    return user;
  }

  // js/admin/view.js
  function createView(container, fetchData, render, loadingText) {
    let token = 0;
    let timer = null;
    let data = null;
    function paint2() {
      if (!data) return;
      const focusKey = container.contains(document.activeElement) ? document.activeElement.dataset.focus : null;
      render(data);
      if (focusKey) container.querySelector(`[data-focus="${focusKey}"]`)?.focus();
    }
    async function run({ silent = false } = {}) {
      const mine = ++token;
      if (!silent) container.innerHTML = loadingBlock(loadingText);
      try {
        const result = await fetchData();
        if (mine !== token) return;
        data = result;
        paint2();
      } catch (error) {
        if (mine !== token) return;
        console.error(error);
        data = null;
        container.innerHTML = errorState(error.message);
        container.querySelector("[data-retry]").addEventListener("click", () => run(), { once: true });
      }
    }
    window.addEventListener("lamsa:data", () => {
      clearTimeout(timer);
      timer = setTimeout(() => run({ silent: true }), 60);
    });
    run();
    return { paint: paint2, reload: () => run(), get data() {
      return data;
    } };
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
    function check(field2) {
      const message = field2.matches(":disabled") ? "" : schema[field2.name](field2.value, form);
      field2.setAttribute("aria-invalid", String(Boolean(message)));
      const slot = form.querySelector(`#${field2.id}-error`);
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
  var field = ({ id, label, type = "text", autocomplete = "", dir = "", placeholder = "", value = "" }) => `
  <div class="field">
    <label for="${id}">${label}</label>
    <input id="${id}" name="${id}" type="${type}" class="input"${autocomplete ? ` autocomplete="${autocomplete}"` : ""}${dir ? ` dir="${dir}"` : ""}${placeholder ? ` placeholder="${placeholder}"` : ""} value="${String(value).replace(/[&"<>]/g, (c) => `&#${c.charCodeAt(0)};`)}" aria-describedby="${id}-error">
    <span class="error" id="${id}-error"></span>
  </div>`;

  // js/admin/product-form.js
  var IMAGE_URL = /^(https?:\/\/\S+|images\/[\w\-./]+)$/i;
  async function resizeImage(file, max = 700) {
    if (!file.type.startsWith("image/")) throw new Error("\u0627\u062E\u062A\u0631 \u0645\u0644\u0641 \u0635\u0648\u0631\u0629");
    if (file.size > 8 * 1024 * 1024) throw new Error("\u062D\u062C\u0645 \u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0643\u0628\u0631 \u0645\u0646 8MB");
    const bitmap = await createImageBitmap(file).catch(() => {
      throw new Error("\u062A\u0639\u0630\u0651\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0635\u0648\u0631\u0629");
    });
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    const canvas = Object.assign(document.createElement("canvas"), { width: Math.round(bitmap.width * scale), height: Math.round(bitmap.height * scale) });
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.8);
  }
  var number = (value) => value.trim() === "" ? NaN : Number(value);
  async function openProductForm(id) {
    let categories, products;
    try {
      ;
      [categories, products] = await Promise.all([listCategories(), listProducts()]);
    } catch (error) {
      toast(error.message, { type: "error" });
      return;
    }
    const product = id ? products.find((p2) => p2.id === id) : null;
    if (id && !product) {
      toast("\u0627\u0644\u0645\u0646\u062A\u062C \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F", { type: "error" });
      return;
    }
    const p = product ?? { name: "", category: "", price: "", quantity: "", available: true, image: "", badge: "", material: "", warranty: "", description: "" };
    const isUpload = p.image.startsWith("data:");
    let uploaded = isUpload ? p.image : "";
    const dialog = openDialog({
      title: product ? "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u0646\u062A\u062C" : "\u0625\u0636\u0627\u0641\u0629 \u0645\u0646\u062A\u062C \u062C\u062F\u064A\u062F",
      body: `<form class="stack" data-product-form novalidate>
      ${field({ id: "name", label: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062A\u062C", value: p.name })}
      <div class="form-row">
        <div class="field">
          <label for="category">\u0627\u0644\u062A\u0635\u0646\u064A\u0641</label>
          <select id="category" name="category" class="input" aria-describedby="category-error">
            <option value="">\u0627\u062E\u062A\u0631 \u0627\u0644\u062A\u0635\u0646\u064A\u0641</option>
            ${categories.map((c) => `<option value="${escapeHtml(c.id)}"${c.id === p.category ? " selected" : ""}>${escapeHtml(c.name)}</option>`).join("")}
          </select>
          <span class="error" id="category-error"></span>
        </div>
        ${field({ id: "price", label: "\u0627\u0644\u0633\u0639\u0631 (\u20AA)", type: "number", dir: "ltr", value: p.price })}
      </div>
      <div class="form-row">
        ${field({ id: "quantity", label: "\u0627\u0644\u0643\u0645\u064A\u0629", type: "number", dir: "ltr", value: p.quantity })}
        <div class="field">
          <label for="available">\u062D\u0627\u0644\u0629 \u0627\u0644\u062A\u0648\u0641\u0631</label>
          <select id="available" name="available" class="input">
            <option value="true"${p.available ? " selected" : ""}>\u0645\u062A\u0627\u062D \u0644\u0644\u0628\u064A\u0639</option>
            <option value="false"${p.available ? "" : " selected"}>\u0627\u0644\u0628\u064A\u0639 \u0645\u0648\u0642\u0648\u0641</option>
          </select>
        </div>
      </div>
      <div class="image-field">
        <img data-preview src="${escapeHtml(p.image || "images/logo.svg")}" alt="\u0645\u0639\u0627\u064A\u0646\u0629 \u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0646\u062A\u062C" width="96" height="96">
        <div>
          ${field({ id: "image", label: "\u0631\u0627\u0628\u0637 \u0627\u0644\u0635\u0648\u0631\u0629", dir: "ltr", placeholder: "https://\u2026 \u0623\u0648 images/products/p1.jpg", value: isUpload ? "\u0635\u0648\u0631\u0629 \u0645\u0631\u0641\u0648\u0639\u0629" : p.image })}
          <label class="file-label" for="upload">\u0623\u0648 \u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0645\u0646 \u062C\u0647\u0627\u0632\u0643</label>
          <input id="upload" type="file" accept="image/*" data-upload>
        </div>
      </div>
      <details class="extra"${p.description ? " open" : ""}>
        <summary>\u062A\u0641\u0627\u0635\u064A\u0644 \u0625\u0636\u0627\u0641\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629)</summary>
        <div class="stack">
          <div class="form-row">
            ${field({ id: "material", label: "\u0627\u0644\u062E\u0627\u0645\u0629", value: p.material ?? "" })}
            ${field({ id: "warranty", label: "\u0627\u0644\u0636\u0645\u0627\u0646", value: p.warranty ?? "" })}
          </div>
          ${field({ id: "badge", label: "\u0634\u0627\u0631\u0629 \u0645\u0645\u064A\u0632\u0629 (\u0645\u062B\u0644: \u062C\u062F\u064A\u062F)", value: p.badge ?? "" })}
          <div class="field">
            <label for="description">\u0627\u0644\u0648\u0635\u0641</label>
            <textarea id="description" name="description" class="input" maxlength="400">${escapeHtml(p.description)}</textarea>
          </div>
        </div>
      </details>
      <p class="form-error" role="alert" data-form-error hidden></p>
      <div class="modal-actions">
        <button type="submit" class="btn btn-primary">${product ? "\u062D\u0641\u0638 \u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A" : "\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u0646\u062A\u062C"}</button>
        <button type="button" class="btn btn-outline" data-close>\u0625\u0644\u063A\u0627\u0621</button>
      </div>
    </form>`
    });
    const form = dialog.querySelector("form");
    form.elements.name.focus();
    const preview = dialog.querySelector("[data-preview]");
    const setPreview = (src) => {
      delete preview.dataset.fallback;
      preview.src = src;
    };
    form.elements.image.addEventListener("input", (e) => {
      uploaded = "";
      const value = e.target.value.trim();
      setPreview(IMAGE_URL.test(value) ? value : "images/logo.svg");
    });
    dialog.querySelector("[data-upload]").addEventListener("change", async (e) => {
      const [file] = e.target.files;
      if (!file) return;
      try {
        uploaded = await resizeImage(file);
        form.elements.image.value = file.name;
        form.elements.image.removeAttribute("aria-invalid");
        dialog.querySelector("#image-error").textContent = "";
        setPreview(uploaded);
      } catch (error) {
        e.target.value = "";
        toast(error.message, { type: "error" });
      }
    });
    const taken = (name) => products.some((x) => x.id !== id && x.name.trim() === name.trim());
    bindForm(form, {
      name: (v) => v.trim().length < 3 || v.trim().length > 80 ? "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u064B\u0627 \u0628\u064A\u0646 3 \u064880 \u062D\u0631\u0641\u064B\u0627" : taken(v) ? "\u064A\u0648\u062C\u062F \u0645\u0646\u062A\u062C \u0622\u062E\u0631 \u0628\u0647\u0630\u0627 \u0627\u0644\u0627\u0633\u0645" : "",
      category: rules.required("\u0627\u062E\u062A\u0631 \u0627\u0644\u062A\u0635\u0646\u064A\u0641"),
      price: (v) => number(v) > 0 && number(v) <= 1e5 ? "" : "\u0627\u0643\u062A\u0628 \u0633\u0639\u0631\u064B\u0627 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0635\u0641\u0631",
      quantity: (v) => Number.isInteger(number(v)) && number(v) >= 0 && number(v) <= 9999 ? "" : "\u0627\u0643\u062A\u0628 \u0639\u062F\u062F\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627 \u0645\u0646 0 \u0625\u0644\u0649 9999",
      image: (v) => uploaded || IMAGE_URL.test(v.trim()) ? "" : "\u0623\u0636\u0641 \u0631\u0627\u0628\u0637 \u0635\u0648\u0631\u0629 \u0635\u062D\u064A\u062D\u064B\u0627 \u0623\u0648 \u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629"
    }, async (data) => {
      const values = {
        name: data.name.trim(),
        category: data.category,
        price: Math.round(Number(data.price) * 100) / 100,
        quantity: Number(data.quantity),
        available: data.available === "true",
        image: uploaded || data.image.trim(),
        badge: data.badge.trim(),
        material: data.material.trim(),
        warranty: data.warranty.trim(),
        description: data.description.trim()
      };
      try {
        if (product) await updateProduct(product.id, values);
        else await createProduct(values);
      } catch (error) {
        toast(product ? "\u0641\u0634\u0644 \u062D\u0641\u0638 \u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A" : "\u0641\u0634\u0644\u062A \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u0646\u062A\u062C", { type: "error" });
        throw error;
      }
      dialog.close();
      toast(product ? `\u062A\u0645 \u062A\u0639\u062F\u064A\u0644 \xAB${values.name}\xBB \u0628\u0646\u062C\u0627\u062D` : `\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 \xAB${values.name}\xBB \u0628\u0646\u062C\u0627\u062D`);
    });
  }

  // js/admin/pagination.js
  function paginate(list, page, size = PAGE_SIZE) {
    const pages = Math.max(1, Math.ceil(list.length / size));
    const current2 = Math.min(Math.max(1, page), pages);
    const start2 = (current2 - 1) * size;
    return { items: list.slice(start2, start2 + size), page: current2, pages, from: list.length ? start2 + 1 : 0, to: Math.min(start2 + size, list.length), total: list.length };
  }
  function pager({ page, pages, from, to, total }) {
    const numbers = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
    const buttons = numbers.map((n, i) => `${i && n - numbers[i - 1] > 1 ? '<span aria-hidden="true">\u2026</span>' : ""}
    <button type="button" data-page="${n}" data-focus="page-${n}" aria-label="\u0627\u0644\u0635\u0641\u062D\u0629 ${n}"${n === page ? ' aria-current="page"' : ""}>${n}</button>`).join("");
    return `<div class="pager">
    <p>\u0639\u0631\u0636 ${from}\u2013${to} \u0645\u0646 ${total}</p>
    ${pages > 1 ? `<nav aria-label="\u062A\u0631\u0642\u064A\u0645 \u0627\u0644\u0635\u0641\u062D\u0627\u062A">
      <button type="button" data-page="${page - 1}" data-focus="page-prev" aria-label="\u0627\u0644\u0633\u0627\u0628\u0642"${page === 1 ? " disabled" : ""}>${ICONS2.prev}</button>
      ${buttons}
      <button type="button" data-page="${page + 1}" data-focus="page-next" aria-label="\u0627\u0644\u062A\u0627\u0644\u064A"${page === pages ? " disabled" : ""}>${ICONS2.next}</button>
    </nav>` : ""}
  </div>`;
  }

  // js/pages/admin-products.js
  var SORTERS = {
    newest: (a, b) => b.id - a.id,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    "qty-asc": (a, b) => a.quantity - b.quantity,
    "qty-desc": (a, b) => b.quantity - a.quantity
  };
  var normalize = (text) => text.toLowerCase().replace(/[\u064B-\u065F\u0640]/g, "").replace(/[أإآ]/g, "\u0627").replace(/ة/g, "\u0647").replace(/ى/g, "\u064A").trim();
  var stockChip = (p) => {
    const status = stockStatus(p);
    const { label, icon } = STOCK_STATUSES[status];
    return `<span class="status stock-${status}">${ICONS2[icon]}${label}</span>`;
  };
  function start() {
    const query = params();
    const state = {
      q: query.get("q") ?? "",
      cat: query.get("cat") ?? "all",
      stock: query.get("stock") in STOCK_STATUSES ? query.get("stock") : "all",
      sort: query.get("sort") in SORTERS ? query.get("sort") : "newest",
      page: Number(query.get("page")) || 1
    };
    const root = $("[data-products]");
    const controls = { q: $("#product-search"), cat: $("#filter-cat"), stock: $("#filter-stock"), sort: $("#sort") };
    controls.stock.innerHTML = '<option value="all">\u0643\u0644 \u062D\u0627\u0644\u0627\u062A \u0627\u0644\u0645\u062E\u0632\u0648\u0646</option>' + Object.entries(STOCK_STATUSES).map(([value, s]) => `<option value="${value}">${s.label}</option>`).join("");
    Object.entries(controls).forEach(([key, el]) => {
      if (key !== "cat") el.value = state[key];
    });
    function syncUrl() {
      const url = new URLSearchParams();
      const defaults = { q: "", cat: "all", stock: "all", sort: "newest", page: 1 };
      Object.entries(state).forEach(([key, value]) => {
        if (value !== defaults[key]) url.set(key, value);
      });
      history.replaceState(null, "", url.size ? `?${url}` : location.pathname);
    }
    const view = createView(root, async () => {
      const [products, categories] = await Promise.all([listProducts(), listCategories()]);
      return { products, categories };
    }, ({ products, categories }) => {
      if (!controls.cat.options.length) {
        controls.cat.innerHTML = '<option value="all">\u0643\u0644 \u0627\u0644\u062A\u0635\u0646\u064A\u0641\u0627\u062A</option>' + categories.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join("");
        if (!categories.some((c) => c.id === state.cat)) state.cat = "all";
        controls.cat.value = state.cat;
      }
      const q = normalize(state.q);
      const list = products.filter((p) => (state.cat === "all" || p.category === state.cat) && (state.stock === "all" || stockStatus(p) === state.stock) && normalize(p.name).includes(q)).sort(SORTERS[state.sort]);
      const result = paginate(list, state.page);
      state.page = result.page;
      syncUrl();
      $("[data-count]").textContent = `${list.length} \u0645\u0646 ${products.length} \u0645\u0646\u062A\u062C`;
      if (!list.length) {
        root.innerHTML = products.length ? emptyState({ icon: "search", title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C", text: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0646\u062A\u062C \u064A\u0637\u0627\u0628\u0642 \u0627\u0644\u0628\u062D\u062B \u0623\u0648 \u0627\u0644\u0641\u0644\u0627\u062A\u0631 \u0627\u0644\u062D\u0627\u0644\u064A\u0629." }) + '<div class="center"><button type="button" class="btn btn-outline" data-clear data-focus="clear">\u0645\u0633\u062D \u0627\u0644\u0641\u0644\u0627\u062A\u0631</button></div>' : emptyState({ title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0646\u062A\u062C\u0627\u062A \u0628\u0639\u062F", text: "\u0623\u0636\u0641 \u0623\u0648\u0644 \u0645\u0646\u062A\u062C \u0644\u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0645\u062A\u062C\u0631." }) + '<div class="center"><button type="button" class="btn btn-primary" data-new data-focus="new">\u0625\u0636\u0627\u0641\u0629 \u0645\u0646\u062A\u062C</button></div>';
        return;
      }
      root.innerHTML = `<div class="table-wrap"><table class="table">
        <caption class="sr-only">\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A</caption>
        <thead><tr><th scope="col">\u0627\u0644\u0645\u0646\u062A\u062C</th><th scope="col">\u0627\u0644\u062A\u0635\u0646\u064A\u0641</th><th scope="col">\u0627\u0644\u0633\u0639\u0631</th><th scope="col">\u0627\u0644\u0643\u0645\u064A\u0629</th><th scope="col">\u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u062E\u0632\u0648\u0646</th><th scope="col">\u0625\u062C\u0631\u0627\u0621\u0627\u062A</th></tr></thead>
        <tbody>${result.items.map((p) => `<tr class="row-${stockStatus(p)}">
          <td class="cell-main"><img src="${escapeHtml(p.image)}" alt="" width="52" height="52" loading="lazy"><span>${escapeHtml(p.name)}</span></td>
          <td data-label="\u0627\u0644\u062A\u0635\u0646\u064A\u0641">${escapeHtml(categories.find((c) => c.id === p.category)?.name ?? "\u2014")}</td>
          <td data-label="\u0627\u0644\u0633\u0639\u0631"><b>${formatPrice(p.price)}</b></td>
          <td data-label="\u0627\u0644\u0643\u0645\u064A\u0629">${p.quantity}</td>
          <td data-label="\u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u062E\u0632\u0648\u0646">${stockChip(p)}</td>
          <td class="cell-actions">
            <a class="icon-btn" href="product.html?id=${p.id}" aria-label="\u0639\u0631\u0636 ${escapeHtml(p.name)} \u0641\u064A \u0627\u0644\u0645\u062A\u062C\u0631" title="\u0639\u0631\u0636 \u0641\u064A \u0627\u0644\u0645\u062A\u062C\u0631">${ICONS2.eye}</a>
            <button type="button" class="icon-btn" data-edit="${p.id}" data-focus="edit-${p.id}" aria-label="\u062A\u0639\u062F\u064A\u0644 ${escapeHtml(p.name)}" title="\u062A\u0639\u062F\u064A\u0644">${ICONS2.edit}</button>
            <button type="button" class="icon-btn danger" data-delete="${p.id}" data-focus="delete-${p.id}" aria-label="\u062D\u0630\u0641 ${escapeHtml(p.name)}" title="\u062D\u0630\u0641">${ICONS2.trash}</button>
          </td>
        </tr>`).join("")}</tbody>
      </table></div>${pager(result)}`;
    }, "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A\u2026");
    async function confirmDelete(id) {
      const product = view.data.products.find((p) => p.id === id);
      const ok = await confirmDialog({ title: "\u062D\u0630\u0641 \u0627\u0644\u0645\u0646\u062A\u062C", message: `\u0647\u0644 \u0623\u0646\u062A \u0645\u062A\u0623\u0643\u062F \u0645\u0646 \u062D\u0630\u0641 \xAB${escapeHtml(product.name)}\xBB\u061F \u0644\u0627 \u064A\u0645\u0643\u0646 \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u0639\u0646 \u0647\u0630\u0647 \u0627\u0644\u0639\u0645\u0644\u064A\u0629.`, confirmLabel: "\u0646\u0639\u0645\u060C \u0627\u062D\u0630\u0641" });
      if (!ok) return;
      try {
        await deleteProduct(id);
        toast(`\u062A\u0645 \u062D\u0630\u0641 \xAB${product.name}\xBB \u0628\u0646\u062C\u0627\u062D`);
      } catch (error) {
        toast(`\u0641\u0634\u0644 \u062D\u0630\u0641 \u0627\u0644\u0645\u0646\u062A\u062C: ${error.message}`, { type: "error" });
      }
    }
    const update2 = (key, value) => {
      state[key] = value;
      if (key !== "page") state.page = 1;
      view.paint();
    };
    controls.q.addEventListener("input", () => update2("q", controls.q.value));
    for (const key of ["cat", "stock", "sort"]) controls[key].addEventListener("change", () => update2(key, controls[key].value));
    $("[data-filter-form]").addEventListener("submit", (e) => e.preventDefault());
    $("[data-add-product]").addEventListener("click", () => openProductForm());
    root.addEventListener("click", (e) => {
      const t = e.target.closest("button");
      if (!t) return;
      if (t.dataset.edit) openProductForm(Number(t.dataset.edit));
      else if (t.dataset.delete) confirmDelete(Number(t.dataset.delete));
      else if (t.dataset.page) update2("page", Number(t.dataset.page));
      else if ("new" in t.dataset) openProductForm();
      else if ("clear" in t.dataset) {
        Object.assign(state, { q: "", cat: "all", stock: "all", page: 1 });
        controls.q.value = "";
        controls.cat.value = "all";
        controls.stock.value = "all";
        view.paint();
      }
    });
    const editId = Number(query.get("edit"));
    if (editId) openProductForm(editId);
  }
  if (renderAdmin("admin-products")) start();
})();
