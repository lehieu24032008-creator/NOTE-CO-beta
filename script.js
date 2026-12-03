/* ======== NOTE&CO — Script ======== */

let products = [];
let collections = [];

const fallbackProducts = [
  { id: 5, name: "Bìa sơ mi trong", brand: "DELI", category: "Bìa hồ sơ, lưu trữ tài liệu", price: 18000, unit: "/ xấp 10", tag: "Bán chạy", color: "visual-blue", image: "assets/products/bia-so-mi.webp", description: "Bìa sơ mi trong suốt dày dặn, đục lỗ chuẩn còng, bảo vệ tài liệu A4 không bị nhàu hay thấm nước." },
  { id: 20, name: "Bút chì bấm Pentel", brand: "PENTEL", category: "Dụng cụ học tập", price: 65000, unit: "/ cây", tag: "Được yêu thích", color: "visual-purple", image: "assets/products/but-chi-bam-pentel.jpg", description: "Bút chì bấm Pentel Nhật Bản thân cầm chắc tay, cơ chế bấm ngòi 0.5mm mượt và bền bỉ." },
  { id: 52, name: "Dập ghim deli", brand: "DELI", category: "Dụng cụ văn phòng", price: 48000, unit: "/ chiếc", tag: "Được yêu thích", color: "visual-yellow", image: "assets/products/dap-ghim-deli.webp", description: "Dập ghim văn phòng Deli trợ lực nhẹ tay, đóng được nhiều tờ giấy cùng lúc, bền bỉ." },
  { id: 63, name: "Bút chì màu artmate", brand: "ARTMATE", category: "Mỹ thuật", price: 78000, unit: "/ hộp", tag: "Mới về", color: "visual-peach", image: "assets/products/but-chi-mau-artmate.jpg", description: "Bộ bút chì màu Artmate sắc nét, màu lên tươi và mịn, dễ phối chuyển sắc khi vẽ." },
  { id: 75, name: "Bộ sách kết nối tri thức 12", brand: "NXB GIÁO DỤC", category: "Sách giáo khoa", price: 255000, unit: "/ bộ", tag: "Mới về", color: "visual-blue", image: "assets/products/bo-sach-ket-noi-tri-thuc-12.jpg", description: "Trọn bộ sách giáo khoa Kết Nối Tri Thức với cuộc sống lớp 12 chuẩn chương trình mới." },
  { id: 99, name: "Harry Potter và Hòn Đá Phù Thủy", brand: "J.K. ROWLING", category: "Sách văn học", price: 150000, unit: "/ quyển", tag: "Được yêu thích", color: "visual-yellow", image: "assets/products/harry-potter-1-hon-da-phu-thuy.webp", description: "Tập 1 mở ra thế giới phép thuật kỳ diệu của trường Hogwarts và hành trình đầu tiên của Harry Potter." },
  { id: 116, name: "Sổ tay bìa da A5", brand: "NOTE&CO", category: "Sản phẩm giấy", price: 89000, unit: "/ quyển", tag: "Mới về", color: "visual-peach", image: "assets/products/so-tay-bia-da-a5.webp", description: "Sổ tay bìa da PU khổ A5 sang trọng, giấy dày 100gsm chống thấm mực, phù hợp ghi chép và quà tặng." },
  { id: 123, name: "Casio 580VN", brand: "CASIO", category: "Thiết bị và phụ kiện", price: 690000, unit: "/ chiếc", tag: "Bán chạy", color: "visual-green", image: "assets/products/casio-580vn.webp", description: "Máy tính khoa học Casio FX-580VN X màn hình độ phân giải cao, được phép mang vào phòng thi." },
  { id: 134, name: "Hộp giấy Kraft", brand: "NOTE&CO", category: "Trang trí quà", price: 35000, unit: "/ chiếc", tag: "Được yêu thích", color: "visual-peach", image: "assets/products/hop-giay-kraft.png", description: "Hộp quà giấy Kraft cứng cáp phong cách tối giản, dễ phối ruy băng và thiệp chúc mừng." },
  { id: 140, name: "Ruy băng quà satin", brand: "NOTE&CO", category: "Trang trí quà", price: 25000, unit: "/ cuộn", tag: "Mới về", color: "visual-purple", image: "assets/products/ruy-bang-qua-satin.webp", description: "Ruy băng satin mịn, độ bóng nhẹ, dễ buộc bow và giữ nếp đẹp cho món quà tặng." },
  { id: 141, name: "Thiệp chúc mừng Kraft", brand: "NOTE&CO", category: "Trang trí quà", price: 15000, unit: "/ cái", tag: "Được yêu thích", color: "visual-yellow", image: "assets/products/thiep-chuc-mung-kraft.webp", description: "Thiệp giấy Kraft bền, bề mặt khê khéo, gửi lời chúc ấm áp kèm cùng món quà." },
  { id: 142, name: "Giấy bọc quà hoa văn", brand: "NOTE&CO", category: "Trang trí quà", price: 45000, unit: "/ gói", tag: "Bán chạy", color: "visual-blue", image: "assets/products/giay-boc-qua-hoa-van.webp", description: "Gói giấy bọc quà hoa văn tươi tắn, đủ màu sắc cho sinh nhật, lễ tết và ngày khai giảng." },
  { id: 143, name: "Hộp quà lưới gegg", brand: "NOTE&CO", category: "Trang trí quà", price: 32000, unit: "/ chiếc", tag: "Mới về", color: "visual-peach", image: "assets/products/hop-qua-luoi.webp", description: "Hộp quà lưới gegg trong suốt, xếp chồng được, phù hợp bánh kẹo và đồ thủ công nhỏ." },
];

/* ======== Collections data ======== */
const fallbackCollections = [
  {
    id: "back-to-school",
    name: "Back to School 2026",
    desc: "Những món cần thiết cho năm học mới — từ bút viết, vở 200 trang đến máy tính Casio và sách giáo khoa.",
    productIds: [20, 32, 117, 123, 75, 12],
    color: "#e0edf3",
    accent: "#4a8db7",
  },
  {
    id: "minimal-desk",
    name: "Minimal Desk Setup",
    desc: "Gọn gàng, tối giản — bàn làm việc đẹp bắt đầu từ khay mica, kệ hồ sơ, sổ tay và giấy note.",
    productIds: [7, 8, 52, 116, 114, 109],
    color: "#e9e8dc",
    accent: "#7c8a6e",
  },
  {
    id: "art-studio",
    name: "Sách hay & Mỹ thuật",
    desc: "Góc đọc sách kinh điển cùng họa cụ màu nước, cọ vẽ cho những giờ thư giãn và sáng tạo.",
    productIds: [63, 66, 69, 84, 86, 99],
    color: "#f5e4e0",
    accent: "#c97856",
  },
];

/* ======== API & State ======== */
const API_BASE =
  window.location.protocol === "file:" ? "http://localhost:3000/api" : "/api";

let state = {
  filter: "Tất cả",
  search: "",
  sort: "featured",
  cart: JSON.parse(localStorage.getItem("notecoGuestCart") || "[]"),
  wishlist: new Set(),
};
let authToken = localStorage.getItem("notecoToken") || null;
let currentUser = JSON.parse(localStorage.getItem("notecoUser") || "null");
let pendingAddProductId = null;

async function apiFetch(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (authToken) headers.Authorization = `Bearer ${authToken}`;
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && authToken) {
      authToken = null;
      currentUser = null;
      localStorage.removeItem("notecoToken");
      localStorage.removeItem("notecoUser");
      updateAuthUI();
    }
    throw new Error(data.message || "Có lỗi xảy ra");
  }
  return data;
}

function saveGuestCart() {
  if (!authToken) {
    localStorage.setItem("notecoGuestCart", JSON.stringify(state.cart));
  }
}

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const formatPrice = (n) => new Intl.NumberFormat("vi-VN").format(n) + "đ";

function syncSiteChromeHeight() {
  const chrome = $(".site-chrome");
  if (!chrome) return;
  document.documentElement.style.setProperty(
    "--site-chrome-height",
    `${chrome.getBoundingClientRect().height}px`,
  );
}

syncSiteChromeHeight();
window.addEventListener("resize", syncSiteChromeHeight);

