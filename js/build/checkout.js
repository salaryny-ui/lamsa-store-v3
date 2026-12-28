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
  window.addEventListener("storage", (e) => {
    if (e.key !== KEYS.signal || !e.newValue) return;
    const { resource } = JSON.parse(e.newValue);
    cache.delete(resource);
    window.dispatchEvent(new CustomEvent("lamsa:data", { detail: { resource, remote: true } }));
  });

  // js/api.js
  async function getCatalog() {
    const [categories, products] = await Promise.all([load("categories"), load("products")]);
    return { categories, products };
  }
  async function getFreshCatalog() {
    const [categories, products] = await Promise.all([load("categories"), refresh("products")]);
    return { categories, products };
  }

  // js/config.js
  var CITIES = ["\u063A\u0632\u0629", "\u062E\u0627\u0646\u064A\u0648\u0646\u0633", "\u0631\u0641\u062D", "\u062F\u064A\u0631 \u0627\u0644\u0628\u0644\u062D", "\u0627\u0644\u0646\u0635\u064A\u0631\u0627\u062A", "\u062C\u0628\u0627\u0644\u064A\u0627", "\u0631\u0627\u0645 \u0627\u0644\u0644\u0647", "\u0646\u0627\u0628\u0644\u0633", "\u0627\u0644\u062E\u0644\u064A\u0644", "\u0628\u064A\u062A \u0644\u062D\u0645", "\u062C\u0646\u064A\u0646"];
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
  var isPurchasable = (product) => product.available && product.quantity > 0;
  var maxPurchasable = (product) => isPurchasable(product) ? Math.min(product.quantity, 99) : 0;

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
  function syncCart(products) {
    const notes = [];
    const next = [];
    let changed = false;
    for (const item2 of getCart()) {
      const product = products.find((p) => p.id === item2.id);
      const max = product ? maxPurchasable(product) : 0;
      if (!max) {
        changed = true;
        notes.push(product ? `\xAB${product.name}\xBB \u0644\u0645 \u064A\u0639\u062F \u0645\u062A\u0648\u0641\u0631\u064B\u0627 \u0648\u0623\u064F\u0632\u064A\u0644 \u0645\u0646 \u0627\u0644\u0633\u0644\u0629` : "\u0623\u064F\u0632\u064A\u0644 \u0645\u0646 \u0627\u0644\u0633\u0644\u0629 \u0645\u0646\u062A\u062C \u0644\u0645 \u064A\u0639\u062F \u0645\u0648\u062C\u0648\u062F\u064B\u0627");
      } else if (item2.qty > max) {
        changed = true;
        notes.push(`\u062E\u064F\u0641\u0651\u0636\u062A \u0643\u0645\u064A\u0629 \xAB${product.name}\xBB \u0625\u0644\u0649 ${max} \u062D\u0633\u0628 \u0627\u0644\u0645\u062A\u0648\u0641\u0631`);
        next.push({ id: item2.id, qty: max });
      } else next.push(item2);
    }
    if (changed) write(KEYS.cart, next);
    return notes;
  }
  function clearCart() {
    remove(KEYS.cart);
    remove(KEYS.coupon);
  }
  var cartCount = () => getCart().reduce((sum, i) => sum + i.qty, 0);
  var cartLines = (products) => getCart().map((item2) => ({ ...item2, product: products.find((p) => p.id === item2.id) })).filter((line) => line.product);
  var getCouponCode = () => read(KEYS.coupon, null);
  function discountFor(code, subtotal) {
    const coupon = COUPONS[code];
    if (!coupon) return { discount: 0, note: "" };
    if (coupon.min && subtotal < coupon.min) {
      return { discount: 0, note: `\u0627\u0644\u0643\u0648\u0628\u0648\u0646 ${code} \u064A\u062A\u0637\u0644\u0628 \u0637\u0644\u0628\u064B\u0627 \u0628\u0642\u064A\u0645\u0629 ${coupon.min} \u20AA` };
    }
    const discount = coupon.type === "percent" ? Math.round(subtotal * coupon.value / 100) : Math.min(coupon.value, subtotal);
    return { discount, note: "" };
  }
  function calcTotals(lines) {
    const subtotal = lines.reduce((sum, l) => sum + l.qty * l.product.price, 0);
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const code = getCouponCode();
    const { discount, note } = discountFor(code, subtotal);
    const shipping = subtotal === 0 || subtotal >= SHIPPING.freeFrom ? 0 : SHIPPING.fee;
    return { count, subtotal, code, discount, couponNote: note, shipping, total: Math.max(0, subtotal - discount + shipping) };
  }

  // js/wishlist.js
  function getWishlist() {
    const saved = read(KEYS.wishlist, []);
    return Array.isArray(saved) ? saved.filter(Number.isInteger) : [];
  }
  function pruneWishlist(products) {
    const list = getWishlist();
    const next = list.filter((id) => products.some((p) => p.id === id));
    if (next.length !== list.length) write(KEYS.wishlist, next);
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
    const user2 = session && getUsers().find((u) => u.email === session.email);
    return user2 ? publicUser(user2) : null;
  }
  var logout = () => remove(KEYS.session);
  function requireUser() {
    const user2 = currentUser();
    if (!user2) location.replace(`login.html?next=${encodeURIComponent(location.pathname.split("/").pop() + location.search)}`);
    return user2;
  }

  // js/ui.js
  var $ = (selector, root2 = document) => root2.querySelector(selector);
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
  var NAV = [
    { href: "index.html", label: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", page: "home" },
    { href: "products.html", label: "\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A", page: "products" },
    { href: "wishlist.html", label: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629", page: "wishlist" },
    { href: "cart.html", label: "\u0627\u0644\u0633\u0644\u0629", page: "cart" },
    { href: "contact.html", label: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627", page: "contact" }
  ];
  var ACTIVE = { product: "products", checkout: "cart" };
  function accountHtml() {
    const user2 = currentUser();
    if (!user2) return `<a href="login.html" class="btn btn-outline btn-sm">${ICONS.user}<span class="hide-sm">\u062F\u062E\u0648\u0644</span></a>`;
    return `<span class="hello"><span class="hide-sm">\u0645\u0631\u062D\u0628\u064B\u0627\u060C </span><b>${escapeHtml(user2.name.split(" ")[0])}</b></span>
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
  function renderLayout(page) {
    const active = ACTIVE[page] ?? page;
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
      const open2 = $("#main-nav").classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open2));
      menuBtn.setAttribute("aria-label", open2 ? "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629" : "\u0641\u062A\u062D \u0627\u0644\u0642\u0627\u0626\u0645\u0629");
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
  var loadingGrid = (count = 8) => `<div class="grid" aria-busy="true" aria-label="\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A">${Array.from({ length: count }, () => '<div class="card skeleton"><div class="sk-media"></div><div class="card-body"><span class="sk-line"></span><span class="sk-line short"></span></div></div>').join("")}</div>`;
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
  async function withCatalog(container, render, loading = loadingGrid()) {
    container.innerHTML = loading;
    try {
      const catalog = await getCatalog();
      pruneWishlist(catalog.products);
      syncCart(catalog.products).forEach((note) => toast(note, { type: "error" }));
      render(catalog);
    } catch (error) {
      console.error(error);
      container.innerHTML = errorState(error.constructor === Error ? error.message : "\u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0627\u062A\u0635\u0627\u0644\u0643 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.");
      $("[data-retry]", container).addEventListener("click", () => withCatalog(container, render, loading), { once: true });
    }
  }
  function summaryRows(t) {
    return `<dl>
    <div><dt>\u0627\u0644\u0645\u062C\u0645\u0648\u0639 (${t.count} \u0642\u0637\u0639\u0629)</dt><dd>${formatPrice(t.subtotal)}</dd></div>
    ${t.discount ? `<div class="discount"><dt>\u062E\u0635\u0645 \u0627\u0644\u0643\u0648\u0628\u0648\u0646 (${t.code})</dt><dd>\u2212 ${formatPrice(t.discount)}</dd></div>` : ""}
    <div><dt>\u0627\u0644\u0634\u062D\u0646</dt><dd>${t.shipping ? formatPrice(t.shipping) : "\u0645\u062C\u0627\u0646\u064A"}</dd></div>
    <div class="total"><dt>\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A</dt><dd>${formatPrice(t.total)}</dd></div>
  </dl>`;
  }

  // js/services/orders.js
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
    const short = items.find((item2) => {
      const product = products.find((p) => p.id === item2.id);
      return !product || !product.available || product.quantity < item2.qty;
    });
    if (!short) return;
    const left = products.find((p) => p.id === short.id);
    throw new Error(`\u0627\u0644\u0643\u0645\u064A\u0629 \u0627\u0644\u0645\u062A\u0648\u0641\u0631\u0629 \u0645\u0646 \xAB${short.name}\xBB \u0647\u064A ${left?.available ? left.quantity : 0} \u0641\u0642\u0637`);
  }
  async function placeOrder(order) {
    await assertStock(order.items);
    await adjustStock(order.items, -1);
    try {
      return await create("orders", { ...order, status: "pending", stockApplied: true });
    } catch (error) {
      await adjustStock(order.items, 1);
      throw error;
    }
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

  // js/pages/checkout.js
  var user = requireUser();
  renderLayout("checkout");
  var PAYMENTS = {
    cod: "\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
    card: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 (\u062A\u062C\u0631\u064A\u0628\u064A)",
    wallet: "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 (\u062A\u062C\u0631\u064A\u0628\u064A)"
  };
  var root = $("[data-checkout]");
  if (user) withCatalog(root, ({ products }) => {
    const lines = cartLines(products);
    if (!lines.length) {
      root.innerHTML = emptyState({
        title: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0627 \u0646\u064F\u062A\u0645\u0651\u0647 \u0628\u0639\u062F",
        text: "\u0633\u0644\u062A\u0643 \u0641\u0627\u0631\u063A\u0629. \u0623\u0636\u0641 \u0645\u0646\u062A\u062C\u0627\u062A \u0623\u0648\u0644\u064B\u0627 \u062B\u0645 \u0639\u064F\u062F \u0644\u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628.",
        action: { href: "products.html", label: "\u062A\u0633\u0648\u0651\u0642 \u0627\u0644\u0622\u0646" }
      });
      return;
    }
    const totals = calcTotals(lines);
    root.innerHTML = `<form class="checkout-layout" data-order novalidate>
    <div class="stack">
      <section class="form-card" aria-labelledby="s1">
        <h2 id="s1"><span class="step">1</span>\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0639\u0645\u064A\u0644</h2>
        <div class="form-row">
          ${field({ id: "name", label: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644", autocomplete: "name", value: user.name })}
          ${field({ id: "phone", label: "\u0631\u0642\u0645 \u0627\u0644\u062C\u0648\u0627\u0644", type: "tel", autocomplete: "tel", dir: "ltr", placeholder: "0599123456" })}
        </div>
        ${field({ id: "email", label: "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", type: "email", autocomplete: "email", dir: "ltr", value: user.email })}
      </section>

      <section class="form-card" aria-labelledby="s2">
        <h2 id="s2"><span class="step">2</span>\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0648\u0635\u064A\u0644</h2>
        <div class="form-row">
          <div class="field">
            <label for="city">\u0627\u0644\u0645\u062F\u064A\u0646\u0629</label>
            <select id="city" name="city" class="input" aria-describedby="city-error">
              <option value="">\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u062F\u064A\u0646\u0629</option>${CITIES.map((c) => `<option>${c}</option>`).join("")}
            </select>
            <span class="error" id="city-error"></span>
          </div>
          ${field({ id: "address", label: "\u0627\u0644\u062D\u064A \u0648\u0627\u0644\u0634\u0627\u0631\u0639 \u0648\u0623\u0642\u0631\u0628 \u0645\u0639\u0644\u0645", autocomplete: "street-address" })}
        </div>
        <div class="field">
          <label for="notes">\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0644\u0644\u062A\u0648\u0635\u064A\u0644 <span class="optional">(\u0627\u062E\u062A\u064A\u0627\u0631\u064A)</span></label>
          <textarea id="notes" name="notes" class="input" rows="2"></textarea>
        </div>
      </section>

      <section class="form-card" aria-labelledby="s3">
        <h2 id="s3"><span class="step">3</span>\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062F\u0641\u0639</h2>
        <p class="hint">\u062E\u064A\u0627\u0631\u0627\u062A \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0641\u0642\u0637 \u2014 \u0644\u0646 \u064A\u062A\u0645 \u062E\u0635\u0645 \u0623\u064A \u0645\u0628\u0644\u063A.</p>
        <div class="pay-options" role="radiogroup" aria-labelledby="s3">
          ${Object.entries(PAYMENTS).map(([value, label], i) => `
            <label class="pay-option"><input type="radio" name="payment" value="${value}"${i === 0 ? " checked" : ""}><span>${label}</span></label>`).join("")}
        </div>
        <fieldset class="card-fields" data-card-fields disabled hidden>
          <legend class="sr-only">\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0628\u0637\u0627\u0642\u0629</legend>
          ${field({ id: "cardNumber", label: "\u0631\u0642\u0645 \u0627\u0644\u0628\u0637\u0627\u0642\u0629", autocomplete: "cc-number", dir: "ltr", placeholder: "4242 4242 4242 4242" })}
          <div class="form-row">
            ${field({ id: "cardExpiry", label: "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621", autocomplete: "cc-exp", dir: "ltr", placeholder: "MM/YY" })}
            ${field({ id: "cardCvv", label: "CVV", autocomplete: "cc-csc", dir: "ltr", placeholder: "123" })}
          </div>
        </fieldset>
      </section>
    </div>

    <aside class="summary" aria-labelledby="review-title">
      <h2 id="review-title"><span class="step">4</span>\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0637\u0644\u0628</h2>
      <ul class="review-list">${lines.map(({ product: p, qty }) => `
        <li><img src="${escapeHtml(p.image)}" alt="" width="56" height="56" loading="lazy"><span>${escapeHtml(p.name)}<small>${qty} \xD7 ${formatPrice(p.price)}</small></span><b>${formatPrice(qty * p.price)}</b></li>`).join("")}
      </ul>
      ${summaryRows(totals)}
      <p class="form-error" role="alert" data-form-error hidden></p>
      <button type="submit" class="btn btn-primary btn-block">${ICONS.check}\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0644\u0628</button>
      <a href="cart.html" class="btn btn-text btn-block">\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0633\u0644\u0629</a>
    </aside>
  </form>`;
    const form = $("[data-order]");
    const cardFields = $("[data-card-fields]");
    form.addEventListener("change", (e) => {
      if (e.target.name !== "payment") return;
      const isCard = e.target.value === "card";
      cardFields.disabled = !isCard;
      cardFields.hidden = !isCard;
    });
    bindForm(form, {
      name: rules.name,
      phone: rules.phone,
      email: rules.email,
      city: rules.required("\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u062F\u064A\u0646\u0629"),
      address: rules.minLength(5, "\u0627\u0643\u062A\u0628 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0628\u0627\u0644\u062A\u0641\u0635\u064A\u0644"),
      cardNumber: rules.card,
      cardExpiry: rules.expiry,
      cardCvv: rules.cvv
    }, async (data) => {
      const fresh = await getFreshCatalog();
      const changes = syncCart(fresh.products);
      if (changes.length) throw new Error(`${changes.join("\u060C ")}. \u062D\u062F\u0651\u062B \u0627\u0644\u0635\u0641\u062D\u0629 \u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0637\u0644\u0628\u0643`);
      const finalLines = cartLines(fresh.products);
      if (!finalLines.length) throw new Error("\u0633\u0644\u062A\u0643 \u0623\u0635\u0628\u062D\u062A \u0641\u0627\u0631\u063A\u0629\u060C \u0623\u0636\u0641 \u0645\u0646\u062A\u062C\u0627\u062A \u0623\u0648\u0644\u064B\u0627");
      const finalTotals = calcTotals(finalLines);
      const order = {
        id: `LM-${Date.now().toString(36).toUpperCase()}`,
        user: user.email,
        date: (/* @__PURE__ */ new Date()).toISOString(),
        items: finalLines.map(({ product: p, qty }) => ({ id: p.id, name: p.name, price: p.price, qty })),
        totals: finalTotals,
        customer: { name: data.name.trim(), phone: data.phone.trim(), email: data.email.trim(), city: data.city, address: data.address.trim(), notes: data.notes.trim() },
        payment: data.payment === "card" ? `${PAYMENTS.card} \u062A\u0646\u062A\u0647\u064A \u0628\u0640 ${data.cardNumber.replace(/\s/g, "").slice(-4)}` : PAYMENTS[data.payment]
      };
      await placeOrder(order);
      clearCart();
      showSuccess(order);
    });
  }, loadingBlock("\u062C\u0627\u0631\u064D \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0637\u0644\u0628\u2026"));
  function showSuccess(order) {
    $("[data-title]").textContent = "\u062A\u0645 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0644\u0628";
    root.innerHTML = `<div class="success" role="status">
    <span class="success-icon" aria-hidden="true">${ICONS.check}</span>
    <h2>\u0634\u0643\u0631\u064B\u0627 ${escapeHtml(order.customer.name.split(" ")[0])}\u060C \u062A\u0645 \u062A\u0623\u0643\u064A\u062F \u0637\u0644\u0628\u0643 \u0628\u0646\u062C\u0627\u062D!</h2>
    <p>\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628: <b dir="ltr">${order.id}</b></p>
    <dl class="success-details">
      <div><dt>\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A</dt><dd>${formatPrice(order.totals.total)}</dd></div>
      <div><dt>\u0639\u062F\u062F \u0627\u0644\u0642\u0637\u0639</dt><dd>${order.totals.count}</dd></div>
      <div><dt>\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062F\u0641\u0639</dt><dd>${order.payment}</dd></div>
      <div><dt>\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0625\u0644\u0649</dt><dd>${escapeHtml(`${order.customer.city} \u2014 ${order.customer.address}`)}</dd></div>
    </dl>
    <p class="hint">\u0633\u0646\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0643 \u0639\u0644\u0649 \u0627\u0644\u0631\u0642\u0645 <span dir="ltr">${escapeHtml(order.customer.phone)}</span> \u0644\u062A\u0623\u0643\u064A\u062F \u0645\u0648\u0639\u062F \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u062E\u0644\u0627\u0644 2\u20133 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644.</p>
    <a href="products.html" class="btn btn-primary">\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u062A\u0633\u0648\u0642</a>
  </div>`;
    toast("\u062A\u0645 \u062A\u0623\u0643\u064A\u062F \u0637\u0644\u0628\u0643 \u0628\u0646\u062C\u0627\u062D");
    window.scrollTo({ top: 0 });
  }
})();
