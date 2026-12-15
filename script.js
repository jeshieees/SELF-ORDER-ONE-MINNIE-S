const MAX_TABLES = 30; // Ubah menjadi 25 jika ingin 25 meja

const MENU_ITEMS = [
  // ================= COFFEE (20 MENU) =================
  { id: "cof-01", name: "Espresso", category: "Coffee", price: 16000, desc: "Ekstraksi kopi murni dengan cita rasa pekat dan aromatik." },
  { id: "cof-02", name: "Americano", category: "Coffee", price: 18000, desc: "Espresso shot dipadukan dengan air panas atau dingin yang bersih." },
  { id: "cof-03", name: "Long Black", category: "Coffee", price: 19000, desc: "Air panas dituangkan di bawah espresso untuk menjaga lapisan crema." },
  { id: "cof-04", name: "Cappuccino", category: "Coffee", price: 23000, desc: "Keseimbangan espresso, susu steamed, dan busa susu lembut." },
  { id: "cof-05", name: "Cafe Latte", category: "Coffee", price: 23000, desc: "Perpaduan espresso lembut dan susu segar creamy." },
  { id: "cof-06", name: "Flat White", category: "Coffee", price: 24000, desc: "Double ristretto dengan microfoam susu yang halus dan velvety." },
  { id: "cof-07", name: "Mocha Latte", category: "Coffee", price: 25000, desc: "Kombinasi espresso, cokelat rich, dan susu segar." },
  { id: "cof-08", name: "Caramel Macchiato", category: "Coffee", price: 26000, desc: "Espresso, susu segar, vanila, dan sirup karamel khas." },
  { id: "cof-09", name: "Vanilla Latte", category: "Coffee", price: 24000, desc: "Latte lembut dengan sentuhan aroma vanila yang manis." },
  { id: "cof-10", name: "Hazelnut Latte", category: "Coffee", price: 25000, desc: "Latte creamy dengan aroma kacang hazelnut panggang." },
  { id: "cof-11", name: "Spanish Latte", category: "Coffee", price: 25000, desc: "Kopi susu bergaya Spanyol dengan rasa manis gurih yang pas." },
  { id: "cof-12", name: "Palm Sugar Latte", category: "Coffee", price: 22000, desc: "Kopi susu dengan gula aren asli yang harum dan legit." },
  { id: "cof-13", name: "Butterscotch Latte", category: "Coffee", price: 25000, desc: "Perpaduan kopi susu dengan rasa butterscotch karamel gurih." },
  { id: "cof-14", name: "Affogato Coffee", category: "Coffee", price: 26000, desc: "Espresso panas dituangkan di atas es krim vanila dingin." },
  { id: "cof-15", name: "Cafe Bombon", category: "Coffee", price: 22000, desc: "Espresso pekat berlapis susu kental manis yang legit." },
  { id: "cof-16", name: "Salted Caramel Coffee", category: "Coffee", price: 26000, desc: "Kopi susu dengan sentuhan karamel asin yang nikmat." },
  { id: "cof-17", name: "Dolce Latte", category: "Coffee", price: 24000, desc: "Latte manis lembut yang ringan dan mudah dinikmati." },
  { id: "cof-18", name: "Coconut Coffee", category: "Coffee", price: 24000, desc: "Segarnya kopi dipadukan dengan gurihnya kelapa." },
  { id: "cof-19", name: "Cold Brew", category: "Coffee", price: 22000, desc: "Kopi seduhan dingin perlahan dengan rasa halus dan rendah asam." },
  { id: "cof-20", name: "Double Espresso", category: "Coffee", price: 20000, desc: "Dua shot espresso pekat untuk dorongan energi ekstra." },

  // ================= ICE CREAM (12 MENU) =================
  { id: "ice-01", name: "Vanilla Ice Cream", category: "Ice Cream", price: 15000, desc: "Es krim vanila lembut dengan aroma klasik yang menenangkan." },
  { id: "ice-02", name: "Chocolate Ice Cream", category: "Ice Cream", price: 16000, desc: "Es krim cokelat pekat dan creamy untuk pencinta cokelat." },
  { id: "ice-03", name: "Strawberry Ice Cream", category: "Ice Cream", price: 16000, desc: "Es krim stroberi manis segar dengan rasa buah yang cerah." },
  { id: "ice-04", name: "Matcha Ice Cream", category: "Ice Cream", price: 18000, desc: "Es krim teh hijau matcha dengan rasa earthy dan lembut." },
  { id: "ice-05", name: "Cookies & Cream", category: "Ice Cream", price: 18000, desc: "Es krim vanila creamy dengan taburan remahan biskuit cokelat." },
  { id: "ice-06", name: "Mango Ice Cream", category: "Ice Cream", price: 17000, desc: "Es krim mangga tropis yang manis dan menyegarkan." },
  { id: "ice-07", name: "Blueberry Ice Cream", category: "Ice Cream", price: 17000, desc: "Es krim blueberry dengan rasa beri manis sedikit asam." },
  { id: "ice-08", name: "Mint Chocolate Ice Cream", category: "Ice Cream", price: 18000, desc: "Sensasi mint yang dingin berpadu dengan potongan cokelat." },
  { id: "ice-09", name: "Salted Caramel Ice Cream", category: "Ice Cream", price: 18000, desc: "Es krim karamel lembut dengan sentuhan asin gurih." },
  { id: "ice-10", name: "Taro Ice Cream", category: "Ice Cream", price: 17000, desc: "Es krim talas ungu yang lembut dan manis gurih." },
  { id: "ice-11", name: "Red Velvet Ice Cream", category: "Ice Cream", price: 18000, desc: "Es krim red velvet creamy dengan aroma khas yang memikat." },
  { id: "ice-12", name: "Coffee Ice Cream", category: "Ice Cream", price: 17000, desc: "Es krim kopi beraroma panggang dengan tekstur lembut." },

  // ================= TEA (12 MENU) =================
  { id: "tea-01", name: "Original Tea", category: "Tea", price: 14000, desc: "Teh pilihan yang diseduh pas dengan aroma daun teh alami." },
  { id: "tea-02", name: "Sweet Tea", category: "Tea", price: 15000, desc: "Teh manis klasik yang segar menemani santai." },
  { id: "tea-03", name: "Lemon Tea", category: "Tea", price: 17000, desc: "Teh segar dengan perasan lemon yang asam manis menyegarkan." },
  { id: "tea-04", name: "Lychee Tea", category: "Tea", price: 19000, desc: "Teh harum dengan rasa buah leci yang manis dan segar." },
  { id: "tea-05", name: "Peach Tea", category: "Tea", price: 19000, desc: "Teh buah persik yang lembut, manis, dan menyegarkan." },
  { id: "tea-06", name: "Apple Tea", category: "Tea", price: 18000, desc: "Teh dengan kesegaran rasa apel yang ringan." },
  { id: "tea-07", name: "Strawberry Tea", category: "Tea", price: 18000, desc: "Teh buah stroberi dengan rasa segar dan manis seimbang." },
  { id: "tea-08", name: "Mango Tea", category: "Tea", price: 18000, desc: "Teh dengan sentuhan mangga yang manis tropis." },
  { id: "tea-09", name: "Passion Fruit Tea", category: "Tea", price: 19000, desc: "Teh markisa yang segar dengan aroma buah eksotis." },
  { id: "tea-10", name: "Thai Tea", category: "Tea", price: 20000, desc: "Teh khas Thailand yang creamy, manis, dan beraroma rempah ringan." },
  { id: "tea-11", name: "Milk Tea", category: "Tea", price: 19000, desc: "Teh seduhan berpadu susu lembut yang menenangkan." },
  { id: "tea-12", name: "Jasmine Tea", category: "Tea", price: 15000, desc: "Teh melati dengan aroma bunga yang harum dan menenangkan." },

  // ================= SPECIAL DRINK (12 MENU) =================
  { id: "spc-01", name: "Blue Ocean", category: "Special Drink", price: 22000, desc: "Minuman biru segar dengan sensasi sitrus yang menyegarkan." },
  { id: "spc-02", name: "Sunset Paradise", category: "Special Drink", price: 23000, desc: "Perpaduan warna dan rasa buah tropis yang menyegarkan." },
  { id: "spc-03", name: "Strawberry Mojito", category: "Special Drink", price: 23000, desc: "Kesegaran stroberi, mint, dan soda yang bergelembung." },
  { id: "spc-04", name: "Mango Yakult", category: "Special Drink", price: 22000, desc: "Kombinasi mangga manis segar dan minuman fermentasi yakult." },
  { id: "spc-05", name: "Lychee Yakult", category: "Special Drink", price: 22000, desc: "Segarnya leci dipadukan dengan asam manis yakult." },
  { id: "spc-06", name: "Rainbow Splash", category: "Special Drink", price: 24000, desc: "Minuman warna-warni yang ceria dengan rasa buah segar." },
  { id: "spc-07", name: "Ocean Breeze", category: "Special Drink", price: 22000, desc: "Minuman dingin menyegarkan dengan rasa ringan dan bersih." },
  { id: "spc-08", name: "Tropical Sunrise", category: "Special Drink", price: 23000, desc: "Segarnya paduan buah tropis dengan tampilan cerah." },
  { id: "spc-09", name: "Pink Lemonade", category: "Special Drink", price: 21000, desc: "Lemonade segar bernuansa pink yang asam manis menyegarkan." },
  { id: "spc-10", name: "Butterfly Pea Lemonade", category: "Special Drink", price: 23000, desc: "Infusi bunga telang dengan perasan lemon yang segar." },
  { id: "spc-11", name: "Sparkling Peach", category: "Special Drink", price: 22000, desc: "Rasa buah persik yang manis dipadukan sensasi sparkling." },
  { id: "spc-12", name: "Passion Fruit Mojito", category: "Special Drink", price: 23000, desc: "Markisa segar dengan daun mint dan sensasi menyegarkan." },

  // ================= DESSERT (15 MENU — DISESUAIKAN DENGAN FOTO DST-06 S.D. DST-15) =================
  { id: "dst-01", name: "Classic Tiramisu", category: "Dessert", price: 28000, desc: "Lapisan ladyfinger beraroma kopi dan krim mascarpone lembut." },
  { id: "dst-02", name: "Red Velvet Cake", category: "Dessert", price: 27000, desc: "Kue red velvet lembut dengan lapisan krim yang rich." },
  { id: "dst-03", name: "Chocolate Lava Cake", category: "Dessert", price: 29000, desc: "Kue cokelat hangat dengan lelehan cokelat di bagian tengah." },
  { id: "dst-04", name: "New York Cheesecake", category: "Dessert", price: 30000, desc: "Cheesecake padat dan creamy dengan cita rasa keju klasik." },
  { id: "dst-05", name: "Strawberry Cheesecake", category: "Dessert", price: 31000, desc: "Cheesecake lembut dengan topping stroberi yang manis segar." },
  { id: "dst-06", name: "Brownies Fudge", category: "Dessert", price: 22000, desc: "Brownies cokelat padat dan fudgy dengan rasa cokelat pekat." },
  { id: "dst-07", name: "Matcha Cake", category: "Dessert", price: 27000, desc: "Kue lembut dengan aroma dan rasa matcha yang khas." },
  { id: "dst-08", name: "Chocolate Mousse", category: "Dessert", price: 25000, desc: "Mousse cokelat ringan dan lembut yang lumer di mulut." },
  { id: "dst-09", name: "Panna Cotta", category: "Dessert", price: 23000, desc: "Dessert krim lembut khas Italia dengan tekstur halus." },
  { id: "dst-10", name: "Caramel Pudding", category: "Dessert", price: 19000, desc: "Puding lembut dengan saus karamel manis legit." },
  { id: "dst-11", name: "Creme Brulee", category: "Dessert", price: 27000, desc: "Krim vanila lembut dengan lapisan gula karamel renyah di atas." },
  { id: "dst-12", name: "Cinnamon Roll", category: "Dessert", price: 22000, desc: "Roti gulung lembut beraroma kayu manis dengan glaze manis." },
  { id: "dst-13", name: "Mille Crepes", category: "Dessert", price: 30000, desc: "Tumpukan lapisan crepes tipis dan krim lembut yang berlapis." },
  { id: "dst-14", name: "Apple Pie", category: "Dessert", price: 24000, desc: "Pai dengan isian apel manis hangat dan kulit renyah." },
  { id: "dst-15", name: "Blueberry Cheesecake", category: "Dessert", price: 31000, desc: "Cheesecake creamy dipadukan dengan selai blueberry." },

  // ================= SNACKS (10 MENU) =================
  { id: "snk-01", name: "French Fries", category: "Snacks", price: 18000, desc: "Kentang goreng renyah di luar dan lembut di dalam." },
  { id: "snk-02", name: "Chicken Wings", category: "Snacks", price: 26000, desc: "Sayap ayam gurih renyah yang cocok untuk camilan." },
  { id: "snk-03", name: "Onion Rings", category: "Snacks", price: 19000, desc: "Irisan bawang bombay berbalut tepung renyah keemasan." },
  { id: "snk-04", name: "Mozzarella Sticks", category: "Snacks", price: 24000, desc: "Keju mozzarella berbalut tepung roti renyah dengan lelehan keju." },
  { id: "snk-05", name: "Chicken Nuggets", category: "Snacks", price: 20000, desc: "Nugget ayam gurih renyah yang praktis dan nikmat." },
  { id: "snk-06", name: "Crispy Chicken Pop", category: "Snacks", price: 21000, desc: "Potongan ayam renyah berukuran bite-size yang gurih." },
  { id: "snk-07", name: "Sausage Roll", category: "Snacks", price: 22000, desc: "Sosis gurih dibalut pastry renyah panggang." },
  { id: "snk-08", name: "Potato Wedges", category: "Snacks", price: 20000, desc: "Potongan kentang berbumbu gurih dengan kulit renyah." },
  { id: "snk-09", name: "Garlic Bread", category: "Snacks", price: 17000, desc: "Roti panggang renyah dengan olesan mentega bawang putih harum." },
  { id: "snk-10", name: "Nachos Cheese", category: "Snacks", price: 23000, desc: "Keripik tortilla renyah dengan saus keju gurih." },

  // ================= MILK BASED (10 MENU) =================
  { id: "mlk-01", name: "Chocolate Milk", category: "Milk Based", price: 21000, desc: "Susu segar creamy berpadu rasa cokelat yang manis lembut." },
  { id: "mlk-02", name: "Strawberry Milk", category: "Milk Based", price: 21000, desc: "Susu segar dengan rasa stroberi manis yang menyegarkan." },
  { id: "mlk-03", name: "Matcha Milk", category: "Milk Based", price: 23000, desc: "Perpaduan susu segar dan matcha yang lembut dan creamy." },
  { id: "mlk-04", name: "Taro Milk", category: "Milk Based", price: 22000, desc: "Susu creamy dengan rasa talas ungu yang khas." },
  { id: "mlk-05", name: "Red Velvet Milk", category: "Milk Based", price: 23000, desc: "Susu lembut dengan cita rasa red velvet yang manis." },
  { id: "mlk-06", name: "Banana Milk", category: "Milk Based", price: 21000, desc: "Susu segar dengan aroma dan rasa pisang yang manis lembut." },
  { id: "mlk-07", name: "Cookies & Cream Milk", category: "Milk Based", price: 24000, desc: "Susu creamy dengan sensasi biskuit cokelat yang nikmat." },
  { id: "mlk-08", name: "Vanilla Milk", category: "Milk Based", price: 20000, desc: "Susu segar lembut dengan aroma vanila yang menenangkan." },
  { id: "mlk-09", name: "Caramel Milk", category: "Milk Based", price: 22000, desc: "Susu creamy dengan sentuhan karamel manis yang legit." },
  { id: "mlk-10", name: "Brown Sugar Milk", category: "Milk Based", price: 22000, desc: "Susu segar berpadu gula merah yang manis dan harum." },

  // ================= RICE (9 MENU) =================
  { id: "ric-01", name: "Nasi Goreng Special", category: "Rice", price: 25000, desc: "Nasi goreng gurih aromatik dengan suwiran ayam, telur, dan pelengkap spesial." },
  { id: "ric-02", name: "Nasi Goreng Seafood", category: "Rice", price: 28000, desc: "Nasi goreng kaya rasa dengan udang dan potongan seafood segar." },
  { id: "ric-03", name: "Chicken Katsu Rice Bowl", category: "Rice", price: 26000, desc: "Nasi hangat dengan ayam katsu krispi keemasan dan saus gurih." },
  { id: "ric-04", name: "Chicken Teriyaki Rice Bowl", category: "Rice", price: 26000, desc: "Potongan ayam teriyaki manis gurih disajikan di atas nasi pulen hangat." },
  { id: "ric-05", name: "Chicken Sambal Matah Rice Bowl", category: "Rice", price: 27000, desc: "Ayam gurih dipadukan dengan sambal matah segar dan harum serai." },
  { id: "ric-06", name: "Beef Black Pepper Rice Bowl", category: "Rice", price: 30000, desc: "Irisan daging sapi empuk dengan saus lada hitam pedas gurih di atas nasi." },
  { id: "ric-07", name: "Chicken Salted Egg Rice Bowl", category: "Rice", price: 28000, desc: "Ayam krispi berselimut saus telur asin creamy gurih dengan nasi hangat." },
  { id: "ric-08", name: "Ayam Geprek Rice Bowl", category: "Rice", price: 25000, desc: "Ayam goreng renyah digeprek sambal pedas mantap bersama nasi hangat." },
  { id: "ric-09", name: "Chicken Butter Rice Bowl", category: "Rice", price: 27000, desc: "Ayam gurih dengan saus mentega creamy aromatik disajikan di atas nasi." }
];