function scrollToSection(id, { behavior = "smooth", updateHash = true } = {}) {
  const target = document.getElementById(id);
  if (!target) return false;
  syncSiteChromeHeight();
  const offset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-chrome-height")) || 0;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset - 16);
  target.classList.add("is-visible");
  if (updateHash) history.pushState(null, "", `#${id}`);
  window.scrollTo({ top, behavior });
  return true;
}

document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute("href").slice(1);
  if (!id || !document.getElementById(id)) return;
  e.preventDefault();
  scrollToSection(id);
});

if (window.location.hash) {
  requestAnimationFrame(() => scrollToSection(window.location.hash.slice(1), { behavior: "auto", updateHash: false }));
}

/* ======== Loyalty wallet ======== */
let walletData = { coins: 0, spin_multiplier: 1, transactions: [], vouchers: [] };
let spinRotation = 0;
function updateWalletStatus(multiplier = walletData.spin_multiplier || 1) {
  const status = $("#spinBoostStatus");
  if (!status) return;
  status.textContent = multiplier === 2 ? "Đang có x2 cho lượt quay kế tiếp" : "Lượt kế tiếp: x1 xu";
  status.classList.toggle("is-boosted", multiplier === 2);
}
function updateWalletBalance(coins = walletData.coins) {
  walletData.coins = coins;
  $("#walletCoinCount").textContent = coins.toLocaleString("vi-VN");
  $("#walletBalance").textContent = coins.toLocaleString("vi-VN");
  updateWalletStatus();
}
function showWalletDelta(label, amount) {
  const delta = $("#walletDelta");
  if (!delta) return;
  delta.className = "wallet-delta " + (amount < 0 ? "is-negative" : "is-positive") + " is-visible";
  delta.textContent = label;
  void delta.offsetWidth;
  delta.classList.remove("is-visible");
  requestAnimationFrame(() => delta.classList.add("is-visible"));
}
function animateWalletBalance(from, to, deltaLabel, deltaAmount) {
  const start = Number(from) || 0;
  const end = Number(to) || 0;
  const startedAt = performance.now();
  const duration = 650;
  showWalletDelta(deltaLabel, deltaAmount);
  const tick = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(start + (end - start) * eased);
    $("#walletCoinCount").textContent = value.toLocaleString("vi-VN");
    $("#walletBalance").textContent = value.toLocaleString("vi-VN");
    if (progress < 1) requestAnimationFrame(tick);
    else updateWalletBalance(end);
  };
  requestAnimationFrame(tick);
}
function renderWalletHistory() {
  const el = $("#walletHistory");
  el.innerHTML = walletData.transactions.length ? walletData.transactions.map((t) => `<div class="wallet-history-row"><span>${t.description}<small>${new Date(t.created_at).toLocaleString("vi-VN")}</small></span><b class="${t.amount >= 0 ? "coin-positive" : "coin-negative"}">${t.amount >= 0 ? "+" : ""}${t.amount} xu</b></div>`).join("") : "<p class='wallet-helper'>Chưa có giao dịch xu nào.</p>";
}
function renderOwnedVouchers() {
  const el = $("#myVouchers");
  if (!walletData.vouchers.length) {
    el.innerHTML = "";
    return;
  }
  const sorted = [...walletData.vouchers].sort((a, b) => {
    const aUsed = a.status !== "available" ? 1 : 0;
    const bUsed = b.status !== "available" ? 1 : 0;
    return aUsed - bUsed;
  });
  el.innerHTML = `<h3>Voucher của bạn</h3>${sorted
    .map((v) => {
      const isAvailable = v.status === "available";
      return `<div class="owned-voucher${isAvailable ? "" : " is-used"}">
        <div class="owned-voucher__info">
          <span>${v.title} · <strong>${v.discount_text}</strong></span>
          ${v.description ? `<small>${v.description}</small>` : ""}
        </div>
        <div class="owned-voucher__meta">
          <span class="owned-voucher__status ${isAvailable ? "is-available" : "is-used"}">${isAvailable ? "Khả dụng" : "Đã sử dụng"}</span>
          <button type="button" class="owned-voucher__code" data-copy-voucher="${v.code}" ${isAvailable ? "" : "disabled"} title="${isAvailable ? "Nhấn để sao chép mã" : "Voucher đã sử dụng"}"><code>${v.code}</code></button>
        </div>
      </div>`;
    })
    .join("")}`;
}
async function loadWallet() {
  walletData = await apiFetch("/wallet");
  updateWalletBalance(); renderWalletHistory(); renderOwnedVouchers();
  const vouchers = await apiFetch("/wallet/vouchers");
  $("#voucherGrid").innerHTML = vouchers.map((v) => `<article class="voucher-card"><h3>${v.title}</h3><p>${v.description}</p><strong>${v.discount_text} · ${v.cost} xu</strong><button data-redeem-voucher="${v.id}" ${walletData.coins < v.cost ? "disabled" : ""}>Đổi voucher</button></article>`).join("");
}
async function openWallet(tab = "spin") {
  if (!authToken) { openAuth("login"); toast("Đăng nhập để dùng ví tích lũy", "error"); return; }
  try { await loadWallet(); } catch (err) { toast(err.message, "error"); return; }
  $("#walletModal").classList.add("is-open"); $("#walletOverlay").classList.add("is-open"); document.body.style.overflow = "hidden";
  $$(".wallet-tab").forEach((b) => b.classList.toggle("is-active", b.dataset.walletTab === tab));
  $$(".wallet-panel").forEach((p) => p.classList.toggle("is-active", p.id === `wallet${tab.charAt(0).toUpperCase() + tab.slice(1)}Panel`));
}
function closeWallet() { $("#walletModal").classList.remove("is-open"); $("#walletOverlay").classList.remove("is-open"); document.body.style.overflow = ""; }

/* ======== Products ======== */
function renderProducts() {
  const q = state.search.trim().toLowerCase();
  let list = products.filter(
    (p) =>
      (state.filter === "Tất cả" || p.category === state.filter) &&
      (!q || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q)),
  );
  if (state.sort === "priceAsc") list.sort((a, b) => a.price - b.price);
  if (state.sort === "priceDesc") list.sort((a, b) => b.price - a.price);
  const grid = $("#productsGrid");
  grid.innerHTML = list
    .map(
      (p, i) => `
    <article class="product-card" style="animation-delay:${i * 60}ms">
      <div class="product-visual ${p.color}">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
        <button class="wish-btn ${state.wishlist.has(p.id) ? "is-active" : ""}" data-wish="${p.id}" aria-label="Thêm ${p.name} vào yêu thích">
          <svg class="icon"><use href="#i-heart"/></svg>
        </button>
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <p class="product-brand">${p.brand}</p>
        <h3 class="product-name" title="${p.name}">${p.name}</h3>
        <div class="product-meta">
          <div>
            <span class="product-price">${formatPrice(p.price)}</span>
            <span class="product-unit"> ${p.unit}</span>
            <p class="product-stock ${p.stock <= 0 ? "stock-out" : ""}">${p.stock <= 0 ? "Hết hàng" : `Còn ${p.stock}`}</p>
          </div>
          <div class="product-qty">
            <button class="add-btn ${p.stock <= 0 ? "disabled" : ""}" data-add="${p.id}" ${p.stock <= 0 ? "disabled" : ""} aria-label="Thêm ${p.name} vào giỏ">
              <svg class="icon"><use href="#i-bag"/></svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  `,
    )
    .join("");
  $("#emptyState").classList.toggle("is-visible", list.length === 0);
  grid.style.display = list.length ? "grid" : "none";
}

