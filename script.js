// Zaxira SVG rasmlar (offline holat uchun)
const FALLBACK_WATCH =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="#141722"/>
    <circle cx="200" cy="150" r="68" fill="none" stroke="#e3c28d" stroke-width="3"/>
    <line x1="200" y1="150" x2="200" y2="105" stroke="#e3c28d" stroke-width="3" stroke-linecap="round"/>
    <line x1="200" y1="150" x2="232" y2="150" stroke="#f5f3ef" stroke-width="2" stroke-linecap="round"/>
    <text x="200" y="260" font-family="Georgia, serif" font-size="16" fill="#e3c28d" text-anchor="middle">SoatMax Atelier</text>
  </svg>
`);

const FALLBACK_ACCESSORY =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="#141722"/>
    <rect x="125" y="75" width="150" height="140" rx="20" fill="none" stroke="#e3c28d" stroke-width="3"/>
    <circle cx="200" cy="145" r="24" fill="none" stroke="#f5f3ef" stroke-width="2"/>
    <text x="200" y="260" font-family="Georgia, serif" font-size="16" fill="#e3c28d" text-anchor="middle">SoatMax Accessories</text>
  </svg>
`);

// Boshlang'ich mahsulotlar (Soatlar + Zaryadchik, AirPods, AUX, Chexollar, Tasmalar, Quti)
const DEFAULT_PRODUCTS = [
  // --- SOATLAR ---
  {
    id: 101,
    type: "soat",
    name: "SoatMax Heritage Gold",
    category: "Klassik",
    price: 450000,
    desc: "Oltin rangli korpus, sapfir qoplamali oyna va tabiiy charm tasma.",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700&q=80"
  },
  {
    id: 102,
    type: "soat",
    name: "Chrono Obsidian Sport",
    category: "Sport",
    price: 620000,
    desc: "10 ATM suvga chidamlilik va aniq xronografli sport modeli.",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=700&q=80"
  },
  {
    id: 103,
    type: "soat",
    name: "MaxWatch Ultra S9",
    category: "Smart",
    price: 790000,
    desc: "AMOLED ekran, Bluetooth qo‘ng‘iroqlar va 7 kunlik avtonom quvvat.",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=700&q=80"
  },
  {
    id: 104,
    type: "soat",
    name: "Atelier Steel Minimal",
    category: "Klassik",
    price: 510000,
    desc: "316L zanglamas po‘lat korpus, yapon kvarts mexanizmi.",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700&q=80"
  },
  {
    id: 105,
    type: "soat",
    name: "Lumiere Lady Quartz",
    category: "Ayollar",
    price: 410000,
    desc: "Nafis o‘lchamli ayollar soati va mayin po‘lat bilaguzuk.",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700&q=80"
  },
  {
    id: 106,
    type: "soat",
    name: "Noir Tactical Edition",
    category: "Sport",
    price: 540000,
    desc: "Mat-qora korpus, tungi fosfor yorug‘ligi va baquvvat dizayn.",
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=700&q=80"
  },

  // --- AKSESSUARLAR (Zaryadchik, AirPods, AUX, Chexollar, Tasmalar, Quti) ---
  {
    id: 201,
    type: "aksessuar",
    name: "AirPods Pro 2 (USB-C)",
    category: "AirPods",
    price: 380000,
    desc: "Faol shovqinni bekor qilish (ANC), shaffoflik rejimi va MagSafe quvvatlash g‘ilofi.",
    image: "https://images.unsplash.com/photo-1606746448655-6d7d999ebf31?w=700&q=80"
  },
  {
    id: 202,
    type: "aksessuar",
    name: "GaN Tezkor Zaryadchik 35W + Kabel",
    category: "Zaryadchik",
    price: 165000,
    desc: "Ikki portli USB-C tez quvvatlagich adapter va mustahkam PD kabel to‘plami.",
    image: "https://images.unsplash.com/photo-1632156752206-f6dac15dd37d?w=700&q=80"
  },
  {
    id: 203,
    type: "aksessuar",
    name: "Hi-Fi AUX Audio Kabel (3.5mm / Type-C)",
    category: "AUX",
    price: 75000,
    desc: "Avtomobil va audio tizimlar uchun shovqinsiz, oltin qoplamali AUX kabel.",
    image: "https://images.unsplash.com/photo-1742570923508-81cdd92b1fc0?w=700&q=80"
  },
  {
    id: 204,
    type: "aksessuar",
    name: "MagSafe Soft-Touch Telefon Chexoli",
    category: "Chexollar",
    price: 115000,
    desc: "iPhone va Samsung modellari uchun ichki mikrofibrali himoya chexollari.",
    image: "https://images.unsplash.com/photo-1571053172280-f955a42c3554?w=700&q=80"
  },
  {
    id: 205,
    type: "aksessuar",
    name: "Carbon & Matte Telefon Chexoli",
    category: "Chexollar",
    price: 135000,
    desc: "Zarbadan yuqori darajada himoyalovchi, barmoq izi qolmaydigan mat chexol.",
    image: "https://images.unsplash.com/photo-1515940175183-6798529cb860?w=700&q=80"
  },
  {
    id: 206,
    type: "aksessuar",
    name: "Italyan Charm Soat Tasmasi (20/22mm)",
    category: "Tasmalar",
    price: 120000,
    desc: "Tez yechiladigan mexanizmli yumshoq tabiiy charm tasma.",
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=700&q=80"
  },
  {
    id: 207,
    type: "aksessuar",
    name: "6 O‘rinli Hashamatli Soat Qutisi",
    category: "Qutichalar",
    price: 280000,
    desc: "Shisha qopqoqli va baxmal yostiqchali soat saqlash qutisi.",
    image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=700&q=80"
  }
];