const CAFE_LOGO_SRC = "images/logo-oneminnies.png";
const QRIS_IMAGE_SRC = "images/qris-asli.png";

const CAFE_WIFI = {
  ssid: "One Minnie's",
  password: "ngopiminnies"
};

const EWALLET_ACCOUNT = {
  number: "+62 813-6743-5093",
  holder: "JESICA MOZA AANG"
};

// Durasi tiap tahap otomatis (dalam milidetik):
// 0 - 10000 ms (0-10 detik): Menunggu
// 10000 - 25000 ms (10-25 detik): Diproses
// >= 25000 ms (>= 25 detik): Diterima
const STAGE_TO_DIPROSES_MS = 10000;
const STAGE_TO_DITERIMA_MS = 25000;

const TAX_RATE = 0.11;
const STORAGE_ORDERS_KEY = "oneminnies_orders_v9";
const STORAGE_NOTIFIED_KEY = "oneminnies_notified_ids_v9";

const state = {
  currentStep: 1,
  tableNumber: "01",
  serviceType: "Dine In",
  customerName: "",
  selectedCategory: "All",
  searchQuery: "",
  cart: [],
  selectedPayMethod: "QRIS",
  selectedEwallet: "DANA",
  activeReceiptOrder: null,
  orders: JSON.parse(localStorage.getItem(STORAGE_ORDERS_KEY) || "[]"),
  notifiedOrderIds: JSON.parse(localStorage.getItem(STORAGE_NOTIFIED_KEY) || "[]")
};