/* ======== Cart ======== */
function renderCart() {
  const count = state.cart.reduce((n, i) => n + i.qty, 0);
  $("#cartCount").textContent = count;
  $("#drawerCount").textContent = count;
  $("#cartItems").innerHTML = state.cart
    .map(
      (item) => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}"/>
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>${item.brand} · ${formatPrice(item.price)}</p>
        <p class="cart-item-stock ${item.stock <= 0 ? "stock-out" : ""}">${item.stock <= 0 ? "Hết hàng" : `Còn ${item.stock}`}</p>
        <div class="qty-control">
          <button data-minus="${item.id}">−</button>
          <input type="number" class="cart-qty-input" data-cart-qty="${item.id}" min="1" max="${item.stock || 1}" value="${item.qty}" />
          <button data-plus="${item.id}">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-cart-remove="${item.id}" aria-label="Xóa ${item.name} khỏi giỏ hàng">
        <svg class="icon"><use href="#i-close"/></svg>
      </button>
      <strong class="cart-item-price">${formatPrice(item.price * item.qty)}</strong>
    </div>
  `,
    )
    .join("");
  const empty = state.cart.length === 0;
  $("#cartEmpty").classList.toggle("is-visible", empty);
  $("#cartSummary").style.display = empty ? "none" : "block";
  $("#cartItems").style.display = empty ? "none" : "block";
  $("#subtotal").textContent = formatPrice(
    state.cart.reduce((n, i) => n + i.price * i.qty, 0),
  );
}

function openCart() {
  renderCart();
  $("#cartDrawer").classList.add("is-open");
  $("#drawerOverlay").classList.add("is-open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  $("#cartDrawer").classList.remove("is-open");
  $("#drawerOverlay").classList.remove("is-open");
  document.body.style.overflow = "";
}

function toast(text, type = "success") {
  const t = $("#toast");
  t.className = "toast is-visible" + (type === "error" ? " toast--error" : "");
  $("#toastText").textContent = text;
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2500);
}

async function addToCart(id, qty = 1) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  if (!authToken) {
    toast("Vui lòng đăng nhập để thêm vào giỏ hàng", "error");
    openAuth("login");
    return;
  }
  if (authToken) {
    try {
      const res = await apiFetch("/cart", {
        method: "POST",
        body: JSON.stringify({ product_id: id, quantity: qty }),
      });
      state.cart = res.items;
      renderCart();
      toast(`${p.name} đã được thêm vào giỏ`);
    } catch (err) {
      toast(err.message, "error");
    }
    return;
  }
}

/* ======== Quick View ======== */
function openQuick(id) {
  const p = products.find((x) => x.id === id);
  $("#quickBrand").textContent = p.brand;
  $("#quickName").textContent = p.name;
  $("#quickPrice").textContent = formatPrice(p.price) + " " + p.unit;
  $("#quickDescription").textContent = p.description || "Sản phẩm chính hãng tại NOTE&CO, chọn lọc kỹ lưỡng cho học tập và làm việc.";
  $("#quickUnit").textContent = p.unit.replace("/ ", "");
  $("#quickImage").style.backgroundImage = `url(${p.image})`;
  $("#quickImage").className = `quick-image ${p.color}`;
  $("#quickAdd").dataset.addQuick = p.id;
  $("#quickStock").textContent = p.stock <= 0 ? "Hết hàng" : `Còn ${p.stock}`;
  $("#quickStock").className = p.stock <= 0 ? "stock-out" : "";
  $("#quickQty").max = p.stock || 1;
  $("#quickQty").value = 1;
  if (p.stock <= 0) {
    $("#quickAdd").disabled = true;
  } else {
    $("#quickAdd").disabled = false;
  }
  $("#quickView").classList.add("is-open");
  $("#quickOverlay").classList.add("is-open");
}
function closeQuick() {
  $("#quickView").classList.remove("is-open");
  $("#quickOverlay").classList.remove("is-open");
}

/* ======== Auth Modal ======== */
function openAuth(tab = "login") {
  const modal = $("#authModal");
  modal.classList.add("is-open");
  $("#authOverlay").classList.add("is-open");
  document.body.style.overflow = "hidden";
  switchAuthTab(tab);
}
function closeAuth() {
  $("#authModal").classList.remove("is-open");
  $("#authOverlay").classList.remove("is-open");
  document.body.style.overflow = "";
  // Clear form
  $$("#authModal input").forEach((i) => (i.value = ""));
  $$("#authModal .form-error").forEach((e) => (e.textContent = ""));
}

/* ======== Confirm modal (replaces browser confirm) ======== */
let confirmResolve = null;
function openConfirm(message) {
  return new Promise((resolve) => {
    confirmResolve = resolve;
    $("#confirmMessage").textContent = message;
    $("#confirmModal").classList.add("is-open");
    $("#confirmOverlay").classList.add("is-open");
    document.body.style.overflow = "hidden";
    $("#confirmOk").focus();
  });
}
function closeConfirm() {
  $("#confirmModal").classList.remove("is-open");
  $("#confirmOverlay").classList.remove("is-open");
  document.body.style.overflow = "";
  confirmResolve = null;
}
$("#confirmCancel").addEventListener("click", () => {
  const resolve = confirmResolve;
  closeConfirm();
  if (resolve) resolve(false);
});
$("#confirmOk").addEventListener("click", () => {
  const resolve = confirmResolve;
  closeConfirm();
  if (resolve) resolve(true);
});
$("#confirmOverlay").addEventListener("click", () => {
  const resolve = confirmResolve;
  closeConfirm();
  if (resolve) resolve(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#confirmModal").classList.contains("is-open")) {
    closeConfirm();
    if (confirmResolve) confirmResolve(false);
  }
});
function switchAuthTab(tab) {
  $$(".auth-tab").forEach((t) =>
    t.classList.toggle("is-active", t.dataset.tab === tab),
  );
  $$(".auth-form").forEach((f) =>
    f.classList.toggle("is-active", f.id === tab + "Form"),
  );
}

async function syncUserSession() {
  if (!authToken) return;
  try {
    if (state.cart.length > 0) {
      state.cart = await apiFetch("/cart/sync", {
        method: "POST",
        body: JSON.stringify({
          items: state.cart.map((i) => ({ product_id: i.id, quantity: i.qty })),
        }),
      });
      localStorage.removeItem("notecoGuestCart");
    } else {
      state.cart = await apiFetch("/cart");
    }
    const wl = await apiFetch("/wishlist");
    state.wishlist = new Set(wl.productIds || []);
    renderCart();
    renderProducts();
    try {
      await loadWallet();
    } catch (walletErr) {
      console.warn("Wallet sync failed:", walletErr.message);
    }
  } catch (err) {
    console.warn("Sync session failed:", err.message);
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const email = $("#loginEmail").value.trim();
  const pass = $("#loginPassword").value;
  const errEl = $("#loginError");
  errEl.textContent = "";
  if (!email || !pass) {
    errEl.textContent = "Vui lòng nhập đầy đủ thông tin.";
    return;
  }
  try {
    const data = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password: pass }),
    });
    authToken = data.token;
    currentUser = {
      id: data.user.id,
      name: data.user.full_name,
      email: data.user.email,
    };
    localStorage.setItem("notecoToken", authToken);
    localStorage.setItem("notecoUser", JSON.stringify(currentUser));
    updateAuthUI();
    closeAuth();
    await syncUserSession();
    toast(`Chào mừng trở lại, ${currentUser.name}! 👋`);
  } catch (err) {
    errEl.textContent = err.message;
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const name = $("#regName").value.trim();
  const email = $("#regEmail").value.trim();
  const pass = $("#regPassword").value;
  const pass2 = $("#regPassword2").value;
  const errEl = $("#regError");
  errEl.textContent = "";
  if (!name || !email || !pass || !pass2) {
    errEl.textContent = "Vui lòng nhập đầy đủ thông tin.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errEl.textContent = "Email không hợp lệ.";
    return;
  }
  if (pass.length < 6) {
    errEl.textContent = "Mật khẩu tối thiểu 6 ký tự.";
    return;
  }
  if (pass !== pass2) {
    errEl.textContent = "Mật khẩu xác nhận không khớp.";
    return;
  }
  try {
    const data = await apiFetch("/auth/register", {
      method: "POST",
      body: JSON.stringify({ full_name: name, email, password: pass }),
    });
    authToken = data.token;
    currentUser = {
      id: data.user.id,
      name: data.user.full_name,
      email: data.user.email,
    };
    localStorage.setItem("notecoToken", authToken);
    localStorage.setItem("notecoUser", JSON.stringify(currentUser));
    updateAuthUI();
    closeAuth();
    await syncUserSession();
    toast(`Đăng ký thành công! Chào ${name} 🎉`);
  } catch (err) {
    errEl.textContent = err.message;
  }
}

function logout() {
  authToken = null;
  currentUser = null;
  state.cart = [];
  state.wishlist = new Set();
  localStorage.removeItem("notecoToken");
  localStorage.removeItem("notecoUser");
  localStorage.removeItem("notecoGuestCart");
  updateAuthUI();
  renderCart();
  renderProducts();
  closeUserMenu();
  toast("Đã đăng xuất thành công");
}

function updateAuthUI() {
  const btn = $("#accountBtn");
  if (currentUser) {
    btn.innerHTML = `<span class="user-avatar">${currentUser.name.charAt(0).toUpperCase()}</span><span>${currentUser.name}</span>`;
    btn.classList.add("logged-in");
    // Update user menu
    const menuAvatar = $("#menuAvatar");
    if (menuAvatar)
      menuAvatar.textContent = currentUser.name.charAt(0).toUpperCase();
    const menuName = $("#menuName");
    if (menuName) menuName.textContent = currentUser.name;
    const menuEmail = $("#menuEmail");
    if (menuEmail) menuEmail.textContent = currentUser.email;
  } else {
    btn.innerHTML = `<svg class="icon"><use href="#i-user"/></svg><span>Tài khoản</span>`;
    btn.classList.remove("logged-in");
  }
}

/* ======== User menu ======== */
function openUserMenu() {
  const menu = $("#userMenu");
  menu.classList.toggle("is-open");
}
function closeUserMenu() {
  $("#userMenu").classList.remove("is-open");
}

function closeCategoryMenu() {
  const menu = $("#categoryMenu");
  const trigger = $("#categoryBtn");
  menu.classList.remove("is-open");
  trigger.setAttribute("aria-expanded", "false");
}

$("#categoryBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  const menu = $("#categoryMenu");
  const isOpen = menu.classList.toggle("is-open");
  $("#categoryBtn").setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("click", (e) => {
  if (!e.target.closest("#categoryMenu") && !e.target.closest("#categoryBtn")) {
    closeCategoryMenu();
  }
});

/* ======== Collections modal ======== */
function openCollections() {
  const modal = $("#collectionsModal");
  renderCollections();
  modal.classList.add("is-open");
  $("#collectionsOverlay").classList.add("is-open");
  document.body.style.overflow = "hidden";
}
function closeCollections() {
  $("#collectionsModal").classList.remove("is-open");
  $("#collectionsOverlay").classList.remove("is-open");
  document.body.style.overflow = "";
}
function renderCollections() {
  const grid = $("#collectionsGrid");
  grid.innerHTML = collections
    .map((c) => {
      const prods = c.productIds
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean);
      return `
      <div class="collection-card" style="--col-bg:${c.color};--col-accent:${c.accent}">
        <div class="collection-header">
          <div>
            <h3>${c.name}</h3>
            <p>${c.desc}</p>
          </div>
          <span class="collection-count">${prods.length} sản phẩm</span>
        </div>
        <div class="collection-products">
          ${prods
            .slice(0, 4)
            .map(
              (p) => `
            <div class="collection-product-thumb">
              <img src="${p.image}" alt="${p.name}" loading="lazy" />
              <span>${p.name}</span>
            </div>
          `,
            )
            .join("")}
          ${prods.length > 4 ? `<div class="collection-product-thumb collection-more">+${prods.length - 4}</div>` : ""}
        </div>
        <button class="btn btn--outline collection-browse" data-collection="${c.id}">Xem bộ sưu tập <svg class="icon"><use href="#i-arrow"/></svg></button>
      </div>
    `;
    })
    .join("");
}

function browseCollection(collectionId) {
  const col = collections.find((c) => c.id === collectionId);
  if (!col) return;
  closeCollections();
  state.filter = "Tất cả";
  state.search = "";
  $("#searchInput").value = "";
  $$(".filter-chip").forEach((x) =>
    x.classList.toggle("is-active", x.dataset.filter === "Tất cả"),
  );
  // Temporarily show only collection products
  const grid = $("#productsGrid");
  const list = col.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
  grid.innerHTML = list
    .map(
      (p, i) => `
    <article class="product-card" style="animation-delay:${i * 60}ms">
      <div class="product-visual ${p.color}">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
        <button class="wish-btn ${state.wishlist.has(p.id) ? "is-active" : ""}" data-wish="${p.id}" aria-label="Thêm ${p.name} vào yêu thích">
          <svg class="icon"><use href="#i-heart"/></svg>
        </button>
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <p class="product-brand">${p.brand}</p>
        <h3 class="product-name" title="${p.name}">${p.name}</h3>
        <div class="product-meta">
          <div>
            <span class="product-price">${formatPrice(p.price)}</span>
            <span class="product-unit"> ${p.unit}</span>
            <p class="product-stock ${p.stock <= 0 ? "stock-out" : ""}">${p.stock <= 0 ? "Hết hàng" : `Còn ${p.stock}`}</p>
          </div>
          <div class="product-qty">
            <button class="add-btn ${p.stock <= 0 ? "disabled" : ""}" data-add="${p.id}" ${p.stock <= 0 ? "disabled" : ""} aria-label="Thêm ${p.name} vào giỏ">
              <svg class="icon"><use href="#i-bag"/></svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  `,
    )
    .join("");
  grid.style.display = "grid";
  $("#emptyState").classList.remove("is-visible");
  // Update heading
  const heading = document.querySelector(
    ".product-section .section-heading h2",
  );
  heading.innerHTML = `${col.name} <button class="btn btn--outline btn--small" id="clearCollection">Xem tất cả</button>`;
  document.getElementById("clearCollection").addEventListener("click", () => {
    heading.textContent = "Những món đang được chọn";
    renderProducts();
  });
  scrollToSection("products");
}

/* ======== Events ======== */
document.addEventListener("click", async (e) => {
  // Wishlist toggle
  const wish = e.target.closest("[data-wish]");
  if (wish) {
    const id = Number(wish.dataset.wish);
    if (!authToken) {
      toast("Vui lòng đăng nhập để lưu sản phẩm yêu thích", "error");
      openAuth("login");
      return;
    }
    try {
      const res = await apiFetch(`/wishlist/${id}`, { method: "POST" });
      if (res.wishlisted) state.wishlist.add(id);
      else state.wishlist.delete(id);
      wish.classList.toggle("is-active", res.wishlisted);
      toast(res.wishlisted ? "Đã thêm vào yêu thích" : "Đã bỏ khỏi yêu thích");
    } catch (err) {
      toast(err.message, "error");
    }
    return;
  }

  // Remove from wishlist modal
  const wishRemove = e.target.closest("[data-wish-remove]");
  if (wishRemove) {
    const id = Number(wishRemove.dataset.wishRemove);
    try {
      const res = await apiFetch(`/wishlist/${id}`, { method: "POST" });
      if (!res.wishlisted) {
        state.wishlist.delete(id);
        renderWishlist();
        renderProducts();
        toast("Đã bỏ khỏi yêu thích");
      }
    } catch (err) {
      toast(err.message, "error");
    }
    return;
  }

  // Cancel order
  const orderCancel = e.target.closest("[data-order-cancel]");
  if (orderCancel) {
    const orderId = Number(orderCancel.dataset.orderCancel);
    const confirmed = await openConfirm("Bạn có chắc muốn hủy đơn hàng này?");
    if (!confirmed) return;
    try {
      await apiFetch(`/orders/${orderId}`, { method: "DELETE" });
      toast("Đã hủy đơn hàng");
      openOrders();
      if ($("#accountModal").classList.contains("is-open")) {
        const orders = await apiFetch("/orders");
        $("#orderCount").textContent = orders.filter(
          (o) => o.status !== "cancelled",
        ).length;
      }
    } catch (err) {
      toast(err.message, "error");
    }
    return;
  }

  // Xóa vĩnh viễn đơn đã hủy
  const orderDelete = e.target.closest("[data-order-delete]");
  if (orderDelete) {
    const orderId = Number(orderDelete.dataset.orderDelete);
    const confirmed = await openConfirm("Bạn có chắc muốn xóa vĩnh viễn đơn hàng này?");
    if (!confirmed) return;
    try {
      await apiFetch(`/orders/${orderId}/remove`, { method: "DELETE" });
      toast("Đã xóa đơn hàng");
      openOrders();
      if ($("#accountModal").classList.contains("is-open")) {
        const orders = await apiFetch("/orders");
        $("#orderCount").textContent = orders.filter(
          (o) => o.status !== "cancelled",
        ).length;
      }
    } catch (err) {
      toast(err.message, "error");
    }
    return;
  }

  // Add to cart
  const add = e.target.closest("[data-add]");
  if (add) {
    const p = products.find((x) => x.id === Number(add.dataset.add));
    if (!p) return;
    if (p.stock <= 0) {
      toast("Sản phẩm đã hết hàng", "error");
      return;
    }
    if (!authToken) {
      toast("Vui lòng đăng nhập để thêm vào giỏ hàng", "error");
      openAuth("login");
      return;
    }
    pendingAddProductId = p.id;
    $("#qtyProductName").textContent = p.name;
    $("#qtyStockValue").textContent = p.stock;
    $("#qtyInput").max = p.stock;
    $("#qtyInput").value = Math.min(1, p.stock);
    $("#qtyError").textContent = "";
    $("#qtyModal").classList.add("is-open");
    $("#qtyOverlay").classList.add("is-open");
    document.body.style.overflow = "hidden";
    return;
  }

  // Product card click -> quick view
  const card = e.target.closest(".product-card");
  if (card && !e.target.closest("button")) {
    const pid = Number(card.querySelector("[data-add]").dataset.add);
    const p = products.find((x) => x.id === pid);
    if (p && p.stock <= 0) {
      toast("Sản phẩm đã hết hàng", "error");
      return;
    }
    openQuick(pid);
    return;
  }

  // Quick view add
  const quickAdd = e.target.closest("[data-add-quick]");
  if (quickAdd) {
    const qty = Math.max(1, Number($("#quickQty").value || 1));
    addToCart(Number(quickAdd.dataset.addQuick), qty);
    closeQuick();
    return;
  }

  // Cart qty
  const plus = e.target.closest("[data-plus]");
  const minus = e.target.closest("[data-minus]");
  if (plus || minus) {
    const id = Number((plus || minus).dataset[plus ? "plus" : "minus"]);
    const item = state.cart.find((x) => x.id === id);
    if (!item) return;
    if (!authToken) {
      toast("Vui lòng đăng nhập để quản lý giỏ hàng", "error");
      openAuth("login");
      return;
    }
    const nextQty = plus ? item.qty + 1 : item.qty - 1;
    try {
      const res = await apiFetch(`/cart/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ quantity: nextQty }),
      });
      state.cart = res.items;
      renderCart();
    } catch (err) {
      toast(err.message, "error");
    }
    return;
  }

  // Remove item from cart
  const cartRemove = e.target.closest("[data-cart-remove]");
  if (cartRemove) {
    const id = Number(cartRemove.dataset.cartRemove);
    if (!authToken) {
      toast("Vui lòng đăng nhập để quản lý giỏ hàng", "error");
      openAuth("login");
      return;
    }
    try {
      const res = await apiFetch(`/cart/${id}`, {
        method: "DELETE",
      });
      state.cart = res.items;
      renderCart();
      toast("Đã xóa sản phẩm khỏi giỏ hàng");
    } catch (err) {
      toast(err.message, "error");
    }
    return;
  }

  // Category card click
  const cat = e.target.closest("[data-category]");
  if (cat) {
    closeCategoryMenu();
    state.filter = cat.dataset.category;
    $$(".filter-chip").forEach((x) =>
      x.classList.toggle("is-active", x.dataset.filter === state.filter),
    );
    renderProducts();
    scrollToSection("products");
    return;
  }

  // Collection browse
  const colBrowse = e.target.closest("[data-collection]");
  if (colBrowse) {
    browseCollection(colBrowse.dataset.collection);
    return;
  }

  // Auth tabs
  const authTab =
    e.target.closest(".auth-tab") || e.target.closest(".auth-tab-link");
  if (authTab) {
    switchAuthTab(authTab.dataset.tab);
    return;
  }

  // Close user menu on outside click
  if (!e.target.closest("#accountBtn") && !e.target.closest("#userMenu")) {
    closeUserMenu();
  }
});