const STORAGE_KEYS = {
  PRODUCTS: "soatmax_products_v3",
  CART: "soatmax_cart_v3",
  TG_CONFIG: "soatmax_tg_config",
  ORDERS: "soatmax_orders"
};

const ADMIN_PASS = "admin123";

// State
let products = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || DEFAULT_PRODUCTS;
let cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
let tgConfig = JSON.parse(localStorage.getItem(STORAGE_KEYS.TG_CONFIG)) || { token: "", chatId: "" };
let orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
let activeTypeFilter = "all";
let uploadedImageBase64 = "";

// DOM Elements
const catalogContainer = document.getElementById("catalogContainer");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cartCount = document.getElementById("cartCount");

const cartModal = document.getElementById("cartModal");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const loginModal = document.getElementById("loginModal");
const adminPanel = document.getElementById("adminPanel");

function saveProducts() {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

function saveCart() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
}

function formatPrice(num) {
  return Number(num).toLocaleString("uz-UZ") + " so'm";
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3000);
}

function compressImage(file, maxWidth = 600, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, maxWidth / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function getFallback(type) {
  return type === "aksessuar" ? FALLBACK_ACCESSORY : FALLBACK_WATCH;
}

function createProductCard(item) {
  const fallback = getFallback(item.type);
  const badgeLabel = item.type === "aksessuar" ? "Aksessuar" : "Soat";

  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-img-wrap">
      <img src="${item.image || fallback}" alt="${escapeHTML(item.name)}" onerror="this.src='${fallback}'" />
      <span class="prod-badge">${badgeLabel}</span>
    </div>
    <div class="product-body">
      <div class="product-cat">${escapeHTML(item.category)}</div>
      <h3 class="product-title">${escapeHTML(item.name)}</h3>
      <p class="product-desc">${escapeHTML(item.desc || "Sifatli va nafis mahsulot.")}</p>
      <div class="product-footer">
        <span class="product-price">${formatPrice(item.price)}</span>
        <button class="btn btn-champagne btn-sm" onclick="addToCart(${item.id})">
          Savatga
        </button>
      </div>
    </div>
  `;
  return card;
}

function renderCatalog() {
  const query = searchInput.value.trim().toLowerCase();
  const cat = categoryFilter.value;

  const filtered = products.filter((p) => {
    const matchType = activeTypeFilter === "all" || p.type === activeTypeFilter;
    const matchName =
      p.name.toLowerCase().includes(query) ||
      (p.desc && p.desc.toLowerCase().includes(query));
    const matchCat = cat === "all" || p.category === cat;
    return matchType && matchName && matchCat;
  });

  catalogContainer.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  const watchesList = filtered.filter((p) => p.type === "soat");
  const accList = filtered.filter((p) => p.type === "aksessuar");

  if (watchesList.length > 0) {
    const sec = document.createElement("section");
    sec.className = "catalog-section";
    sec.id = "soatlar-section";
    sec.innerHTML = `
      <div class="section-header">
        <div>
          <span class="eyebrow">01 &mdash; KOLLEKSIYA</span>
          <h2>Tanlangan <em>Soatlar</em></h2>
        </div>
        <span class="section-count">${watchesList.length} ta model</span>
      </div>
      <div class="products-grid"></div>
    `;
    const grid = sec.querySelector(".products-grid");
    watchesList.forEach((w) => grid.appendChild(createProductCard(w)));
    catalogContainer.appendChild(sec);
  }

  if (accList.length > 0) {
    const sec = document.createElement("section");
    sec.className = "catalog-section";
    sec.id = "aksessuarlar-section";
    sec.innerHTML = `
      <div class="section-header">
        <div>
          <span class="eyebrow">02 &mdash; QO‘SHIMCHA</span>
          <h2>Texno &amp; <em>Aksessuarlar</em></h2>
        </div>
        <span class="section-count">${accList.length} ta mahsulot</span>
      </div>
      <div class="products-grid"></div>
    `;
    const grid = sec.querySelector(".products-grid");
    accList.forEach((a) => grid.appendChild(createProductCard(a)));
    catalogContainer.appendChild(sec);
  }
}

// Cart
function updateCartBadge() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

window.addToCart = function (prodId) {
  const prod = products.find((p) => p.id === prodId);
  if (!prod) return;

  const existing = cart.find((item) => item.id === prodId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
  }
  saveCart();
  updateCartBadge();
  showToast(`"${prod.name}" savatga qo‘shildi`);
};

window.changeQty = function (prodId, delta) {
  const item = cart.find((i) => i.id === prodId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== prodId);
  }
  saveCart();
  updateCartBadge();
  renderCart();
};

function renderCart() {
  cartItemsEl.innerHTML = "";
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="hint">Savatingiz hozircha bo‘sh.</p>`;
    cartTotalEl.textContent = "0 so'm";
    return;
  }

  let total = 0;
  cart.forEach((item) => {
    const prod = products.find((p) => p.id === item.id);
    const currentPrice = prod ? prod.price : item.price;
    total += currentPrice * item.qty;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <strong>${escapeHTML(item.name)}</strong><br/>
        <small class="hint">${formatPrice(currentPrice)}</small>
      </div>
      <div class="cart-item-actions">
        <button class="btn btn-glass btn-sm" onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button class="btn btn-glass btn-sm" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    `;
    cartItemsEl.appendChild(row);
  });

  cartTotalEl.textContent = formatPrice(total);
}

// Telegram
async function sendTelegramMessage(text) {
  if (!tgConfig.token || !tgConfig.chatId) {
    throw new Error("Bot Token yoki Chat ID kiritilmagan! Admin Paneldan sozlang.");
  }

  const response = await fetch(`https://api.telegram.org/bot${tgConfig.token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: tgConfig.chatId,
      text: text,
      parse_mode: "HTML"
    })
  });

  const data = await response.json();
  if (!data.ok) throw new Error(data.description || "Telegram API xatoligi");
  return data;
}