function formatTableCode(raw) {
  const num = parseInt(raw, 10);
  if (isNaN(num) || num < 1 || num > MAX_TABLES) return "01";
  return String(num).padStart(2, "0");
}

function formatRupiah(amount) {
  return "Rp " + Math.round(amount).toLocaleString("id-ID");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add("hidden"), 2600);
}

// =========================================================
// LOGIKA STATUS OTOMATIS (1. MENUNGGU -> 2. DIPROSES -> 3. DITERIMA)
// =========================================================
function computeOrderStatus(order, nowMs = Date.now()) {
  const baseMs = typeof order.createdAtMs === "number" ? order.createdAtMs : nowMs;
  const elapsed = Math.max(0, nowMs - baseMs);

  if (elapsed >= STAGE_TO_DITERIMA_MS) {
    return { stage: 3, label: "Diterima" };
  }
  if (elapsed >= STAGE_TO_DIPROSES_MS) {
    return { stage: 2, label: "Diproses" };
  }
  return { stage: 1, label: "Menunggu" };
}

function syncAutomaticOrderStages() {
  const nowMs = Date.now();
  let anyChanged = false;

  state.orders = state.orders.map((order) => {
    const normalizedCreatedMs = typeof order.createdAtMs === "number" ? order.createdAtMs : nowMs;
    const computed = computeOrderStatus({ ...order, createdAtMs: normalizedCreatedMs }, nowMs);

    if (order.createdAtMs !== normalizedCreatedMs || order.status !== computed.label) {
      anyChanged = true;
    }

    return {
      ...order,
      createdAtMs: normalizedCreatedMs,
      status: computed.label
    };
  });

  if (anyChanged) {
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(state.orders));
  }
}