// Filter chips
$$(".filter-chip").forEach((b) =>
  b.addEventListener("click", () => {
    state.filter = b.dataset.filter;
    $$(".filter-chip").forEach((x) => x.classList.toggle("is-active", x === b));
    // Restore heading
    const heading = document.querySelector(
      ".product-section .section-heading h2",
    );
    heading.textContent = "Những món đang được chọn";
    renderProducts();
  }),
);

// Search
$("#searchInput").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderProducts();
});
$("#searchBtn").addEventListener("click", () =>
  scrollToSection("products"),
);
const sortDropdown = $("#sortDropdown");
const sortTrigger = $("#sortTrigger");
const sortMenu = $("#sortMenu");
const sortLabel = $("#sortLabel");
if (sortDropdown && sortTrigger && sortMenu) {
  const closeSortDropdown = () => {
    sortDropdown.classList.remove("is-open");
    sortTrigger.setAttribute("aria-expanded", "false");
  };
  sortTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = sortDropdown.classList.toggle("is-open");
    sortTrigger.setAttribute("aria-expanded", String(isOpen));
  });
  sortMenu.addEventListener("click", (e) => {
    const option = e.target.closest("[data-sort]");
    if (!option) return;
    const value = option.dataset.sort;
    state.sort = value;
    sortLabel.textContent = option.querySelector("span").textContent;
    sortMenu.querySelectorAll("[data-sort]").forEach((btn) => {
      const selected = btn === option;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-selected", String(selected));
    });
    closeSortDropdown();
    renderProducts();
  });
  document.addEventListener("click", (e) => {
    if (!sortDropdown.contains(e.target)) closeSortDropdown();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSortDropdown();
  });
}
$("#clearSearch").addEventListener("click", () => {
  state.search = "";
  state.filter = "Tất cả";
  $("#searchInput").value = "";
  $$(".filter-chip").forEach((x) =>
    x.classList.toggle("is-active", x.dataset.filter === "Tất cả"),
  );
  renderProducts();
});