document.getElementById("checkoutForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    showToast("Savat bo‘sh! Avval mahsulot tanlang.");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const note = document.getElementById("customerNote").value.trim();

  let total = 0;
  const itemsText = cart
    .map((item, idx) => {
      const prod = products.find((p) => p.id === item.id);
      const price = prod ? prod.price : item.price;
      const subtotal = price * item.qty;
      total += subtotal;
      return `${idx + 1}. <b>${escapeHTML(item.name)}</b> — ${item.qty} dona (${formatPrice(subtotal)})`;
    })
    .join("\n");

  const message =
    `⌚ <b>YANGI BUYURTMA — SoatMax</b>\n\n` +
    `👤 <b>Mijoz:</b> ${escapeHTML(name)}\n` +
    `📞 <b>Telefon:</b> ${escapeHTML(phone)}\n` +
    `📍 <b>Manzil:</b> ${escapeHTML(address)}\n` +
    (note ? `📝 <b>Izoh:</b> ${escapeHTML(note)}\n` : "") +
    `\n🛒 <b>Mahsulotlar:</b>\n${itemsText}\n\n` +
    `💰 <b>Jami summa:</b> ${formatPrice(total)}`;

  const btn = document.getElementById("submitOrderBtn");
  btn.disabled = true;
  btn.textContent = "Yuborilmoqda...";

  let tgStatus = "Telegramga yuborildi ✅";
  try {
    await sendTelegramMessage(message);
    showToast("Buyurtmangiz Telegramga yuborildi!");
  } catch (err) {
    tgStatus = "Yuborilmadi ❌ (" + err.message + ")";
    alert("Buyurtma saqlandi, lekin Telegramga yuborishda xatolik:\n" + err.message);
  } finally {
    orders.unshift({
      id: Date.now(),
      date: new Date().toLocaleString("uz-UZ"),
      name,
      phone,
      address,
      total,
      tgStatus
    });
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));

    cart = [];
    saveCart();
    updateCartBadge();
    renderCart();
    e.target.reset();
    cartModal.classList.add("hidden");
    btn.disabled = false;
    btn.textContent = "Buyurtmani Telegramga yuborish";
  }
});