function setupBrandLogos() {
  const configs = [
    { imgId: "headerLogoImg", fallbackId: "headerLogoFallback" },
    { imgId: "digLogoImg", fallbackId: "digLogoFallback" },
    { imgId: "rcpLogoImg", fallbackId: "rcpLogoFallback" }
  ];

  configs.forEach(({ imgId, fallbackId }) => {
    const img = document.getElementById(imgId);
    const fb = document.getElementById(fallbackId);
    if (!img || !fb) return;

    img.onload = () => {
      img.classList.remove("hidden");
      fb.classList.add("hidden");
    };
    img.onerror = () => {
      img.classList.add("hidden");
      fb.classList.remove("hidden");
    };
    img.src = CAFE_LOGO_SRC;
  });

  const qrisImg = document.getElementById("qrisMerchantImg");
  if (qrisImg) {
    qrisImg.src = QRIS_IMAGE_SRC;
  }
}

function renderTableSelectionGrid() {
  const grid = document.getElementById("tableSelectionGrid");
  if (!grid) return;

  const buttons = [];
  for (let i = 1; i <= MAX_TABLES; i++) {
    const code = String(i).padStart(2, "0");
    buttons.push(`
      <button type="button" class="table-pick-card ${state.tableNumber === code ? "active" : ""}" onclick="chooseTableAndContinue('${code}')">
        <small>Meja</small>
        <strong>${code}</strong>
      </button>
    `);
  }
  grid.innerHTML = buttons.join("");
}