// Cart
$("#cartBtn").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#drawerOverlay").addEventListener("click", closeCart);
$("#cartItems").addEventListener("change", async (e) => {
  const input = e.target.closest("[data-cart-qty]");
  if (!input) return;
  const id = Number(input.dataset.cartQty);
  const qty = Math.max(1, Number(input.value || 1));
  const item = state.cart.find((x) => x.id === id);
  if (!item) return;
  input.value = qty;
  if (!authToken) {
    toast("Vui lòng đăng nhập để quản lý giỏ hàng", "error");
    openAuth("login");
    renderCart();
    return;
  }
  try {
    const res = await apiFetch(`/cart/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ quantity: qty }),
    });
    state.cart = res.items;
    renderCart();
  } catch (err) {
    toast(err.message, "error");
    renderCart();
  }
});
$("#shopNow").addEventListener("click", () => {
  closeCart();
  scrollToSection("products");
});
$("#walletBtn").addEventListener("click", () => openWallet());
$("#closeWallet").addEventListener("click", closeWallet);
$("#walletOverlay").addEventListener("click", closeWallet);
$(".wallet-tabs").addEventListener("click", (e) => { const tab = e.target.closest("[data-wallet-tab]"); if (tab) openWallet(tab.dataset.walletTab); });
$("#spinBtn").addEventListener("click", async () => {
  const btn = $("#spinBtn");
  const wheel = $("#spinWheel");
  const pointer = $("#spinPointer");
  const frame = $("#spinFrame");
  const progress = $("#spinProgress");
  const result = $("#spinResult");
  if (walletData.coins < 10) { toast("Không đủ xu để quay", "error"); return; }

  const originalBtnHtml = btn.innerHTML;
  btn.disabled = true;
  btn.textContent = "Đang quay vòng xoay...";
  wheel.querySelectorAll(".spin-slice").forEach((el) => el.classList.remove("is-winner"));
  result.textContent = "Đã trừ 10 xu · Chúc bạn may mắn!";
  result.className = "wallet-result";
  frame.classList.remove("spin-frame--adding");
  frame.classList.add("is-active", "spin-frame--deducting");
  progress.style.width = "0%";

  const balanceBefore = walletData.coins;
  const balanceAfterDeduct = balanceBefore - 10;
  walletData.spin_multiplier = 1;
  updateWalletStatus();
  animateWalletBalance(balanceBefore, balanceAfterDeduct, "−10 xu", -10);
  walletData.coins = balanceAfterDeduct;
  $("#walletCoinCount").textContent = walletData.coins.toLocaleString("vi-VN");
  $("#walletBalance").textContent = walletData.coins.toLocaleString("vi-VN");

  const prizeLabels = ["+10 xu", "+25 xu", "x2 xu", "+100 xu", "Không trúng thưởng", "Giảm ship 5k"];

  try {
    const res = await apiFetch("/wallet/spin", { method: "POST" });
    // Fallback keeps the animation alive when an older backend is still running.
    const prizeIndex = Number.isInteger(res.prize_index) ? res.prize_index : Math.floor(Math.random() * 6);
    const segmentCenter = 30 + (prizeIndex * 60);
    const jitter = (Math.random() - 0.5) * 32; // ±16° inside the 72° slice for organic stops
    const currentAngle = ((spinRotation % 360) + 360) % 360;
    const correction = (360 - (segmentCenter + jitter) - currentAngle + 360) % 360;
    spinRotation += 2520 + correction;

    const spinDuration = 4600;
    const start = performance.now();
    let lastSector = -1;
    let tickTimer = null;
    const runProgress = () => {
      const now = performance.now();
      const p = Math.min(1, (now - start) / spinDuration);
      progress.style.width = (p * 100) + "%";

      if (pointer) {
        const matrix = new DOMMatrix(getComputedStyle(wheel).transform);
        const angle = ((Math.atan2(matrix.b, matrix.a) * 180) / Math.PI + 360) % 360;
        const sector = Math.floor(angle / 72);
        if (lastSector !== -1 && sector !== lastSector) {
          pointer.classList.add("is-ticking");
          clearTimeout(tickTimer);
          tickTimer = setTimeout(() => pointer.classList.remove("is-ticking"), 75);
        }
        lastSector = sector;
      }

      if (p < 1) requestAnimationFrame(runProgress);
    };
    requestAnimationFrame(runProgress);

    wheel.style.transform = "rotate(" + spinRotation + "deg)";

    let finished = false;
    const finishSpin = async () => {
      if (finished) return;
      finished = true;
      progress.style.width = "100%";
      if (pointer) pointer.classList.remove("is-ticking");
      frame.classList.remove("is-active", "spin-frame--deducting");

      const winningSlice = wheel.querySelectorAll(".spin-slice")[prizeIndex];
      if (winningSlice) winningSlice.classList.add("is-winner");

      const isDouble = prizeIndex === 2;
      const isJackpot = prizeIndex === 3;
      const isMiss = prizeIndex === 4;
      const isShipVoucher = prizeIndex === 5;
      const stopLabel = isDouble
        ? "Trúng x2 lượt sau · +10 xu hoàn lại"
        : isMiss
          ? "Chúc bạn may mắn lần sau"
          : isShipVoucher
            ? "Trúng voucher giảm ship 5k · Mã: " + (res.voucher_code || "")
            : prizeLabels[prizeIndex] + " đã cộng";
      result.textContent = stopLabel;
      result.className = "wallet-result " + (isMiss ? "is-miss" : isJackpot || isDouble || isShipVoucher ? "is-jackpot" : "is-success");

      try {
        const completed = await apiFetch("/wallet/spin/complete", {
          method: "POST",
          body: JSON.stringify({ spin_id: res.spin_id }),
        });
        walletData.spin_multiplier = completed.next_multiplier || 1;
        updateWalletStatus(walletData.spin_multiplier);
        let rewardCoins = Number(completed.reward_coins) || 0;
        if (prizeIndex === 2) rewardCoins = 10; // hoàn lại chi phí quay khi trúng x2
        const finalCoins = Number.isFinite(completed.coins) ? completed.coins : walletData.coins + rewardCoins;
        if (rewardCoins > 0) {
          frame.classList.add("spin-frame--adding");
          setTimeout(() => frame.classList.remove("spin-frame--adding"), 1800);
          showWalletDelta("+" + rewardCoins + " xu", rewardCoins);
        }
        animateWalletBalance(walletData.coins, finalCoins, stopLabel, rewardCoins);
        walletData.coins = finalCoins;
        updateWalletBalance(finalCoins);
        result.textContent = stopLabel + " · Số dư: " + finalCoins.toLocaleString("vi-VN") + " xu";
      } catch (completeErr) {
        toast(completeErr.message, "error");
        const fallbackCoins = walletData.coins;
        result.textContent = stopLabel + " · Số dư: " + fallbackCoins.toLocaleString("vi-VN") + " xu";
        await loadWallet().catch(() => {});
      } finally {
        btn.disabled = false;
        btn.innerHTML = originalBtnHtml;
      }
    };
    wheel.addEventListener("transitionend", (event) => {
      if (event.propertyName === "transform") finishSpin();
    }, { once: true });
    setTimeout(finishSpin, 5200);
  } catch (err) {
    toast(err.message, "error");
    btn.disabled = false;
    btn.innerHTML = originalBtnHtml;
    if (pointer) pointer.classList.remove("is-ticking");
    frame.classList.remove("is-active", "spin-frame--deducting");
    await loadWallet().catch(() => {});
  }
});
$("#myVouchers").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-copy-voucher]");
  if (!btn || btn.disabled) return;
  const code = btn.dataset.copyVoucher;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(() => toast("Đã sao chép mã " + code)).catch(() => toast("Mã voucher: " + code));
  } else {
    toast("Mã voucher: " + code);
  }
});
$("#voucherGrid").addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-redeem-voucher]"); if (!btn) return;
  btn.disabled = true;
  try { const res = await apiFetch("/wallet/vouchers/" + btn.dataset.redeemVoucher + "/redeem", { method: "POST" }); updateWalletBalance(res.coins); toast("Đã đổi voucher " + res.code); await loadWallet(); } catch (err) { toast(err.message, "error"); btn.disabled = false; }
});
let appliedCheckoutVoucher = null;

function parseVoucherCurrency(text) {
  const digits = String(text || "").replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

function updateCheckoutSummary() {
  const subtotal = state.cart.reduce((n, i) => n + i.price * i.qty, 0);
  const shippingFee = 15000;
  let discount = 0;
  if (appliedCheckoutVoucher) {
    discount = Math.min(subtotal + shippingFee, appliedCheckoutVoucher.discount);
  }
  const finalTotal = Math.max(0, subtotal + shippingFee - discount);
  $("#checkoutSubtotal").textContent = formatPrice(subtotal);
  $("#checkoutShipping").textContent = formatPrice(shippingFee);
  const discountRow = $("#checkoutDiscountRow");
  if (discount > 0) {
    discountRow.hidden = false;
    $("#checkoutDiscount").textContent = "-" + formatPrice(discount);
  } else {
    discountRow.hidden = true;
  }
  $("#checkoutTotal").textContent = formatPrice(finalTotal);
}

function renderCheckoutVoucherSuggestions() {
  const container = $("#checkoutVoucherSuggestions");
  if (!container) return;
  const available = (walletData.vouchers || []).filter((v) => v.status === "available");
  if (!available.length) {
    container.innerHTML = `<p class="checkout-vouchers__empty">Bạn chưa có voucher khả dụng trong ví tích lũy xu.</p>`;
    return;
  }
  container.innerHTML = `
    <span class="checkout-vouchers__title">Voucher khả dụng trong ví của bạn:</span>
    <div class="checkout-vouchers__list">
      ${available
        .map((v) => {
          const isSelected = appliedCheckoutVoucher && appliedCheckoutVoucher.code === v.code;
          return `<button type="button" class="checkout-voucher-chip${isSelected ? " is-selected" : ""}" data-apply-voucher="${v.code}" title="${v.description || v.title}">
            <code>${v.code}</code>
            <span>${v.discount_text}</span>
          </button>`;
        })
        .join("")}
    </div>
  `;
}

function applyCheckoutVoucher(rawCode) {
  const code = String(rawCode || "").trim().toUpperCase();
  const statusEl = $("#voucherStatus");
  if (!code) {
    appliedCheckoutVoucher = null;
    statusEl.textContent = "";
    statusEl.className = "voucher-status";
    updateCheckoutSummary();
    renderCheckoutVoucherSuggestions();
    return;
  }
  const found = (walletData.vouchers || []).find(
    (v) => v.status === "available" && v.code.toUpperCase() === code,
  );
  if (!found) {
    appliedCheckoutVoucher = null;
    statusEl.textContent = "Mã voucher không hợp lệ hoặc không có trong ví khả dụng.";
    statusEl.className = "voucher-status is-error";
    updateCheckoutSummary();
    renderCheckoutVoucherSuggestions();
    return;
  }
  const subtotal = state.cart.reduce((n, i) => n + i.price * i.qty, 0);
  const minOrder = parseVoucherCurrency(found.description);
  if (minOrder > 0 && subtotal < minOrder) {
    appliedCheckoutVoucher = null;
    statusEl.textContent = `Voucher ${found.code} áp dụng cho đơn từ ${formatPrice(minOrder)}.`;
    statusEl.className = "voucher-status is-error";
    updateCheckoutSummary();
    renderCheckoutVoucherSuggestions();
    return;
  }
  const discount = parseVoucherCurrency(found.discount_text);
  appliedCheckoutVoucher = { code: found.code, discount, title: found.title };
  $("#voucherCode").value = found.code;
  statusEl.textContent = `Đã áp dụng ${found.code} (${found.discount_text}).`;
  statusEl.className = "voucher-status is-applied";
  updateCheckoutSummary();
  renderCheckoutVoucherSuggestions();
}

async function openCheckout() {
  appliedCheckoutVoucher = null;
  $("#customerName").value = currentUser?.name || "";
  $("#voucherCode").value = "";
  $("#voucherStatus").textContent = "";
  $("#voucherStatus").className = "voucher-status";
  $("#checkoutError").textContent = "";
  updateCheckoutSummary();
  renderCheckoutVoucherSuggestions();
  $("#checkoutModal").classList.add("is-open");
  $("#checkoutOverlay").classList.add("is-open");
  document.body.style.overflow = "hidden";
  if (authToken) {
    try {
      await loadWallet();
      renderCheckoutVoucherSuggestions();
    } catch {
      // Keep existing cached wallet data if refresh fails
    }
  }
}
function closeCheckout() {
  $("#checkoutModal").classList.remove("is-open");
  $("#checkoutOverlay").classList.remove("is-open");
  document.body.style.overflow = "";
}

async function openOrders() {
  closeUserMenu();
  const listEl = $("#ordersList");
  listEl.innerHTML = "<p>Đang tải đơn hàng...</p>";
  $("#ordersModal").classList.add("is-open");
  $("#ordersOverlay").classList.add("is-open");
  document.body.style.overflow = "hidden";
  try {
    const orders = await apiFetch("/orders");
    if ($("#accountModal").classList.contains("is-open")) {
      $("#orderCount").textContent = orders.filter(
        (o) => o.status !== "cancelled",
      ).length;
    }
    if (!orders.length) {
      listEl.innerHTML = "<p>Bạn chưa có đơn hàng nào.</p>";
      return;
    }
    listEl.innerHTML = orders
      .map(
        (o) => `
      <div class="order-card">
        <div class="order-card__head">
          <strong>Đơn hàng #${o.id}</strong>
          <span class="order-status order-status--${o.status}">${o.status}</span>
          ${
            o.status === "pending"
              ? o.payment_method === "online"
                ? `<a class="order-pay-again" href="/payment/qr?orderId=${o.id}" target="_blank" rel="noopener">Thanh toán</a> <button class="order-cancel" data-order-cancel="${o.id}">Hủy đơn</button>`
                : `<button class="order-cancel" data-order-cancel="${o.id}">Hủy đơn</button>`
              : o.status === "cancelled"
                ? `<button class="order-delete" data-order-delete="${o.id}">Xóa</button>`
                : ""
            }
        </div>
        <p class="order-card__addr">Giao tới: ${o.shipping_address} · ${new Date(o.created_at).toLocaleString("vi-VN")}</p>
        <p class="order-card__payment">
          <span>Thanh toán: ${o.payment_method === "online" ? "Thanh toán online" : "Tiền mặt khi nhận hàng (COD)"}</span>
          <span class="order-payment-status order-payment-status--${o.status === "paid" ? "paid" : "unpaid"}">${o.status === "paid" ? "Đã thanh toán" : o.payment_method === "online" ? "Chưa thanh toán" : "Thanh toán khi nhận hàng"}</span>
        </p>
        ${o.status !== "cancelled" ? `
        <div class="order-tracking">
          <p class="order-tracking__title">Theo dõi đơn hàng</p>
          <div class="order-tracking__steps">
            <div class="order-tracking__step ${o.status === "paid" || o.status === "shipping" || o.status === "completed" ? "active" : ""}" data-step="1">
              <span class="order-tracking__step-dot"></span>
              <span class="order-tracking__step-label">Xác nhận đơn</span>
            </div>
            <div class="order-tracking__step ${o.status === "shipping" || o.status === "completed" ? "active" : ""}" data-step="2">
              <span class="order-tracking__step-dot"></span>
              <span class="order-tracking__step-label">Đã lấy đơn</span>
            </div>
            <div class="order-tracking__step ${o.status === "shipping" ? "active" : o.status === "completed" ? "done" : ""}" data-step="3">
              <span class="order-tracking__step-dot"></span>
              <span class="order-tracking__step-label">Đang giao hàng</span>
            </div>
            <div class="order-tracking__step ${o.status === "completed" ? "active done" : ""}" data-step="4">
              <span class="order-tracking__step-dot"></span>
              <span class="order-tracking__step-label">Đã giao hàng</span>
            </div>
          </div>
          <a class="order-tracking__link" href="/tracking?orderId=${o.id}" target="_blank" rel="noopener">Xem chi tiết theo dõi <svg class="icon"><use href="#i-arrow" /></svg></a>
        </div>
        ` : ""}
        <div class="order-card__items">
          ${o.items
            .map(
              (i) => `
            <div class="order-card__item">
              <span>${i.name} × ${i.quantity}</span>
              <strong>${formatPrice(i.unit_price * i.quantity)}</strong>
            </div>`,
            )
            .join("")}
          <div class="order-card__item" style="margin-top:6px;padding-top:6px;border-top:1px solid rgba(20,20,20,0.08)">
            <strong>Tổng cộng</strong>
            <strong>${formatPrice(o.total_amount)}</strong>
          </div>
        </div>
      </div>`,
      )
      .join("");
  } catch (err) {
    listEl.innerHTML = `<p class="form-error">${err.message}</p>`;
  }
}
function closeOrders() {
  $("#ordersModal").classList.remove("is-open");
  $("#ordersOverlay").classList.remove("is-open");
  document.body.style.overflow = "";
}

/* ======== Wishlist ======== */
function openWishlist() {
  closeUserMenu();
  renderWishlist();
  $("#wishlistModal").classList.add("is-open");
  $("#wishlistOverlay").classList.add("is-open");
  document.body.style.overflow = "hidden";
}
function closeWishlist() {
  $("#wishlistModal").classList.remove("is-open");
  $("#wishlistOverlay").classList.remove("is-open");
  document.body.style.overflow = "";
}
function renderWishlist() {
  const listEl = $("#wishlistList");
  const wished = products.filter((p) => state.wishlist.has(p.id));
  if (!wished.length) {
    listEl.innerHTML = `
      <div class="empty-state" style="display:block;text-align:center;padding:40px 20px">
        <svg class="icon icon--large"><use href="#i-heart"/></svg>
        <h3>Chưa có sản phẩm yêu thích</h3>
        <p>Nhấn vào tim trên sản phẩm để lưu lại nhé.</p>
      </div>
    `;
    return;
  }
  listEl.innerHTML = wished
    .map(
      (p) => `
    <div class="wishlist-item">
      <img class="wishlist-item-img" src="${p.image}" alt="${p.name}" loading="lazy" />
      <div class="wishlist-item-info">
        <h3>${p.name}</h3>
        <p>${p.brand} · ${formatPrice(p.price)}</p>
      </div>
      <button class="wishlist-remove" data-wish-remove="${p.id}" aria-label="Xóa ${p.name} khỏi yêu thích">
        <svg class="icon"><use href="#i-close"/></svg>
      </button>
    </div>
  `,
    )
    .join("");
}

/* ======== Account ======== */
async function openAccount() {
  closeUserMenu();
  if (!currentUser) return;
  $("#accountName").textContent = currentUser.name;
  $("#accountEmail").textContent = currentUser.email;
  $("#accountAvatar").textContent = currentUser.name.charAt(0).toUpperCase();
  $("#wishlistCount").textContent = state.wishlist.size;
  try {
    const me = await apiFetch("/auth/me");
    $("#accountMemberSince").textContent = new Date(
      me.created_at,
    ).toLocaleDateString("vi-VN");
    const orders = await apiFetch("/orders");
    $("#orderCount").textContent = orders.filter(
      (o) => o.status !== "cancelled",
    ).length;
  } catch {
    $("#accountMemberSince").textContent = "--";
    $("#orderCount").textContent = "0";
  }
  $("#accountModal").classList.add("is-open");
  $("#accountOverlay").classList.add("is-open");
  document.body.style.overflow = "hidden";
}
function closeAccount() {
  $("#accountModal").classList.remove("is-open");
  $("#accountOverlay").classList.remove("is-open");
  document.body.style.overflow = "";
}

$("#checkoutBtn").addEventListener("click", () => {
  if (!state.cart.length) return;
  if (!authToken) {
    closeCart();
    openAuth("login");
    toast("Vui lòng đăng nhập để đặt hàng", "error");
    return;
  }
  closeCart();
  openCheckout();
});
$("#customerPhone").addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "");
});
$("#applyVoucherBtn").addEventListener("click", () => {
  applyCheckoutVoucher($("#voucherCode").value);
});
$("#checkoutVoucherSuggestions").addEventListener("click", (e) => {
  const chip = e.target.closest("[data-apply-voucher]");
  if (!chip) return;
  const code = chip.dataset.applyVoucher;
  if (appliedCheckoutVoucher && appliedCheckoutVoucher.code === code) {
    $("#voucherCode").value = "";
    applyCheckoutVoucher("");
  } else {
    applyCheckoutVoucher(code);
  }
});
$("#closeCheckout").addEventListener("click", closeCheckout);
$("#checkoutOverlay").addEventListener("click", closeCheckout);
$("#checkoutForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const recipient_name = $("#customerName").value.trim();
  const phone = $("#customerPhone").value.replace(/\D/g, "");
  $("#customerPhone").value = phone;
  const shipping_address = $("#shippingAddress").value.trim();
  const note = $("#orderNote").value.trim();
  const payment_method = $("#checkoutForm").querySelector(
    'input[name="paymentMethod"]:checked',
  ).value;
  const errEl = $("#checkoutError");
  errEl.textContent = "";
  if (!recipient_name) {
    errEl.textContent = "Vui lòng nhập tên người nhận";
    return;
  }
  if (!/^\d{9,11}$/.test(phone)) {
    errEl.textContent = "Số điện thoại phải gồm 9–11 chữ số";
    $("#customerPhone").focus();
    return;
  }
  const typedVoucher = $("#voucherCode").value.trim().toUpperCase();
  if (typedVoucher && (!appliedCheckoutVoucher || appliedCheckoutVoucher.code !== typedVoucher)) {
    applyCheckoutVoucher(typedVoucher);
    if (!appliedCheckoutVoucher) {
      errEl.textContent = $("#voucherStatus").textContent || "Mã voucher chưa hợp lệ";
      return;
    }
  }
  try {
    const res = await apiFetch("/orders/checkout", {
      method: "POST",
      body: JSON.stringify({
        recipient_name,
        phone,
        shipping_address,
        note,
        payment_method,
        voucher_code: appliedCheckoutVoucher ? appliedCheckoutVoucher.code : "",
      }),
    });
    state.cart = [];
    appliedCheckoutVoucher = null;
    renderCart();
    closeCheckout();
    $("#checkoutForm").reset();
    if (authToken) loadWallet().catch(() => {});
    if (res.payment_url) {
      window.open(res.payment_url, "_blank");
      toast(
        `Đã tạo đơn hàng #${res.order_id}. Vui lòng hoàn tất thanh toán trên cửa sổ mới. Xu sẽ được cộng khi thanh toán thành công.`,
      );
    } else if (payment_method === "cod") {
      toast(`Đặt hàng thành công! Mã đơn #${res.order_id}. Xu sẽ được cộng khi giao thành công 🎉`);
    } else {
      toast(`Đặt hàng thành công! Mã đơn #${res.order_id} · +${res.coins_earned || 0} xu 🎉`);
    }
  } catch (err) {
    errEl.textContent = err.message;
  }
});

