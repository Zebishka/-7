const DELIVERY_FEE = 20; // Нархи доимӣ: 20 сомонӣ

const MENU_ITEMS = [
  // Хӯрокҳои миллӣ
  {
    id: "osh",
    name: "Оши палав",
    category: "national",
    tag: "Миллӣ",
    desc: "Биринҷи девзира, гӯшти гӯсфанд, сабзӣ, пиёз ва зира.",
    branch: "Рӯдакӣ 85 • Б. Ғафуров 24",
    sizes: {
      small: { label: "Хурд", weight: "250г", price: 28 },
      medium: { label: "Средний", weight: "400г", price: 40 },
      large: { label: "Калон", weight: "600г", price: 56 }
    }
  },
  {
    id: "qurutob",
    name: "Қурутоб",
    category: "national",
    tag: "Миллӣ",
    desc: "Фатир, қурут, равғани зағир/маска, пиёз, бодиринг ва помидор.",
    branch: "Рӯдакӣ 85 • Н. Муҳаммад 12",
    sizes: {
      small: { label: "Хурд", weight: "300г", price: 25 },
      medium: { label: "Средний", weight: "500г", price: 38 },
      large: { label: "Калон", weight: "800г", price: 55 }
    }
  },
  {
    id: "shurbo",
    name: "Шӯрбои гӯсфанд",
    category: "national",
    tag: "Миллӣ",
    desc: "Шӯрбои гарм бо гӯшти тару тоза, картошка, нахӯд ва кабудӣ.",
    branch: "Б. Ғафуров 24 • Н. Муҳаммад 12",
    sizes: {
      small: { label: "Хурд", weight: "300мл", price: 22 },
      medium: { label: "Средний", weight: "450мл", price: 32 },
      large: { label: "Калон", weight: "650мл", price: 44 }
    }
  },
  {
    id: "mantu",
    name: "Манту",
    category: "national",
    tag: "Миллӣ",
    desc: "Хамири тунук бо қимаи гӯшт ва пиёз, буғпаз бо чака.",
    branch: "Рӯдакӣ 85",
    sizes: {
      small: { label: "Хурд", weight: "4 дона", price: 24 },
      medium: { label: "Средний", weight: "7 дона", price: 38 },
      large: { label: "Калон", weight: "10 дона", price: 52 }
    }
  },

  // Ягонкел Бокс
  {
    id: "yagonkel-box",
    name: "Ягонкел Бокс",
    category: "box",
    tag: "Ягонкел Бокс",
    desc: "Маҷмӯи махсуси серғизо: гӯшти бирён, картошкаи фри, салат ва соус.",
    branch: "Рӯдакӣ 85 • Б. Ғафуров 24",
    sizes: {
      small: { label: "Хурд", weight: "1 нафар", price: 45 },
      medium: { label: "Средний", weight: "2 нафар", price: 82 },
      large: { label: "Калон", weight: "4 нафар", price: 155 }
    }
  },

  // KFC & Додо Пицца
  {
    id: "kfc-strips-box",
    name: "KFC Стрипс ва Баскет",
    category: "fastfood",
    tag: "KFC",
    desc: "Қанотча ва стрипсҳои мурғи бирёншудаи хуштамъ бо соус.",
    branch: "Б. Ғафуров 24 (Садбарг)",
    sizes: {
      small: { label: "Хурд", weight: "5 дона", price: 36 },
      medium: { label: "Средний", weight: "10 дона", price: 65 },
      large: { label: "Калон", weight: "18 дона", price: 110 }
    }
  },
  {
    id: "dodo-pepperoni",
    name: "Додо Пицца Пепперони",
    category: "fastfood",
    tag: "Додо Пицца",
    desc: "Хамири тару тоза, панири мотсарелла, пепперони ва соуси томат.",
    branch: "Рӯдакӣ 85 • Н. Муҳаммад 12",
    sizes: {
      small: { label: "Хурд", weight: "25 см", price: 52 },
      medium: { label: "Средний", weight: "30 см", price: 78 },
      large: { label: "Калон", weight: "35 см", price: 105 }
    }
  },

  // Десерт
  {
    id: "medovik",
    name: "Торти Медовик",
    category: "dessert",
    tag: "Десерт",
    desc: "Қабатҳои асалӣ бо креми қаймоқии мулоим.",
    branch: "Ҳамаи филиалҳо",
    sizes: {
      small: { label: "Хурд", weight: "1 қисм", price: 18 },
      medium: { label: "Средний", weight: "4 қисм", price: 65 },
      large: { label: "Калон", weight: "8 қисм", price: 120 }
    }
  },
  {
    id: "baklava",
    name: "Пахлава",
    category: "dessert",
    tag: "Десерт",
    desc: "Хамири қабатӣ бо чормағз ва шарбати табиӣ.",
    branch: "Рӯдакӣ 85 • Н. Муҳаммад 12",
    sizes: {
      small: { label: "Хурд", weight: "3 дона", price: 20 },
      medium: { label: "Средний", weight: "6 дона", price: 38 },
      large: { label: "Калон", weight: "12 дона", price: 72 }
    }
  },

  // Нӯшокӣ & Bubble Tea / WeDrink
  {
    id: "bubble-tea",
    name: "Bubble Tea (Тапиока)",
    category: "drink",
    tag: "Bubble Tea",
    desc: "Чойи ширӣ ё мевагӣ бо донаҳои тапиока ва ях.",
    branch: "Рӯдакӣ 85 • Б. Ғафуров 24",
    sizes: {
      small: { label: "Хурд", weight: "300мл", price: 22 },
      medium: { label: "Средний", weight: "500мл", price: 30 },
      large: { label: "Калон", weight: "700мл", price: 38 }
    }
  },
  {
    id: "wedrink-lemonade",
    name: "WeDrink Мевагӣ / Лимонад",
    category: "drink",
    tag: "WeDrink",
    desc: "Нӯшокии хунуки мевагӣ бо таъми манго, лимӯ ва наъно.",
    branch: "Б. Ғафуров 24 • Н. Муҳаммад 12",
    sizes: {
      small: { label: "Хурд", weight: "300мл", price: 18 },
      medium: { label: "Средний", weight: "500мл", price: 25 },
      large: { label: "Калон", weight: "700мл", price: 32 }
    }
  },
  {
    id: "kompot-chakka",
    name: "Нӯшокии миллӣ (Компот / Дӯғ)",
    category: "drink",
    tag: "Нӯшокӣ",
    desc: "Компоти меваҳои хушк ё дӯғи сард бо кабудӣ.",
    branch: "Ҳамаи филиалҳо",
    sizes: {
      small: { label: "Хурд", weight: "250мл", price: 10 },
      medium: { label: "Средний", weight: "500мл", price: 18 },
      large: { label: "Калон", weight: "1л", price: 32 }
    }
  }
];