window.chooseTableAndContinue = function (code) {
  state.tableNumber = code;
  const url = new URL(window.location.href);
  url.searchParams.set("meja", code);
  window.history.replaceState({}, "", url);

  updateTableDisplays();
  renderTableSelectionGrid();
  syncAutomaticOrderStages();
  updateCustomerStatusNav();
  goToStep(2);
};

function updateTableDisplays() {
  const label = `Meja ${state.tableNumber}`;
  document.getElementById("activeTableLabel").textContent = label;
  document.getElementById("step2TableBadge").textContent = label;
  document.getElementById("step3ContextPill").textContent = `${label} - ${state.serviceType}`;
  document.getElementById("tunaiTableLabel").textContent = label;
}

function updateFloatingCartVisibility() {
  const bar = document.getElementById("floatingCartBar");
  const shouldShow = state.currentStep === 3 && state.cart.length > 0;
  bar.classList.toggle("hidden", !shouldShow);
}

function goToStep(stepNumber) {
  state.currentStep = stepNumber;

  document.getElementById("step1Section").classList.toggle("hidden", stepNumber !== 1);
  document.getElementById("step2Section").classList.toggle("hidden", stepNumber !== 2);
  document.getElementById("step3Section").classList.toggle("hidden", stepNumber !== 3);
  document.getElementById("step4Section").classList.toggle("hidden", stepNumber !== 4);

  updateFloatingCartVisibility();

  if (stepNumber === 1) {
    renderTableSelectionGrid();
  } else if (stepNumber === 4) {
    syncAutomaticOrderStages();
    renderCustomerOrders();
    updateCustomerStatusNav();
  }
}

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  const keyword = state.searchQuery.trim().toLowerCase();

  const filtered = MENU_ITEMS.filter((item) => {
    const matchCat = state.selectedCategory === "All" || item.category === state.selectedCategory;
    const matchSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.desc.toLowerCase().includes(keyword) ||
      item.category.toLowerCase().includes(keyword);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:#92817A;">Menu tidak ditemukan. Coba kata kunci lain.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card">
        <div class="menu-img-wrap">
          <img src="images/${item.id}.jpg" alt="${item.name}" onerror="this.onerror=null;this.src='${CAFE_LOGO_SRC}';" />
          <span class="menu-cat-tag">${item.category}</span>
        </div>
        <div class="menu-body">
          <h4>${item.name}</h4>
          <p class="menu-desc">${item.desc}</p>
          <div class="menu-bottom">
            <span class="menu-price nowrap-price">${formatRupiah(item.price)}</span>
            <button type="button" class="btn-add-menu" onclick="addMenuDirect('${item.id}')">+ Tambah</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

window.addMenuDirect = function (menuId) {
  const menu = MENU_ITEMS.find((m) => m.id === menuId);
  if (!menu) return;

  const existingIndex = state.cart.findIndex((c) => c.menuId === menu.id);
  if (existingIndex > -1) {
    state.cart[existingIndex].qty += 1;
  } else {
    state.cart.push({
      cartId: "ci-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      menuId: menu.id,
      name: menu.name,
      price: menu.price,
      qty: 1
    });
  }

  syncCartUI();
  showToast(`${menu.name} ditambahkan ke keranjang`);
};

function getCartTotals() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * TAX_RATE);
  const grandTotal = subtotal + tax;
  return { totalQty, subtotal, tax, grandTotal };
}

function syncCartUI() {
  const { totalQty, subtotal, tax, grandTotal } = getCartTotals();

  document.getElementById("floatingCartCount").textContent = `${totalQty} Item`;
  document.getElementById("floatingCartTotal").textContent = formatRupiah(grandTotal);
  document.getElementById("totalItemsCount").textContent = `${totalQty} item`;
  document.getElementById("subtotalPriceText").textContent = formatRupiah(subtotal);
  document.getElementById("taxPriceText").textContent = formatRupiah(tax);
  document.getElementById("totalPriceText").textContent = formatRupiah(grandTotal);
  document.getElementById("cartModalMeta").textContent =
    `Meja ${state.tableNumber} - ${state.serviceType}` +
    (state.customerName ? ` - ${state.customerName}` : "");

  updateFloatingCartVisibility();
  renderCartModalItems();
}