$("#myOrdersLink").addEventListener("click", (e) => {
  e.preventDefault();
  openOrders();
});
$("#myWishlistLink").addEventListener("click", (e) => {
  e.preventDefault();
  openWishlist();
});
$("#myAccountLink").addEventListener("click", (e) => {
  e.preventDefault();
  openAccount();
});
$("#closeOrders").addEventListener("click", closeOrders);
$("#ordersOverlay").addEventListener("click", closeOrders);

$("#closeWishlist").addEventListener("click", closeWishlist);
$("#wishlistOverlay").addEventListener("click", closeWishlist);

$("#closeAccount").addEventListener("click", closeAccount);
$("#accountOverlay").addEventListener("click", closeAccount);

// Quantity modal
function closeQty() {
  $("#qtyModal").classList.remove("is-open");
  $("#qtyOverlay").classList.remove("is-open");
  document.body.style.overflow = "";
  pendingAddProductId = null;
}
$("#closeQty").addEventListener("click", closeQty);
$("#qtyOverlay").addEventListener("click", closeQty);
$("#cancelQty").addEventListener("click", closeQty);
$("#confirmQty").addEventListener("click", async () => {
  const qty = Math.max(1, Number($("#qtyInput").value || 1));
  const productId = pendingAddProductId;
  const p = products.find((x) => x.id === productId);
  if (!p || qty > p.stock) {
    $("#qtyError").textContent = "Số lượng vượt quá tồn kho";
    return;
  }
  closeQty();
  addToCart(productId, qty);
});