// Admin Panel
function renderAdminProducts() {
  const container = document.getElementById("adminProductsList");
  container.innerHTML = "";

  if (products.length === 0) {
    container.innerHTML = `<p class="hint">Mahsulotlar ro‘yxati bo‘sh.</p>`;
    return;
  }

  products.forEach((prod) => {
    const fallback = getFallback(prod.type);
    const row = document.createElement("div");
    row.className = "admin-prod-row";
    row.innerHTML = `
      <img src="${prod.image || fallback}" onerror="this.src='${fallback}'" />
      <div class="admin-prod-meta">
        <strong>${escapeHTML(prod.name)}</strong><br/>
        <small class="hint">${prod.type === "aksessuar" ? "Aksessuar" : "Soat"} &bull; ${escapeHTML(prod.category)}</small>
      </div>
      <div class="admin-price-edit">
        <input type="number" id="price-input-${prod.id}" value="${prod.price}" min="1000" />
        <button class="btn btn-champagne btn-sm" onclick="updateProductPrice(${prod.id})">Saqlash</button>
        <button class="btn btn-danger btn-sm" onclick="deleteProduct(${prod.id})">O‘chirish</button>
      </div>
    `;
    container.appendChild(row);
  });
}

window.updateProductPrice = function (id) {
  const input = document.getElementById(`price-input-${id}`);
  const newPrice = Number(input.value);
  if (!newPrice || newPrice <= 0) {
    showToast("To‘g‘ri narx kiriting!");
    return;
  }
  const prod = products.find((p) => p.id === id);
  if (prod) {
    prod.price = newPrice;
    saveProducts();
    renderCatalog();
    showToast(`"${prod.name}" narxi yangilandi`);
  }
};

window.deleteProduct = function (id) {
  if (!confirm("Rostdan ham bu mahsulotni o‘chirmoqchimisiz?")) return;
  products = products.filter((p) => p.id !== id);
  saveProducts();
  renderCatalog();
  renderAdminProducts();
  showToast("Mahsulot o‘chirildi");
};

function renderAdminOrders() {
  const container = document.getElementById("adminOrdersList");
  container.innerHTML = "";
  if (orders.length === 0) {
    container.innerHTML = `<p class="hint">Hali buyurtmalar kelib tushmagan.</p>`;
    return;
  }

  orders.forEach((ord) => {
    const div = document.createElement("div");
    div.className = "order-card";
    div.innerHTML = `
      <div><strong>${escapeHTML(ord.name)}</strong> (${escapeHTML(ord.phone)}) &mdash; <small class="hint">${ord.date}</small></div>
      <div>Manzil: ${escapeHTML(ord.address)}</div>
      <div>Jami: <strong>${formatPrice(ord.total)}</strong> &bull; ${escapeHTML(ord.tgStatus)}</div>
    `;
    container.appendChild(div);
  });
}