function renderCartModalItems() {
  const container = document.getElementById("cartItemsContainer");

  if (state.cart.length === 0) {
    document.getElementById("cartModal").classList.add("hidden");
    container.innerHTML = "";
    return;
  }

  container.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-top">
          <span>${item.name}</span>
          <span class="nowrap-price">${formatRupiah(item.price * item.qty)}</span>
        </div>
        <div class="cart-item-meta">
          Harga satuan: <span class="nowrap-price">${formatRupiah(item.price)}</span>
        </div>
        <div class="cart-item-actions">
          <div class="qty-controls">
            <button type="button" class="qty-btn" onclick="changeQty('${item.cartId}', -1)">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" onclick="changeQty('${item.cartId}', 1)">+</button>
          </div>
          <button type="button" class="btn-text-danger" onclick="removeCartItem('${item.cartId}')">Hapus</button>
        </div>
      </div>
    `
    )
    .join("");
}

window.changeQty = function (cartId, delta) {
  const idx = state.cart.findIndex((c) => c.cartId === cartId);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  syncCartUI();
};

window.removeCartItem = function (cartId) {
  state.cart = state.cart.filter((c) => c.cartId !== cartId);
  syncCartUI();
};

function openPaymentModal() {
  if (state.cart.length === 0) return;
  const { subtotal, tax, grandTotal } = getCartTotals();

  document.getElementById("cartModal").classList.add("hidden");
  document.getElementById("paySummaryMeta").textContent =
    `Meja ${state.tableNumber} - ${state.serviceType}` +
    (state.customerName ? ` - ${state.customerName}` : "");
  document.getElementById("payBreakdownText").innerHTML =
    `Subtotal <span class="nowrap-price">${formatRupiah(subtotal)}</span> + Pajak 11% <span class="nowrap-price">${formatRupiah(tax)}</span>`;
  document.getElementById("payTotalAmount").textContent = formatRupiah(grandTotal);
  document.getElementById("ewalletNominal").textContent = formatRupiah(grandTotal);
  document.getElementById("debitNominal").textContent = formatRupiah(grandTotal);
  document.getElementById("tunaiNominal").textContent = formatRupiah(grandTotal);

  switchPaymentMethod("QRIS");
  document.getElementById("paymentModal").classList.remove("hidden");
}

function switchPaymentMethod(method) {
  state.selectedPayMethod = method;

  document.querySelectorAll("#paymentMethodTabs .pay-method-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.method === method);
  });

  document.getElementById("panelQRIS").classList.toggle("hidden", method !== "QRIS");
  document.getElementById("panelEWallet").classList.toggle("hidden", method !== "E-Wallet");
  document.getElementById("panelDebit").classList.toggle("hidden", method !== "Debit");
  document.getElementById("panelTunai").classList.toggle("hidden", method !== "Tunai");
}

function confirmAndSendOrder() {
  if (state.cart.length === 0) return;
  const { totalQty, subtotal, tax, grandTotal } = getCartTotals();
  const now = new Date();
  const nowMs = now.getTime();

  let paymentLabel = state.selectedPayMethod;
  if (state.selectedPayMethod === "E-Wallet") {
    paymentLabel = `E-Wallet (${state.selectedEwallet} - <span style="white-space:nowrap;">${EWALLET_ACCOUNT.number}</span>)`;
  }

  const stamp = String(nowMs).slice(-5);
  const newOrder = {
    receiptNumber: "INV-" + now.getFullYear() + "-" + stamp,
    orderId: "ORD-" + stamp,
    tableNumber: state.tableNumber,
    serviceType: state.serviceType,
    customerName: state.customerName || `Pelanggan Meja ${state.tableNumber}`,
    paymentMethod: paymentLabel,
    items: JSON.parse(JSON.stringify(state.cart)),
    totalQty,
    subtotal,
    tax,
    totalPrice: grandTotal,
    status: "Menunggu",
    createdAtMs: nowMs,
    createdDate: now.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }),
    createdAt: now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
  };

  state.orders.unshift(newOrder);
  localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(state.orders));

  state.cart = [];
  syncCartUI();
  updateCustomerStatusNav();

  document.getElementById("paymentModal").classList.add("hidden");
  showDigitalReceiptModal(newOrder);
}

// =========================================================
// STRUK DIGITAL (PERTAMA) -> STRUK KERTAS (SAAT KLIK CETAK STRUK)
// =========================================================
window.showDigitalReceiptModal = function (order) {
  if (!order) return;
  state.activeReceiptOrder = order;

  const qtyCount = order.totalQty || order.items.reduce((s, i) => s + i.qty, 0);
  const sub = order.subtotal != null ? order.subtotal : order.totalPrice;
  const taxVal = order.tax != null ? order.tax : 0;

  document.getElementById("digReceiptNo").textContent = "#" + order.receiptNumber;
  document.getElementById("digOrderId").textContent = order.orderId;
  document.getElementById("digTableService").textContent = `Meja ${order.tableNumber} • ${order.serviceType}`;
  document.getElementById("digDateTime").textContent = `${order.createdDate} • ${order.createdAt}`;

  document.getElementById("digItemsList").innerHTML = order.items
    .map(
      (it) => `
      <div class="dig-item-line">
        <span><strong>${it.qty}x</strong> ${it.name} <small style="color:#92817A;">(<span class="nowrap-price">${formatRupiah(it.price)}</span>)</small></span>
        <strong class="nowrap-price">${formatRupiah(it.price * it.qty)}</strong>
      </div>
    `
    )
    .join("");

  document.getElementById("digQty").textContent = qtyCount;
  document.getElementById("digSubtotal").textContent = formatRupiah(sub);
  document.getElementById("digTax").textContent = formatRupiah(taxVal);
  document.getElementById("digGrandTotal").textContent = formatRupiah(order.totalPrice);
  document.getElementById("digPaymentMethod").innerHTML = order.paymentMethod;

  document.getElementById("digWifiSsid").textContent = CAFE_WIFI.ssid;
  document.getElementById("digWifiPass").textContent = CAFE_WIFI.password;

  document.getElementById("digitalReceiptModal").classList.remove("hidden");
};

function populatePaperReceipt(order) {
  if (!order) return;

  const qtyCount = order.totalQty || order.items.reduce((s, i) => s + i.qty, 0);
  const sub = order.subtotal != null ? order.subtotal : order.totalPrice;
  const taxVal = order.tax != null ? order.tax : 0;
  const plainPaymentMethod = String(order.paymentMethod || "").replace(/<[^>]*>/g, "");

  document.getElementById("rcpNumber").textContent = "#" + order.receiptNumber;
  document.getElementById("rcpOrderId").textContent = order.orderId;
  document.getElementById("rcpDate").textContent = order.createdDate || "-";
  document.getElementById("rcpTime").textContent = order.createdAt || "-";
  document.getElementById("rcpTable").textContent = `Meja ${order.tableNumber}`;
  document.getElementById("rcpService").textContent = order.serviceType;
  document.getElementById("rcpCustomer").textContent = order.customerName;

  document.getElementById("rcpItemsList").innerHTML = order.items
    .map(
      (it) => `
      <div class="receipt-item-block">
        <div class="receipt-item-name">${it.name}</div>
        <div class="receipt-item-sub">
          <span>${it.qty} x <span class="nowrap-price">${formatRupiah(it.price)}</span></span>
          <span class="nowrap-price">${formatRupiah(it.price * it.qty)}</span>
        </div>
      </div>
    `
    )
    .join("");

  document.getElementById("rcpTotalQty").textContent = qtyCount;
  document.getElementById("rcpSubtotal").textContent = formatRupiah(sub);
  document.getElementById("rcpTax").textContent = formatRupiah(taxVal);
  document.getElementById("rcpGrandTotal").textContent = formatRupiah(order.totalPrice);
  document.getElementById("rcpPaymentMethod").textContent = plainPaymentMethod;
  document.getElementById("rcpPaymentStatus").textContent =
    plainPaymentMethod === "Tunai" ? "MENUNGGU PEMBAYARAN" : "LUNAS";

  document.getElementById("rcpWifiSsid").textContent = CAFE_WIFI.ssid;
  document.getElementById("rcpWifiPass").textContent = CAFE_WIFI.password;
  document.getElementById("rcpBarcodeText").textContent = `${order.orderId}-M${order.tableNumber}`;
}

window.openReceiptByOrderId = function (orderId) {
  const target = state.orders.find((o) => o.orderId === orderId);
  if (target) showDigitalReceiptModal(target);
};

// =========================================================
// STATUS PESANAN PEMBELI
// =========================================================
function getTableOrders() {
  return state.orders.filter((o) => o.tableNumber === state.tableNumber);
}

function updateCustomerStatusNav() {
  const tableOrders = getTableOrders();
  const btn = document.getElementById("myOrderStatusBtn");
  const pulse = document.getElementById("myOrderPulse");

  btn.classList.toggle("hidden", tableOrders.length === 0);

  const hasDiterimaOrder = tableOrders.some((o) => o.status === "Diterima");
  pulse.classList.toggle("done", hasDiterimaOrder);

  const newlyDiterima = tableOrders.find(
    (o) => o.status === "Diterima" && !state.notifiedOrderIds.includes(o.orderId)
  );

  if (newlyDiterima) {
    state.notifiedOrderIds.push(newlyDiterima.orderId);
    localStorage.setItem(STORAGE_NOTIFIED_KEY, JSON.stringify(state.notifiedOrderIds));

    document.getElementById("readyBannerTitle").textContent =
      `Pesanan ${newlyDiterima.orderId} (Meja ${newlyDiterima.tableNumber}) Sudah Diterima!`;
    document.getElementById("readyBannerDesc").textContent =
      `Pesanan atas nama ${newlyDiterima.customerName} sudah selesai dan diterima.`;
    document.getElementById("orderReadyBanner").classList.remove("hidden");
  }
}

function renderCustomerOrders() {
  const container = document.getElementById("customerOrdersContainer");
  const tableOrders = getTableOrders();

  if (tableOrders.length === 0) {
    container.innerHTML = `<p style="color:#92817A;">Belum ada pesanan dari Meja ${state.tableNumber}.</p>`;
    return;
  }

  const nowMs = Date.now();

  container.innerHTML = tableOrders
    .map((order) => {
      const info = computeOrderStatus(order, nowMs);
      const isMenunggu = info.stage === 1;
      const isDiproses = info.stage === 2;
      const isDiterima = info.stage === 3;

      const badgeClass = isDiterima ? "diterima" : isDiproses ? "diproses" : "menunggu";
      const badgeText = isDiterima
        ? "Sudah Diterima"
        : isDiproses
        ? "Sedang Diproses"
        : "Menunggu";

      return `
        <div class="cust-order-card ${isDiterima ? "is-diterima" : ""}">
          <div class="order-card-head">
            <div>
              <strong>${order.orderId} - Meja ${order.tableNumber}</strong>
              <div style="font-size:0.78rem;color:#92817A;">
                ${order.serviceType} • ${order.customerName} • ${order.createdAt}
              </div>
            </div>
            <span class="status-pill ${badgeClass}">
              ${badgeText}
            </span>
          </div>

          <div class="status-timeline">
            <span class="tl-step ${isMenunggu || isDiproses || isDiterima ? "done" : ""}">1. Menunggu</span>
            <span class="tl-arrow">-&gt;</span>
            <span class="tl-step ${isDiproses || isDiterima ? "done" : ""}">2. Diproses</span>
            <span class="tl-arrow">-&gt;</span>
            <span class="tl-step ${isDiterima ? "diterima-final" : ""}">3. Diterima</span>
          </div>

          <ul class="order-items-ul">
            ${order.items.map((it) => `<li><strong>${it.qty}x ${it.name}</strong></li>`).join("")}
          </ul>

          <div style="font-size:0.84rem;">
            <div>Pembayaran: <strong>${order.paymentMethod}</strong></div>
            <div>Total (termasuk pajak): <strong class="nowrap-price">${formatRupiah(order.totalPrice)}</strong></div>
          </div>

          <button type="button" class="btn-sm-outline" onclick="openReceiptByOrderId('${order.orderId}')">
            Lihat Struk Digital
          </button>
        </div>
      `;
    })
    .join("");
}

function initFromURL() {
  const params = new URLSearchParams(window.location.search);
  const mejaParam = params.get("meja");
  state.tableNumber = formatTableCode(mejaParam || "01");
  updateTableDisplays();
  renderTableSelectionGrid();
  goToStep(1);
}

window.addEventListener("storage", (e) => {
  if (e.key === STORAGE_ORDERS_KEY) {
    state.orders = JSON.parse(localStorage.getItem(STORAGE_ORDERS_KEY) || "[]");
    syncAutomaticOrderStages();
    updateCustomerStatusNav();
    if (state.currentStep === 4) {
      renderCustomerOrders();
    }
  }
});

document.addEventListener("DOMContentLoaded", () => {
  setupBrandLogos();
  initFromURL();
  syncAutomaticOrderStages();
  renderMenu();
  syncCartUI();
  updateCustomerStatusNav();

  // Loop pengecekan otomatis tiap 1 detik agar status 1. Menunggu -> 2. Diproses -> 3. Diterima berjalan mulus
  setInterval(() => {
    syncAutomaticOrderStages();
    updateCustomerStatusNav();
    if (state.currentStep === 4) {
      renderCustomerOrders();
    }
  }, 1000);

  document.getElementById("headerTableBtn").addEventListener("click", () => goToStep(1));
  document.getElementById("backToStep1Btn").addEventListener("click", () => goToStep(1));
  document.getElementById("toStep3Btn").addEventListener("click", () => {
    state.customerName = document.getElementById("customerNameInput").value.trim();
    updateTableDisplays();
    goToStep(3);
  });
  document.getElementById("backToStep2Btn").addEventListener("click", () => goToStep(2));
  document.getElementById("orderMoreBtn").addEventListener("click", () => goToStep(3));
  document.getElementById("myOrderStatusBtn").addEventListener("click", () => goToStep(4));

  document.querySelectorAll(".service-choice-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".service-choice-card").forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      state.serviceType = card.dataset.service;
      updateTableDisplays();
    });
  });

  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", !state.searchQuery);
    renderMenu();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderMenu();
  });

  document.querySelectorAll("#categoryTabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#categoryTabs .tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedCategory = btn.dataset.category;
      renderMenu();
    });
  });

  document.getElementById("openCartDrawerBtn").addEventListener("click", () => {
    syncCartUI();
    document.getElementById("cartModal").classList.remove("hidden");
  });

  document.getElementById("clearCartBtn").addEventListener("click", () => {
    state.cart = [];
    syncCartUI();
  });

  document.getElementById("proceedPaymentBtn").addEventListener("click", openPaymentModal);
  document.getElementById("backToCartFromPayBtn").addEventListener("click", () => {
    document.getElementById("paymentModal").classList.add("hidden");
    document.getElementById("cartModal").classList.remove("hidden");
  });

  document.querySelectorAll("#paymentMethodTabs .pay-method-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchPaymentMethod(btn.dataset.method));
  });

  document.querySelectorAll("#ewalletProviderTabs .ewallet-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#ewalletProviderTabs .ewallet-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedEwallet = btn.dataset.provider;
      document.getElementById("selectedEwalletName").textContent = btn.dataset.provider;
    });
  });

  document.querySelectorAll(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.dataset.copy;
      if (!text) return;
      if (navigator.clipboard) navigator.clipboard.writeText(text);
      showToast(`Berhasil disalin: ${text}`);
    });
  });

  document.getElementById("copyWifiPassBtn").addEventListener("click", () => {
    if (navigator.clipboard) navigator.clipboard.writeText(CAFE_WIFI.password);
    showToast(`Password Wi-Fi disalin: ${CAFE_WIFI.password}`);
  });

  document.getElementById("confirmPaymentBtn").addEventListener("click", confirmAndSendOrder);

  document.getElementById("openPaperReceiptBtn").addEventListener("click", () => {
    if (!state.activeReceiptOrder) return;
    populatePaperReceipt(state.activeReceiptOrder);
    document.getElementById("digitalReceiptModal").classList.add("hidden");
    document.getElementById("receiptModal").classList.remove("hidden");
  });

  document.getElementById("backToDigitalBtn").addEventListener("click", () => {
    document.getElementById("receiptModal").classList.add("hidden");
    document.getElementById("digitalReceiptModal").classList.remove("hidden");
  });

  document.getElementById("digToStatusBtn").addEventListener("click", () => {
    document.getElementById("digitalReceiptModal").classList.add("hidden");
    goToStep(4);
  });

  document.getElementById("printReceiptBtn").addEventListener("click", () => window.print());

  document.getElementById("viewReadyOrderBtn").addEventListener("click", () => {
    document.getElementById("orderReadyBanner").classList.add("hidden");
    goToStep(4);
  });

  document.getElementById("dismissReadyBannerBtn").addEventListener("click", () => {
    document.getElementById("orderReadyBanner").classList.add("hidden");
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.close).classList.add("hidden");
    });
  });
});