$("#viewWishlistBtn").addEventListener("click", () => {
  closeAccount();
  openWishlist();
});
$("#viewOrdersBtn").addEventListener("click", () => {
  closeAccount();
  openOrders();
});

$("#newsletterBtn").addEventListener("click", async () => {
  const input = $("#newsletterEmail");
  const email = input.value.trim();
  if (!email) return toast("Vui lòng nhập email", "error");
  try {
    const res = await apiFetch("/newsletter", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
    input.value = "";
    toast(res.message);
  } catch (err) {
    toast(err.message, "error");
  }
});

// Quick view
$("#closeQuick").addEventListener("click", closeQuick);
$("#quickOverlay").addEventListener("click", closeQuick);

// Account
$("#accountBtn").addEventListener("click", () => {
  if (currentUser) {
    openUserMenu();
  } else {
    openAuth("login");
  }
});
$("#closeAuth").addEventListener("click", closeAuth);
$("#authOverlay").addEventListener("click", closeAuth);

// Auth forms
$("#loginForm").addEventListener("submit", handleLogin);
$("#registerForm").addEventListener("submit", handleRegister);

// User menu
document.addEventListener("click", (e) => {
  if (e.target.closest("#logoutBtn")) {
    logout();
  }
});

// Collections
$("#playBtn").addEventListener("click", openCollections);
$("#closeCollections").addEventListener("click", closeCollections);
$("#collectionsOverlay").addEventListener("click", closeCollections);

// Password toggle
$$(".toggle-pass").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = btn.previousElementSibling;
    const isPass = input.type === "password";
    input.type = isPass ? "text" : "password";
    btn.textContent = isPass ? "Ẩn" : "Hiện";
  });
});