document.getElementById("prodImageFile").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  const preview = document.getElementById("imagePreview");
  if (!file) {
    uploadedImageBase64 = "";
    preview.classList.add("hidden");
    return;
  }
  try {
    uploadedImageBase64 = await compressImage(file);
    preview.src = uploadedImageBase64;
    preview.classList.remove("hidden");
  } catch {
    showToast("Rasmni o‘qishda xatolik!");
  }
});

document.getElementById("addProductForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const type = document.getElementById("prodType").value;
  const category = document.getElementById("prodCategory").value;
  const name = document.getElementById("prodName").value.trim();
  const price = Number(document.getElementById("prodPrice").value);
  const urlImg = document.getElementById("prodImageUrl").value.trim();
  const desc = document.getElementById("prodDesc").value.trim();

  const finalImage = uploadedImageBase64 || urlImg || getFallback(type);

  products.unshift({
    id: Date.now(),
    type,
    name,
    category,
    price,
    desc,
    image: finalImage
  });

  saveProducts();
  renderCatalog();
  renderAdminProducts();

  e.target.reset();
  uploadedImageBase64 = "";
  document.getElementById("imagePreview").classList.add("hidden");
  showToast("Yangi mahsulot qo‘shildi!");
});

document.getElementById("telegramForm").addEventListener("submit", (e) => {
  e.preventDefault();
  tgConfig.token = document.getElementById("tgBotToken").value.trim();
  tgConfig.chatId = document.getElementById("tgChatId").value.trim();
  localStorage.setItem(STORAGE_KEYS.TG_CONFIG, JSON.stringify(tgConfig));
  document.getElementById("tgStatus").textContent = "Sozlamalar saqlandi!";
  showToast("Telegram sozlamalari saqlandi");
});

document.getElementById("testTgBtn").addEventListener("click", async () => {
  const statusEl = document.getElementById("tgStatus");
  tgConfig.token = document.getElementById("tgBotToken").value.trim();
  tgConfig.chatId = document.getElementById("tgChatId").value.trim();

  statusEl.textContent = "Yuborilmoqda...";
  try {
    await sendTelegramMessage("✅ <b>SoatMax</b> saytidan test xabar muvaffaqiyatli keldi!");
    statusEl.textContent = "Test xabar Telegramga yuborildi!";
  } catch (err) {
    statusEl.textContent = "Xatolik: " + err.message;
  }
});

// Events & Modals
document.getElementById("cartBtn").addEventListener("click", () => {
  renderCart();
  cartModal.classList.remove("hidden");
});
document.getElementById("closeCartBtn").addEventListener("click", () => cartModal.classList.add("hidden"));

document.getElementById("adminBtn").addEventListener("click", () => {
  loginModal.classList.remove("hidden");
  document.getElementById("adminPassword").focus();
});
document.getElementById("closeLoginBtn").addEventListener("click", () => loginModal.classList.add("hidden"));
document.getElementById("closeAdminBtn").addEventListener("click", () => adminPanel.classList.add("hidden"));

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (document.getElementById("adminPassword").value === ADMIN_PASS) {
    loginModal.classList.add("hidden");
    document.getElementById("adminPassword").value = "";
    document.getElementById("tgBotToken").value = tgConfig.token || "";
    document.getElementById("tgChatId").value = tgConfig.chatId || "";
    renderAdminProducts();
    renderAdminOrders();
    adminPanel.classList.remove("hidden");
  } else {
    showToast("Parol noto‘g‘ri!");
  }
});

document.querySelectorAll(".admin-tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".admin-tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".admin-tab-content").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
    if (btn.dataset.tab === "tab-orders") renderAdminOrders();
  });
});

document.querySelectorAll(".type-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".type-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeTypeFilter = tab.dataset.type;
    renderCatalog();
  });
});

searchInput.addEventListener("input", renderCatalog);
categoryFilter.addEventListener("change", renderCatalog);

// Init
renderCatalog();
updateCartBadge();