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
  async function update(resource, id, patch) {
    const saved = await (await getSource()).update(resource, id, patch);
    patchCache(resource, (list) => list.map((x) => sameId(x.id, id) ? saved : x));
    announce(resource);
    return saved;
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
  function stockNote(p) {
    const status = stockStatus(p);
    if (status === "out") return '<span class="stock-note is-out">\u0646\u0641\u062F\u062A \u0627\u0644\u0643\u0645\u064A\u0629</span>';
    if (status === "off") return '<span class="stock-note is-out">\u063A\u064A\u0631 \u0645\u062A\u0648\u0641\u0631 \u062D\u0627\u0644\u064A\u064B\u0627</span>';
    if (status === "low") return `<span class="stock-note is-low">\u0628\u0642\u064A ${p.quantity} \u0641\u0642\u0637</span>`;
    return "";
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

  // js/services/orders.js
  var listOrders = () => load("orders");
  async function adjustStock(items, direction) {
    const products = await refresh("products");
    for (const item2 of items) {
      const product = products.find((p) => p.id === item2.id);
      if (!product) continue;
      await update("products", product.id, { quantity: Math.max(0, product.quantity + direction * item2.qty) });
    }
  }
  async function assertStock(items) {
    const products = await refresh("products");
    const short2 = items.find((item2) => {
      const product = products.find((p) => p.id === item2.id);
      return !product || !product.available || product.quantity < item2.qty;
    });
    if (!short2) return;
    const left = products.find((p) => p.id === short2.id);
    throw new Error(`\u0627\u0644\u0643\u0645\u064A\u0629 \u0627\u0644\u0645\u062A\u0648\u0641\u0631\u0629 \u0645\u0646 \xAB${short2.name}\xBB \u0647\u064A ${left?.available ? left.quantity : 0} \u0641\u0642\u0637`);
  }
  async function changeOrderStatus(id, status) {
    const order = (await refresh("orders")).find((o) => o.id === id);
    if (!order) throw new Error("\u0627\u0644\u0637\u0644\u0628 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F");
    if (order.status === status) return order;
    let { stockApplied } = order;
    if (status === "cancelled" && stockApplied) {
      await adjustStock(order.items, 1);
      stockApplied = false;
    } else if (order.status === "cancelled" && !stockApplied) {
      await assertStock(order.items);
      await adjustStock(order.items, -1);
      stockApplied = true;
    }
    return update("orders", id, { status, stockApplied });
  }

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

  // js/admin/stats.js
  var PERIODS = Object.freeze({
    7: { label: "\u0622\u062E\u0631 7 \u0623\u064A\u0627\u0645", days: 7 },
    30: { label: "\u0622\u062E\u0631 30 \u064A\u0648\u0645\u064B\u0627", days: 30 },
    "6m": { label: "\u0622\u062E\u0631 6 \u0623\u0634\u0647\u0631", months: 6 },
    all: { label: "\u0643\u0644 \u0627\u0644\u0648\u0642\u062A" }
  });
  var isSale = (order) => order.status !== "cancelled";
  var startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
  var startOfMonth = (date, back = 0) => new Date(date.getFullYear(), date.getMonth() - back, 1);
  function periodStart(period, orders, now = /* @__PURE__ */ new Date()) {
    const { days, months } = PERIODS[period];
    if (days) return new Date(now.getFullYear(), now.getMonth(), now.getDate() - days + 1);
    if (months) return startOfMonth(now, months - 1);
    const first = orders.reduce((min, o) => Math.min(min, new Date(o.date).getTime()), now.getTime());
    return startOfMonth(new Date(first));
  }
  function ordersIn(orders, period, now = /* @__PURE__ */ new Date()) {
    const from = periodStart(period, orders, now);
    return orders.filter((o) => new Date(o.date) >= from);
  }
  function summarize(products, orders) {
    const sales = orders.filter(isSale);
    const total = sales.reduce((sum, o) => sum + o.totals.total, 0);
    return {
      products: products.length,
      orders: orders.length,
      sales: total,
      average: sales.length ? Math.round(total / sales.length) : 0,
      byStatus: orders.reduce((acc, o) => ({ ...acc, [o.status]: (acc[o.status] ?? 0) + 1 }), {}),
      alerts: products.filter((p) => ["low", "out"].includes(stockStatus(p))).sort((a, b) => a.quantity - b.quantity)
    };
  }
  function salesSeries(orders, period, now = /* @__PURE__ */ new Date()) {
    const monthly = !PERIODS[period].days;
    const keyOf = (date) => (monthly ? startOfMonth(date) : startOfDay(date)).getTime();
    const buckets = [];
    for (let date = periodStart(period, orders, now); date <= now; date = new Date(date.getFullYear(), date.getMonth() + (monthly ? 1 : 0), date.getDate() + (monthly ? 0 : 1))) {
      buckets.push(date);
    }
    const totals = orders.filter(isSale).reduce((map, o) => {
      const key = keyOf(new Date(o.date));
      const current2 = map.get(key) ?? { value: 0, count: 0 };
      return map.set(key, { value: current2.value + o.totals.total, count: current2.count + 1 });
    }, /* @__PURE__ */ new Map());
    const format = (date, options) => date.toLocaleDateString("ar-EG-u-nu-latn", options);
    return buckets.map((date) => ({
      label: format(date, monthly ? { month: "short" } : { day: "numeric", month: "numeric" }),
      title: format(date, monthly ? { month: "long", year: "numeric" } : { weekday: "long", day: "numeric", month: "long" }),
      ...totals.get(keyOf(date)) ?? { value: 0, count: 0 }
    }));
  }

  // js/admin/chart.js
  function niceStep(max) {
    const raw = Math.max(max, 4) / 4;
    const power = 10 ** Math.floor(Math.log10(raw));
    return [1, 2, 2.5, 5, 10].map((m) => m * power).find((step) => step >= raw);
  }
  var short = (v) => v >= 1e3 ? `${Number((v / 1e3).toFixed(1))}k` : String(v);
  function barChart(series, label) {
    const step = niceStep(Math.max(...series.map((d) => d.value), 0));
    const top = step * 4;
    const last = series.length - 1;
    return `<div class="chart" data-chart>
    <div class="chart-y" aria-hidden="true">${[4, 3, 2, 1, 0].map((i) => `<span>${short(step * i)}</span>`).join("")}</div>
    <div class="chart-area">
      <div class="chart-bars" role="group" aria-label="${label}. \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0623\u0633\u0647\u0645 \u0644\u0644\u062A\u0646\u0642\u0644 \u0628\u064A\u0646 \u0627\u0644\u0623\u0639\u0645\u062F\u0629">
        ${series.map((d, i) => `<button type="button" class="chart-col" tabindex="${i === last ? 0 : -1}" data-bar="${i}" data-focus="bar-${i}"
          aria-label="${d.title}: ${formatPrice(d.value)}\u060C ${d.count} \u0637\u0644\u0628"><span class="chart-bar" style="height:${d.value / top * 100}%"></span></button>`).join("")}
      </div>
      <div class="chart-tip" data-tip hidden></div>
    </div>
    <div class="chart-x" aria-hidden="true">${series.map((d) => `<span><b>${d.label}</b></span>`).join("")}</div>
  </div>`;
  }
  function bindChart(root, series) {
    const chart = root.querySelector("[data-chart]");
    if (!chart) return;
    const tip = chart.querySelector("[data-tip]");
    const bars = [...chart.querySelectorAll("[data-bar]")];
    const labels = [...chart.querySelectorAll(".chart-x span")];
    const every = Math.max(1, Math.ceil(series.length / Math.max(1, Math.floor(chart.clientWidth / 64))));
    labels.forEach((el, i) => el.classList.toggle("is-hidden", (series.length - 1 - i) % every !== 0));
    function show(bar) {
      const d = series[Number(bar.dataset.bar)];
      tip.innerHTML = `<strong>${formatPrice(d.value)}</strong><span>${d.title}</span><span>${d.count} \u0637\u0644\u0628</span>`;
      tip.hidden = false;
      const area = tip.parentElement.getBoundingClientRect();
      const rect = bar.getBoundingClientRect();
      const center = rect.left - area.left + rect.width / 2;
      tip.style.left = `${Math.max(0, Math.min(center - tip.offsetWidth / 2, area.width - tip.offsetWidth))}px`;
    }
    const hide = () => {
      tip.hidden = true;
    };
    bars.forEach((bar) => {
      bar.addEventListener("pointerenter", () => show(bar));
      bar.addEventListener("focus", () => show(bar));
      bar.addEventListener("pointerleave", hide);
      bar.addEventListener("blur", hide);
      bar.addEventListener("keydown", (e) => {
        const move = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
        if (!move) return;
        e.preventDefault();
        const next = bars[Number(bar.dataset.bar) + move];
        if (!next) return;
        bar.tabIndex = -1;
        next.tabIndex = 0;
        next.focus();
      });
    });
  }

  // js/admin/order-view.js
  var formatDate = (iso) => new Date(iso).toLocaleDateString("ar-EG-u-nu-latn", { day: "numeric", month: "short", year: "numeric" });
  var statusChip = (status) => {
    const { label, icon } = ORDER_STATUSES[status] ?? ORDER_STATUSES.pending;
    return `<span class="status status-${status}">${ICONS2[icon]}${label}</span>`;
  };
  var statusSelect = (order, focusKey = `status-${order.id}`) => `
  <select class="input status-select" data-status="${escapeHtml(order.id)}" data-focus="${escapeHtml(focusKey)}" aria-label="\u062D\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628 ${escapeHtml(order.id)}">
    ${Object.entries(ORDER_STATUSES).map(([value, s]) => `<option value="${value}"${value === order.status ? " selected" : ""}>${s.label} \u2014 ${s.en}</option>`).join("")}
  </select>`;
  async function handleStatusChange(select) {
    const id = select.dataset.status;
    const order = (await listOrders()).find((o) => o.id === id);
    const next = select.value;
    if (next === "cancelled") {
      const ok = await confirmDialog({ title: "\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0637\u0644\u0628", message: `\u0647\u0644 \u062A\u0631\u064A\u062F \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0637\u0644\u0628 <b dir="ltr">${escapeHtml(id)}</b>\u061F \u0633\u062A\u0639\u0648\u062F \u0643\u0645\u064A\u0627\u062A\u0647 \u0625\u0644\u0649 \u0627\u0644\u0645\u062E\u0632\u0648\u0646.`, confirmLabel: "\u0646\u0639\u0645\u060C \u0623\u0644\u063A\u0650 \u0627\u0644\u0637\u0644\u0628" });
      if (!ok) {
        select.value = order.status;
        return false;
      }
    }
    select.disabled = true;
    try {
      await changeOrderStatus(id, next);
      toast(`\u0623\u0635\u0628\u062D\u062A \u062D\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628 ${id}: ${ORDER_STATUSES[next].label}`);
      return true;
    } catch (error) {
      select.value = order.status;
      toast(error.message, { type: "error" });
      return false;
    } finally {
      select.disabled = false;
    }
  }
  async function openOrder(id) {
    try {
      const [orders, products] = await Promise.all([listOrders(), listProducts()]);
      const order = orders.find((o) => o.id === id);
      if (!order) throw new Error("\u0627\u0644\u0637\u0644\u0628 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F");
      const { customer: c, totals: t } = order;
      const lines = order.items.map((item2) => {
        const product = products.find((p) => p.id === item2.id);
        return `<li>
        <img src="${escapeHtml(product?.image ?? "images/logo.svg")}" alt="" width="56" height="56">
        <span>${escapeHtml(item2.name)}<small>${item2.qty} \xD7 ${formatPrice(item2.price)}${product ? "" : " \u2014 \u0645\u0646\u062A\u062C \u0645\u062D\u0630\u0648\u0641"}</small></span>
        <b>${formatPrice(item2.qty * item2.price)}</b>
      </li>`;
      }).join("");
      const rows = (list) => list.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("");
      const dialog = openDialog({
        title: `\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0637\u0644\u0628 <bdi>${escapeHtml(order.id)}</bdi>`,
        body: `
        <div class="order-status-row"><span data-chip>${statusChip(order.status)}</span>${statusSelect(order, "modal-status")}</div>
        <h3>\u0627\u0644\u0639\u0645\u064A\u0644</h3>
        <dl class="details">${rows([
          ["\u0627\u0644\u0627\u0633\u0645", escapeHtml(c.name)],
          ["\u0627\u0644\u062C\u0648\u0627\u0644", `<bdi dir="ltr">${escapeHtml(c.phone)}</bdi>`],
          ["\u0627\u0644\u0628\u0631\u064A\u062F", `<bdi dir="ltr">${escapeHtml(c.email)}</bdi>`],
          ["\u0627\u0644\u0639\u0646\u0648\u0627\u0646", escapeHtml(`${c.city} \u2014 ${c.address}`)],
          ["\u0645\u0644\u0627\u062D\u0638\u0627\u062A", escapeHtml(c.notes || "\u2014")],
          ["\u0627\u0644\u062F\u0641\u0639", escapeHtml(order.payment)],
          ["\u0627\u0644\u062A\u0627\u0631\u064A\u062E", formatDate(order.date)]
        ])}</dl>
        <h3>\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A (${t.count} \u0642\u0637\u0639\u0629)</h3>
        <ul class="review-list">${lines}</ul>
        <dl class="details">${rows([
          ["\u0627\u0644\u0645\u062C\u0645\u0648\u0639", formatPrice(t.subtotal)],
          ...t.discount ? [[`\u062E\u0635\u0645 ${escapeHtml(t.code)}`, `\u2212 ${formatPrice(t.discount)}`]] : [],
          ["\u0627\u0644\u0634\u062D\u0646", t.shipping ? formatPrice(t.shipping) : "\u0645\u062C\u0627\u0646\u064A"],
          ["\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A", `<strong>${formatPrice(t.total)}</strong>`]
        ])}</dl>`
      });
      dialog.addEventListener("change", async (e) => {
        const select = e.target.closest("[data-status]");
        if (select && await handleStatusChange(select)) dialog.querySelector("[data-chip]").innerHTML = statusChip(select.value);
      });
    } catch (error) {
      toast(error.message, { type: "error" });
    }
  }

  // js/pages/admin.js
  var state = { period: params().get("period") in PERIODS ? params().get("period") : "30", table: false };
  var tile = (icon, label, value, hint) => `<div class="stat">
  <span class="stat-icon" aria-hidden="true">${ICONS2[icon]}</span>
  <div><p class="stat-label">${label}</p><p class="stat-value">${value}</p><p class="stat-hint">${hint}</p></div>
</div>`;
  var chartTable = (series) => `<div class="table-wrap chart-table"><table class="table compact">
  <thead><tr><th scope="col">\u0627\u0644\u0641\u062A\u0631\u0629</th><th scope="col">\u0627\u0644\u0637\u0644\u0628\u0627\u062A</th><th scope="col">\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A</th></tr></thead>
  <tbody>${[...series].reverse().map((d) => `<tr><td>${d.title}</td><td>${d.count}</td><td>${formatPrice(d.value)}</td></tr>`).join("")}</tbody>
</table></div>`;
  function start() {
    const root = $("[data-dashboard]");
    const periods = $("[data-period]");
    periods.innerHTML = Object.entries(PERIODS).map(([id, p]) => `<button type="button" data-days="${id}">${p.label}</button>`).join("");
    const view = createView(root, async () => {
      const [products, orders] = await Promise.all([listProducts(), listOrders()]);
      return { products, orders };
    }, ({ products, orders }) => {
      periods.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.days === state.period)));
      const inPeriod = ordersIn(orders, state.period);
      const s = summarize(products, inPeriod);
      const series = salesSeries(orders, state.period);
      const latest = [...orders].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
      const byMonth = !PERIODS[state.period].days;
      root.innerHTML = `
      <div class="stats">
        ${tile("money", "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A", formatPrice(s.sales), "\u0644\u0627 \u062A\u0634\u0645\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0645\u0644\u063A\u0627\u0629")}
        ${tile("orders", "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0637\u0644\u0628\u0627\u062A", s.orders, `\u0645\u0646\u0647\u0627 ${s.byStatus.pending ?? 0} \u0642\u064A\u062F \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631`)}
        ${tile("box", "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A", s.products, `${s.alerts.length} \u0645\u0646\u062E\u0641\u0636 \u0623\u0648 \u0646\u0627\u0641\u062F`)}
        ${tile("tag", "\u0645\u062A\u0648\u0633\u0637 \u0642\u064A\u0645\u0629 \u0627\u0644\u0637\u0644\u0628", formatPrice(s.average), PERIODS[state.period].label)}
      </div>

      <div class="dash-grid">
        <section class="panel panel-wide" aria-labelledby="chart-title">
          <div class="panel-head">
            <h2 id="chart-title">\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A \u062D\u0633\u0628 ${byMonth ? "\u0627\u0644\u0623\u0634\u0647\u0631" : "\u0627\u0644\u0623\u064A\u0627\u0645"}</h2>
            <button type="button" class="btn btn-outline btn-sm" data-table data-focus="table-toggle" aria-pressed="${state.table}">${state.table ? "\u0639\u0631\u0636 \u0643\u0631\u0633\u0645" : "\u0639\u0631\u0636 \u0643\u062C\u062F\u0648\u0644"}</button>
          </div>
          ${state.table ? chartTable(series) : barChart(series, `\u0645\u0628\u064A\u0639\u0627\u062A ${PERIODS[state.period].label}`)}
        </section>

        <section class="panel" aria-labelledby="status-title">
          <div class="panel-head"><h2 id="status-title">\u0627\u0644\u0637\u0644\u0628\u0627\u062A \u062D\u0633\u0628 \u0627\u0644\u062D\u0627\u0644\u0629</h2></div>
          <ul class="mini-list">${Object.keys(ORDER_STATUSES).map((key) => `
            <li><a href="admin-orders.html?status=${key}" data-focus="st-${key}">${statusChip(key)}<b>${s.byStatus[key] ?? 0}</b></a></li>`).join("")}
          </ul>
        </section>

        <section class="panel panel-wide" aria-labelledby="latest-title">
          <div class="panel-head"><h2 id="latest-title">\u0622\u062E\u0631 \u0627\u0644\u0637\u0644\u0628\u0627\u062A</h2><a href="admin-orders.html" class="link-more">\u0643\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A ${ICONS2.arrow}</a></div>
          ${latest.length ? `<div class="table-wrap"><table class="table">
            <thead><tr><th scope="col">\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628</th><th scope="col">\u0627\u0644\u0639\u0645\u064A\u0644</th><th scope="col">\u0627\u0644\u062A\u0627\u0631\u064A\u062E</th><th scope="col">\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A</th><th scope="col">\u0627\u0644\u062D\u0627\u0644\u0629</th><th scope="col"><span class="sr-only">\u0625\u062C\u0631\u0627\u0621\u0627\u062A</span></th></tr></thead>
            <tbody>${latest.map((o) => `<tr>
              <td data-label="\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628"><bdi>${escapeHtml(o.id)}</bdi></td>
              <td data-label="\u0627\u0644\u0639\u0645\u064A\u0644">${escapeHtml(o.customer.name)}</td>
              <td data-label="\u0627\u0644\u062A\u0627\u0631\u064A\u062E">${formatDate(o.date)}</td>
              <td data-label="\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A">${formatPrice(o.totals.total)}</td>
              <td data-label="\u0627\u0644\u062D\u0627\u0644\u0629">${statusChip(o.status)}</td>
              <td><button type="button" class="btn btn-outline btn-sm" data-view="${escapeHtml(o.id)}" data-focus="view-${escapeHtml(o.id)}">\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644</button></td>
            </tr>`).join("")}</tbody>
          </table></div>` : emptyState({ icon: "cart", title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0637\u0644\u0628\u0627\u062A \u0628\u0639\u062F", text: "\u0633\u062A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631 \u0641\u0648\u0631 \u0648\u0635\u0648\u0644\u0647\u0627.", action: { href: "index.html", label: "\u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0645\u062A\u062C\u0631" } })}
        </section>

        <section class="panel" aria-labelledby="stock-title">
          <div class="panel-head"><h2 id="stock-title">\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0627\u0644\u0645\u062E\u0632\u0648\u0646</h2></div>
          ${s.alerts.length ? `<ul class="mini-list">${s.alerts.slice(0, PAGE_SIZE).map((p) => `
            <li><a href="admin-products.html?edit=${p.id}" data-focus="al-${p.id}"><img src="${escapeHtml(p.image)}" alt="" width="44" height="44"><span>${escapeHtml(p.name)}</span>${stockNote(p)}</a></li>`).join("")}
          </ul>
          <a href="admin-products.html?stock=low" class="link-more">\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u062E\u0632\u0648\u0646 ${ICONS2.arrow}</a>` : '<p class="hint">\u0643\u0644 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0645\u062A\u0648\u0641\u0631\u0629 \u0628\u0643\u0645\u064A\u0627\u062A \u0643\u0627\u0641\u064A\u0629.</p>'}
        </section>
      </div>`;
      bindChart(root, series);
    }, "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A\u2026");
    periods.addEventListener("click", (e) => {
      const button = e.target.closest("[data-days]");
      if (!button) return;
      state.period = button.dataset.days;
      history.replaceState(null, "", `?period=${state.period}`);
      view.paint();
    });
    root.addEventListener("click", (e) => {
      const details = e.target.closest("[data-view]");
      if (details) openOrder(details.dataset.view);
      if (e.target.closest("[data-table]")) {
        state.table = !state.table;
        view.paint();
      }
    });
  }
  if (renderAdmin("admin")) start();
})();
