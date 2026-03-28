/* ══════════════════════════════════════
   VITARA — Nature's Finest Health Products
   JavaScript Logic
══════════════════════════════════════ */

// ── PRODUCT DATA ──────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: "Moringa Leaf Powder",
    category: "Superfood",
    filter: "superfood",
    emoji: "🌿",
    badge: "Bestseller",
    badgeClass: "popular",
    bg: "linear-gradient(135deg,#EFF8EE,#D4EDD4)",
    price: "₹499",
    priceNum: 499,
    desc: 'Pure Moringa oleifera leaf powder — the "miracle tree" packed with 92 nutrients and 46 antioxidants.',
    benefits: [
      "Boosts energy and reduces fatigue naturally",
      "Rich in iron, calcium and vitamins A, C & E",
      "Supports healthy blood sugar levels",
      "Powerful anti-inflammatory and antioxidant properties",
      "Promotes healthy skin and hair growth",
    ],
    uses: [
      { icon: "🥤", text: "Add to smoothies" },
      { icon: "☕", text: "Mix in teas" },
      { icon: "🥣", text: "Sprinkle on oatmeal" },
      { icon: "🍲", text: "Stir into soups" },
    ],
    tags: ["Energy", "Iron", "Antioxidant"],
  },
  {
    id: 2,
    name: "Ashwagandha Root Extract",
    category: "Supplement",
    filter: "supplement",
    emoji: "🌰",
    badge: "Organic",
    badgeClass: "organic",
    bg: "linear-gradient(135deg,#FDF4E8,#F5E0C0)",
    price: "₹649",
    priceNum: 649,
    desc: "Standardized KSM-66 Ashwagandha root extract with 5% withanolides for maximum adaptogenic benefit.",
    benefits: [
      "Significantly reduces cortisol and stress levels",
      "Improves sleep quality and duration",
      "Boosts testosterone and male fertility",
      "Enhances muscle strength and recovery",
      "Supports thyroid and adrenal function",
    ],
    uses: [
      { icon: "🥛", text: "Take with warm milk" },
      { icon: "💊", text: "As a supplement" },
      { icon: "🌙", text: "Before bedtime" },
      { icon: "🏋️", text: "Post workout" },
    ],
    tags: ["Stress Relief", "Sleep", "Adaptogen"],
  },
  {
    id: 3,
    name: "Turmeric Golden Milk Mix",
    category: "Herbal",
    filter: "herbal",
    emoji: "🌼",
    badge: "New",
    badgeClass: "new",
    bg: "linear-gradient(135deg,#FFFBE8,#FFF0C0)",
    price: "₹399",
    priceNum: 399,
    desc: "A warming blend of turmeric, black pepper, cinnamon, ginger and cardamom for a nourishing bedtime ritual.",
    benefits: [
      "Curcumin (from turmeric) is a potent anti-inflammatory",
      "Black pepper increases curcumin absorption by 2000%",
      "Promotes restful sleep and relaxation",
      "Supports joint health and mobility",
      "Strengthens immune defenses",
    ],
    uses: [
      { icon: "🌙", text: "Bedtime drink" },
      { icon: "☀️", text: "Morning ritual" },
      { icon: "🍵", text: "Hot or iced" },
      { icon: "🧁", text: "In baked goods" },
    ],
    tags: ["Anti-Inflammatory", "Sleep", "Immunity"],
  },
  {
    id: 4,
    name: "Spirulina Tablets",
    category: "Superfood",
    filter: "superfood",
    emoji: "💚",
    badge: "Organic",
    badgeClass: "organic",
    bg: "linear-gradient(135deg,#E8F5E8,#C8E8C8)",
    price: "₹549",
    priceNum: 549,
    desc: "Certified organic spirulina tablets from freshwater blue-green algae — nature's most complete protein source.",
    benefits: [
      "Contains 60–70% complete protein by weight",
      "Rich in B12, iron and gamma-linolenic acid (GLA)",
      "Powerful detoxifier — removes heavy metals",
      "Enhances endurance and reduces muscle fatigue",
      "Anti-allergic — reduces histamine levels",
    ],
    uses: [
      { icon: "💊", text: "Take 3 tablets daily" },
      { icon: "🥤", text: "Blend in smoothies" },
      { icon: "💧", text: "Mix in water" },
      { icon: "🌮", text: "Add to snacks" },
    ],
    tags: ["Protein", "Detox", "Energy"],
  },
  {
    id: 5,
    name: "Triphala Churna",
    category: "Herbal",
    filter: "herbal",
    filter2: "digestive",
    emoji: "🍵",
    badge: "Organic",
    badgeClass: "organic",
    bg: "linear-gradient(135deg,#F0EBE0,#E0D4C0)",
    price: "₹299",
    priceNum: 299,
    desc: "Traditional Ayurvedic tri-fruit blend of Amalaki, Bibhitaki and Haritaki for complete digestive wellness.",
    benefits: [
      "Gently cleanses and tones the digestive tract",
      "Rich in Vitamin C (from Amla — highest natural source)",
      "Promotes healthy and regular bowel movements",
      "Supports weight management naturally",
      "Powerful Rasayana (rejuvenating tonic) in Ayurveda",
    ],
    uses: [
      { icon: "🌙", text: "At bedtime with water" },
      { icon: "🌅", text: "Morning on empty stomach" },
      { icon: "🍵", text: "Brew as herbal tea" },
      { icon: "💊", text: "As capsules" },
    ],
    tags: ["Digestive", "Detox", "Ayurvedic"],
  },
  {
    id: 6,
    name: "Amla Vitamin C Gummies",
    category: "Immunity",
    filter: "immunity",
    emoji: "🍇",
    badge: "Popular",
    badgeClass: "popular",
    bg: "linear-gradient(135deg,#F8E8F8,#EEC8EE)",
    price: "₹349",
    priceNum: 349,
    desc: "Delicious sugar-free immunity gummies made with real Indian Gooseberry (Amla) extract — 700mg Vit C per serving.",
    benefits: [
      "Highest natural source of Vitamin C — 20× more than oranges",
      "Strengthens immune system and fights infections",
      "Powerful antioxidant — slows cellular aging",
      "Promotes collagen production for glowing skin",
      "Improves iron absorption",
    ],
    uses: [
      { icon: "🍬", text: "Chew 2 daily" },
      { icon: "🌞", text: "Take in the morning" },
      { icon: "👶", text: "Safe for children" },
      { icon: "✈️", text: "Travel immunity" },
    ],
    tags: ["Vitamin C", "Immunity", "Skin"],
  },
  {
    id: 7,
    name: "Virgin Coconut Oil",
    category: "Superfood",
    filter: "superfood",
    emoji: "🥥",
    badge: "Organic",
    badgeClass: "organic",
    bg: "linear-gradient(135deg,#F0FAF5,#D6F0E4)",
    price: "₹549",
    priceNum: 549,
    desc: "Cold-pressed extra virgin coconut oil from fresh mature coconuts — unrefined, unbleached and 100% natural.",
    benefits: [
      "Rich in lauric acid — a powerful antimicrobial fatty acid",
      "Boosts HDL (good) cholesterol and supports heart health",
      "Provides instant energy via medium-chain triglycerides (MCTs)",
      "Deeply moisturizes skin and strengthens hair naturally",
      "Supports healthy digestion and gut microbiome balance",
    ],
    uses: [
      { icon: "🍳", text: "Cooking & sautéing" },
      { icon: "💆", text: "Hair oil massage" },
      { icon: "🧴", text: "Skin moisturizer" },
      { icon: "☕", text: "Add to coffee" },
    ],
    tags: ["MCT", "Heart Health", "Skin & Hair"],
  },
  {
    id: 8,
    name: "Matcha Green Tea Powder",
    category: "Immunity",
    filter: "immunity",
    emoji: "🍵",
    badge: "New",
    badgeClass: "new",
    bg: "linear-gradient(135deg,#E8F5EC,#C2E8CC)",
    price: "₹599",
    priceNum: 599,
    desc: "Ceremonial-grade Japanese matcha — shade-grown, stone-ground green tea powder bursting with antioxidants and calm energy.",
    benefits: [
      "Contains L-theanine for calm, focused energy without jitters",
      "Packed with EGCG — one of the most potent antioxidants known",
      "Boosts metabolism and supports healthy weight management",
      "Strengthens immune system with powerful polyphenols",
      "Detoxifies the body thanks to high chlorophyll content",
    ],
    uses: [
      { icon: "🍵", text: "Traditional matcha tea" },
      { icon: "🥛", text: "Matcha latte" },
      { icon: "🧁", text: "Baking & desserts" },
      { icon: "🥤", text: "Smoothies & shakes" },
    ],
    tags: ["Antioxidant", "Focus", "Metabolism"],
  },
  {
    id: 9,
    name: "Flaxseed Meal",
    category: "Supplement",
    filter: "supplement",
    filter2: "digestive",
    emoji: "🌾",
    badge: "Organic",
    badgeClass: "organic",
    bg: "linear-gradient(135deg,#F5F0E8,#EAE0C8)",
    price: "₹279",
    priceNum: 279,
    desc: "Cold-milled golden flaxseeds — a heart-healthy omega-3 powerhouse with cholesterol-lowering lignans.",
    benefits: [
      "Richest plant source of ALA Omega-3 fatty acids",
      "Lignans in flax reduce breast and prostate cancer risk",
      "Soluble fiber lowers LDL cholesterol naturally",
      "Supports hormonal balance in women",
      "Relieves constipation and improves gut microbiome",
    ],
    uses: [
      { icon: "🥣", text: "Stir into yogurt" },
      { icon: "🧃", text: "Blend in smoothies" },
      { icon: "🍞", text: "Add to bread dough" },
      { icon: "🥘", text: "Mix in curries" },
    ],
    tags: ["Heart Health", "Fiber", "Hormonal Balance"],
  },
];