// Keyboard escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCart();
    closeQuick();
    closeAuth();
    closeCollections();
    closeCheckout();
    closeOrders();
    closeWishlist();
    closeAccount();
    closeWallet();
    closeUserMenu();
  }
});

/* ======== Scroll animations ======== */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
);

// IntersectionObserver can miss a section after a restored hash/scroll position
// while the page is still laying out. Reveal any section currently in view as a
// small, dependency-free fallback so content never stays invisible.
function revealVisibleSections() {
  $$(".fade-up:not(.is-visible)").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add("is-visible");
    }
  });
}

window.addEventListener("scroll", revealVisibleSections, { passive: true });

document.addEventListener("DOMContentLoaded", () => {
  // Observe sections
  $$(
    ".category-strip, .product-section, .feature-banner, .trust-section, .footer",
  ).forEach((el) => {
    el.classList.add("fade-up");
    observer.observe(el);
  });
  requestAnimationFrame(revealVisibleSections);
  window.setTimeout(revealVisibleSections, 120);
});

/* ======== Init ======== */
async function initApp() {
  try {
    const [prodData, colData] = await Promise.all([
      apiFetch("/products"),
      apiFetch("/collections"),
    ]);
    products = prodData;
    collections = colData;
  } catch {
    products = fallbackProducts;
    collections = fallbackCollections;
  }
  updateAuthUI();
  renderProducts();
  renderCart();
  if (authToken) {
    await syncUserSession();
  }
  if (window.location.hash) {
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        scrollToSection(window.location.hash.slice(1), { behavior: "auto", updateHash: false }),
      ),
    );
  }
}

initApp();