let activeCategory = "all";
let searchQuery = "";
const selectedSizes = {}; // { [itemId]: 'small' | 'medium' | 'large' }
let cart = []; // { key, id, name, sizeKey, sizeLabel, weight, price, qty }

const menuGrid = document.getElementById("menuGrid");
const categoryTabs = document.getElementById("categoryTabs");
const searchInput = document.getElementById("searchInput");

const cartModal = document.getElementById("cartModal");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const closeCartBackdrop = document.getElementById("closeCartBackdrop");

const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalPreviewEl = document.getElementById("cartTotalPreview");
const subtotalAmountEl = document.getElementById("subtotalAmount");
const deliveryFeeEl = document.getElementById("deliveryFee");
const grandTotalAmountEl = document.getElementById("grandTotalAmount");
const orderForm = document.getElementById("orderForm");
const orderStatusEl = document.getElementById("orderStatus");

deliveryFeeEl.textContent = DELIVERY_FEE;

function initDefaultSizes() {
  MENU_ITEMS.forEach((item) => {
    selectedSizes[item.id] = "medium";
  });
}

function renderMenu() {
  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  if (!filtered.length) {
    menuGrid.innerHTML = `<p>Мутаассифона, ягон маҳсулот бо ин ном ёфт нашуд.</p>`;
    return;
  }

  menuGrid.innerHTML = filtered
    .map((item) => {
      const currentSizeKey = selectedSizes[item.id] || "medium";
      const currentSize = item.sizes[currentSizeKey];

      const sizesHtml = ["small", "medium", "large"]
        .map((key) => {
          const s = item.sizes[key];
          const activeClass = key === currentSizeKey ? "active" : "";
          return `
            <button
              type="button"
              class="size-option ${activeClass}"
              data-item-id="${item.id}"
              data-size="${key}"
            >
              ${s.label}
              <span>${s.weight} • ${s.price} с.</span>
            </button>
          `;
        })
        .join("");

      return `
        <article class="card">
          <div>
            <div class="card-top">
              <h3 class="card-title">${item.name}</h3>
              <span class="card-tag">${item.tag}</span>
            </div>
            <p class="card-desc">${item.desc}</p>
            <p class="card-branch">📍 ${item.branch}</p>
            <div class="size-group">${sizesHtml}</div>
          </div>

          <div class="card-footer">
            <span class="price-label" id="price-${item.id}">${currentSize.price} с.</span>
            <button
              type="button"
              class="add-btn"
              data-add-id="${item.id}"
            >+ Ба сабад</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function addToCart(itemId) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;

  const sizeKey = selectedSizes[itemId] || "medium";
  const sizeObj = item.sizes[sizeKey];
  const key = `${item.id}_${sizeKey}`;

  const existing = cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: item.id,
      name: item.name,
      sizeKey,
      sizeLabel: sizeObj.label,
      weight: sizeObj.weight,
      price: sizeObj.price,
      qty: 1
    });
  }

  orderStatusEl.textContent = "";
  updateCartUI();
}

function changeQty(key, delta) {
  const idx = cart.findIndex((c) => c.key === key);
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const grandTotal = cart.length > 0 ? subtotal + DELIVERY_FEE : 0;

  cartCountEl.textContent = totalQty;
  cartTotalPreviewEl.textContent = grandTotal;
  subtotalAmountEl.textContent = subtotal;
  grandTotalAmountEl.textContent = grandTotal;

  if (!cart.length) {
    cartItemsEl.innerHTML = `<p style="color:#5c6672;font-size:14px;">Сабад холӣ аст. Хӯрок ё нӯшокӣ интихоб кунед.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (c) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${c.name} (${c.sizeLabel})</div>
          <div class="cart-item-meta">${c.weight} • ${c.price} с. × ${c.qty}</div>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-key="${c.key}" data-delta="-1">−</button>
          <span>${c.qty}</span>
          <button type="button" class="qty-btn" data-key="${c.key}" data-delta="1">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

// Интихоби андоза ва илова ба сабад
menuGrid.addEventListener("click", (e) => {
  const sizeBtn = e.target.closest(".size-option");
  if (sizeBtn) {
    const itemId = sizeBtn.dataset.itemId;
    const sizeKey = sizeBtn.dataset.size;
    selectedSizes[itemId] = sizeKey;
    renderMenu();
    return;
  }

  const addBtn = e.target.closest(".add-btn");
  if (addBtn) {
    addToCart(addBtn.dataset.addId);
  }
});

// Филтр аз рӯи категория
categoryTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;
  categoryTabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.category;
  renderMenu();
});

// Ҷустуҷӯ
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

// Кушодан ва пӯшидани модали сабад
openCartBtn.addEventListener("click", () => {
  cartModal.classList.remove("hidden");
  cartModal.setAttribute("aria-hidden", "false");
});

function closeCart() {
  cartModal.classList.add("hidden");
  cartModal.setAttribute("aria-hidden", "true");
}

closeCartBtn.addEventListener("click", closeCart);
closeCartBackdrop.addEventListener("click", closeCart);

cartItemsEl.addEventListener("click", (e) => {
  const qtyBtn = e.target.closest(".qty-btn");
  if (!qtyBtn) return;
  changeQty(qtyBtn.dataset.key, Number(qtyBtn.dataset.delta));
});

// Фиристодани фармоиш
orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!cart.length) {
    orderStatusEl.textContent = "Аввал ба сабад чизе илова кунед.";
    return;
  }

  const address = document.getElementById("customerAddress").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = subtotal + DELIVERY_FEE;

  orderStatusEl.textContent = `Фармоиш қабул шуд! Суроға: ${address}, тел: ${phone}. Ҳамагӣ бо доставка (20 с.): ${total} сомонӣ.`;
  cart = [];
  updateCartUI();
  orderForm.reset();
});

initDefaultSizes();
renderMenu();
updateCartUI();