// ── CART STATE ────────────────────────
let cart = [];

// ══════════════════════════════════════
// PRODUCT GRID
// ══════════════════════════════════════
function buildGrid(filter = "all") {
  const grid = document.getElementById("productsGrid");
  const items =
    filter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.filter === filter || p.filter2 === filter);

  if (items.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--muted)">
      <div style="font-size:3rem">🌿</div>
      <p style="margin-top:0.8rem;font-family:'Fraunces',serif;font-size:1.1rem;color:var(--forest)">No products found in this category</p>
    </div>`;
    return;
  }

  grid.innerHTML = items
    .map(
      (p) => `
    <div class="product-card reveal" onclick="openModal(${p.id})">
      <div class="card-img" style="background:${p.bg}">
        <span style="font-size:5.5rem;filter:drop-shadow(0 8px 20px rgba(0,0,0,0.1))">${p.emoji}</span>
        <div class="card-badge ${p.badgeClass}">${p.badge}</div>
      </div>
      <div class="card-body">
        <div class="card-category">${p.category}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-benefits">
          ${p.tags.map((t) => `<span class="benefit-tag">${t}</span>`).join("")}
        </div>
        <div class="card-footer">
          <div class="card-price">${p.price} <span>/ pack</span></div>
          <button class="add-btn" id="abtn-${p.id}" onclick="addToCart(event, ${p.id})">+ Add to Cart</button>
        </div>
      </div>
    </div>
  `,
    )
    .join("");

  observeReveal();
}

// ── Filter Tabs ──
document.getElementById("filterTabs").addEventListener("click", (e) => {
  if (!e.target.classList.contains("ftab")) return;
  document
    .querySelectorAll(".ftab")
    .forEach((t) => t.classList.remove("active"));
  e.target.classList.add("active");
  buildGrid(e.target.dataset.filter);
});

// ══════════════════════════════════════
// PRODUCT DETAIL MODAL
// ══════════════════════════════════════
function openModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;

  document.getElementById("modalInner").innerHTML = `
    <div class="modal-img" style="background:${p.bg}">
      <span style="font-size:8rem;filter:drop-shadow(0 20px 40px rgba(0,0,0,0.12))">${p.emoji}</span>
    </div>
    <div class="modal-content">
      <div class="modal-category">${p.category}</div>
      <div class="modal-name">${p.name}</div>
      <div class="modal-desc">${p.desc}</div>

      <div class="modal-section-title">Key Benefits</div>
      <div class="benefits-list">
        ${p.benefits.map((b) => `<div class="benefit-row">${b}</div>`).join("")}
      </div>

      <div class="modal-section-title">How to Use</div>
      <div class="uses-grid">
        ${p.uses.map((u) => `<div class="use-chip"><span class="use-icon">${u.icon}</span>${u.text}</div>`).join("")}
      </div>

      <div class="modal-price-row">
        <div class="modal-price">${p.price}</div>
        <button class="modal-buy" onclick="addToCart(event, ${p.id}); closeModal()">Add to Cart</button>
      </div>
    </div>
  `;

  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

function closeModalOutside(e) {
  if (e.target === document.getElementById("modalOverlay")) closeModal();
}

// ══════════════════════════════════════
// CART
// ══════════════════════════════════════
function addToCart(e, id) {
  e.stopPropagation();
  const p = PRODUCTS.find((x) => x.id === id);
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...p, qty: 1 });
  }
  refreshCartBadge();
  renderCartItems();
  showToast(`${p.emoji} ${p.name} added to cart!`);

  // Update card button state
  const btn = document.getElementById("abtn-" + id);
  if (btn) {
    btn.textContent = "✓ Added";
    btn.classList.add("added");
  }
}

function changeQty(id, delta) {
  const idx = cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
    // Reset card button if visible
    const btn = document.getElementById("abtn-" + id);
    if (btn) {
      btn.textContent = "+ Add to Cart";
      btn.classList.remove("added");
    }
  }
  refreshCartBadge();
  renderCartItems();
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  const btn = document.getElementById("abtn-" + id);
  if (btn) {
    btn.textContent = "+ Add to Cart";
    btn.classList.remove("added");
  }
  refreshCartBadge();
  renderCartItems();
}

function clearCart() {
  cart.forEach((item) => {
    const btn = document.getElementById("abtn-" + item.id);
    if (btn) {
      btn.textContent = "+ Add to Cart";
      btn.classList.remove("added");
    }
  });
  cart = [];
  refreshCartBadge();
  renderCartItems();
}

// Update cart badge count in nav
function refreshCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById("cartBadge");
  badge.textContent = total;
  badge.classList.toggle("visible", total > 0);
}

// Render cart sidebar items
function renderCartItems() {
  const area = document.getElementById("cartItemsArea");
  const footer = document.getElementById("cartFooter");

  if (cart.length === 0) {
    area.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <div class="cart-empty-title">Your cart is empty</div>
        <div class="cart-empty-sub">Browse our healthy products and add your favourites to the cart!</div>
      </div>`;
    footer.innerHTML = "";
    // Update cart title count
    document.getElementById("cartTitleCount").textContent = "0";
    return;
  }

  // Update title count
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cartTitleCount").textContent = totalQty;

  // Render items
  area.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <div class="cart-item-emoji" style="background:${item.bg}">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${(item.priceNum * item.qty).toLocaleString("en-IN")}</div>
      </div>
      <div class="cart-qty-controls">
        <button class="qty-btn remove" onclick="removeFromCart(${item.id})" title="Remove">🗑</button>
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `,
    )
    .join("");

  // Calculate totals
  const subtotal = cart.reduce((s, i) => s + i.priceNum * i.qty, 0);
  const delivery = subtotal >= 999 ? 0 : 79;
  const total = subtotal + delivery;

  footer.innerHTML = `
    <div class="cart-summary">
      <div class="cart-row">
        <span>Subtotal (${totalQty} item${totalQty > 1 ? "s" : ""})</span>
        <span>₹${subtotal.toLocaleString("en-IN")}</span>
      </div>
      <div class="cart-row">
        <span>Delivery</span>
        <span>${delivery === 0 ? '<span style="color:var(--sage);font-weight:600">FREE</span>' : "₹" + delivery}</span>
      </div>
      ${
        delivery > 0
          ? `<div class="cart-row" style="color:var(--sage);font-size:0.78rem;">
        <span>Add ₹${(999 - subtotal).toLocaleString("en-IN")} more for free delivery</span>
      </div>`
          : ""
      }
      <div class="cart-row total">
        <span>Total</span>
        <span>₹${total.toLocaleString("en-IN")}</span>
      </div>
    </div>
    <button class="confirm-order-btn" onclick="confirmOrder()">
      <span>✅</span> Confirm Order
    </button>
    <button class="clear-cart-btn" onclick="clearCart()">Clear Cart</button>
  `;
}

// ── Open/Close Cart Sidebar ──
function openCart() {
  document.getElementById("cartSidebar").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
  renderCartItems();
}

function closeCart() {
  document.getElementById("cartSidebar").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

// ══════════════════════════════════════
// ORDER CONFIRMATION
// ══════════════════════════════════════
function confirmOrder() {
  if (cart.length === 0) {
    showToast("⚠️ Your cart is empty!");
    return;
  }

  // Generate order ID
  const orderId = "VIT-" + Date.now().toString().slice(-8);

  // Calculate total
  const subtotal = cart.reduce((s, i) => s + i.priceNum * i.qty, 0);
  const delivery = subtotal >= 999 ? 0 : 79;
  const total = subtotal + delivery;

  // Build items summary for success modal
  const itemsHTML = cart
    .map(
      (item) => `
    <div class="success-item-row">
      <span class="success-item-name">${item.emoji} ${item.name} × ${item.qty}</span>
      <span class="success-item-price">₹${(item.priceNum * item.qty).toLocaleString("en-IN")}</span>
    </div>
  `,
    )
    .join("");

  // Populate success modal
  document.getElementById("successOrderId").innerHTML =
    `Order ID: <strong>${orderId}</strong>`;
  document.getElementById("successItemsList").innerHTML =
    itemsHTML +
    `
    <div class="success-total-row">
      <span>Total Paid</span>
      <span>₹${total.toLocaleString("en-IN")}</span>
    </div>
  `;

  // Launch confetti
  launchConfetti();

  // Show success modal
  document.getElementById("successOverlay").classList.add("open");

  // Close cart
  closeCart();

  // Clear cart after order
  clearCart();
}

function closeSuccess() {
  document.getElementById("successOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

// ── Confetti ──
function launchConfetti() {
  const container = document.getElementById("confettiContainer");
  container.innerHTML = "";
  const colors = [
    "#C9933A",
    "#5C8A6B",
    "#C4623A",
    "#7CB987",
    "#E8A830",
    "#1E3A2F",
  ];
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 30}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      width: ${4 + Math.random() * 8}px;
      height: ${4 + Math.random() * 8}px;
      border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
      animation-delay: ${Math.random() * 0.6}s;
      animation-duration: ${1.2 + Math.random() * 0.8}s;
    `;
    container.appendChild(piece);
  }
}

// ══════════════════════════════════════
// TOAST
// ══════════════════════════════════════
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
}

// ══════════════════════════════════════
// NEWSLETTER
// ══════════════════════════════════════
function subscribe() {
  const v = document.getElementById("nlEmail").value;
  if (!v || !v.includes("@")) {
    showToast("⚠️ Please enter a valid email address!");
    return;
  }
  document.getElementById("nlEmail").value = "";
  showToast("🎉 You're subscribed! Welcome to Vitara.");
}

// ══════════════════════════════════════
// SCROLL REVEAL
// ══════════════════════════════════════
function observeReveal() {
  const els = document.querySelectorAll(".reveal:not(.visible)");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en, i) => {
        if (en.isIntersecting) {
          setTimeout(() => en.target.classList.add("visible"), i * 80);
          obs.unobserve(en.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  els.forEach((el) => obs.observe(el));
}

// ══════════════════════════════════════
// NAV SCROLL EFFECT
// ══════════════════════════════════════
window.addEventListener("scroll", () => {
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 40);
});

// ══════════════════════════════════════
// HELPERS
// ══════════════════════════════════════
function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// ══════════════════════════════════════
// INIT
// ══════════════════════════════════════
buildGrid();
observeReveal();
