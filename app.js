// ==========================================
// CATÁLOGO DE PRODUCTOS
// ==========================================

let products = [
  {
    id: 1,
    name: "Polera Americana - Modelo 01",
    category: "hombre",
    size: "S",
    price: 85,
    status: "available",
    img: "img/polera1S.jpeg",
    tag: "casual",
  },
  {
    id: 2,
    name: "Polera Americana - Modelo 02",
    category: "hombre",
    size: "M",
    price: 90,
    status: "available",
    img: "img/polera2M.jpeg",
    tag: "casual",
  },
  {
    id: 3,
    name: "Polera Americana - Modelo 03",
    category: "mujer",
    size: "M",
    price: 80,
    status: "available",
    img: "img/polera3M.jpeg",
    tag: "casual",
  },
  {
    id: 4,
    name: "Polera Americana - Modelo 04",
    category: "hombre",
    size: "L",
    price: 95,
    status: "available",
    img: "img/polera4L.jpeg",
    tag: "vintage",
  },
  {
    id: 5,
    name: "Polera Americana - Modelo 05",
    category: "mujer",
    size: "L",
    price: 85,
    status: "available",
    img: "img/polera5L.jpeg",
    tag: "casual",
  },
  {
    id: 6,
    name: "Polera Americana - Modelo 06",
    category: "hombre",
    size: "M",
    price: 80,
    status: "available",
    img: "img/polera6M.jpeg",
    tag: "casual",
  },
  {
    id: 7,
    name: "Polera Americana - Modelo 07",
    category: "mujer",
    size: "XL",
    price: 90,
    status: "available",
    img: "img/polera7XL.jpeg",
    tag: "vintage",
  },
  {
    id: 8,
    name: "Polera Americana - Modelo 08",
    category: "hombre",
    size: "L",
    price: 85,
    status: "available",
    img: "img/polera8L.jpeg",
    tag: "casual",
  },
  {
    id: 9,
    name: "Polera Americana - Modelo 09",
    category: "mujer",
    size: "L",
    price: 80,
    status: "available",
    img: "img/polera9L.jpeg",
    tag: "casual",
  },
  {
    id: 10,
    name: "Polera Americana - Modelo 10",
    category: "hombre",
    size: "S",
    price: 95,
    status: "available",
    img: "img/polera10S.jpeg",
    tag: "vintage",
  },

  {
    id: 11,
    name: "Chompa / Polerón - Modelo 01",
    category: "hombre",
    size: "L",
    price: 180,
    status: "available",
    img: "img/poleron1L.jpeg",
    tag: "vintage",
  },
  {
    id: 12,
    name: "Chompa / Polerón - Modelo 02",
    category: "mujer",
    size: "M",
    price: 170,
    status: "available",
    img: "img/poleron2M.jpeg",
    tag: "casual",
  },
  {
    id: 13,
    name: "Chompa / Polerón - Modelo 03",
    category: "hombre",
    size: "S",
    price: 165,
    status: "available",
    img: "img/poleron3S.jpeg",
    tag: "casual",
  },
  {
    id: 14,
    name: "Chompa / Polerón - Modelo 04",
    category: "mujer",
    size: "M",
    price: 160,
    status: "available",
    img: "img/poleron4M.jpeg",
    tag: "formal",
  },
  {
    id: 15,
    name: "Chompa / Polerón - Modelo 05",
    category: "hombre",
    size: "M",
    price: 190,
    status: "available",
    img: "img/poleron5M.jpeg",
    tag: "vintage",
  },
  {
    id: 16,
    name: "Chompa / Polerón - Modelo 06",
    category: "mujer",
    size: "XL",
    price: 175,
    status: "available",
    img: "img/poleron6XL.jpeg",
    tag: "casual",
  },
  {
    id: 17,
    name: "Chompa / Polerón - Modelo 07",
    category: "hombre",
    size: "L",
    price: 160,
    status: "available",
    img: "img/poleron7L.jpeg",
    tag: "casual",
  },
  {
    id: 18,
    name: "Chompa / Polerón - Modelo 08",
    category: "mujer",
    size: "S",
    price: 185,
    status: "available",
    img: "img/poleron8S.jpeg",
    tag: "formal",
  },
  {
    id: 19,
    name: "Chompa / Polerón - Modelo 09",
    category: "hombre",
    size: "M",
    price: 195,
    status: "available",
    img: "img/poleron9M.jpeg",
    tag: "vintage",
  },
  {
    id: 20,
    name: "Chompa / Polerón - Modelo 10",
    category: "mujer",
    size: "L",
    price: 170,
    status: "available",
    img: "img/poleroon10L.jpeg",
    tag: "casual",
  },

  {
    id: 21,
    name: "Calzado / Tenis - Modelo 01",
    category: "calzado",
    size: "38",
    price: 240,
    status: "available",
    img: "img/tenis1.jpeg",
    tag: "casual",
  },
  {
    id: 22,
    name: "Calzado / Tenis - Modelo 02",
    category: "calzado",
    size: "39",
    price: 260,
    status: "available",
    img: "img/tenis2.jpeg",
    tag: "casual",
  },
  {
    id: 23,
    name: "Calzado / Tenis - Modelo 03",
    category: "calzado",
    size: "37",
    price: 230,
    status: "available",
    img: "img/tenis3.jpeg",
    tag: "formal",
  },
  {
    id: 24,
    name: "Calzado / Tenis - Modelo 04",
    category: "calzado",
    size: "40",
    price: 280,
    status: "available",
    img: "img/tenis4.jpeg",
    tag: "casual",
  },
  {
    id: 25,
    name: "Calzado / Tenis - Modelo 05",
    category: "calzado",
    size: "39",
    price: 250,
    status: "available",
    img: "img/tenis5.jpeg",
    tag: "vintage",
  },
  {
    id: 26,
    name: "Calzado / Tenis - Modelo 06",
    category: "calzado",
    size: "41",
    price: 270,
    status: "available",
    img: "img/tenis6.jpeg",
    tag: "casual",
  },
  {
    id: 27,
    name: "Calzado / Tenis - Modelo 07",
    category: "calzado",
    size: "36",
    price: 220,
    status: "available",
    img: "img/tenis7.jpeg",
    tag: "casual",
  },
  {
    id: 28,
    name: "Calzado / Tenis - Modelo 08",
    category: "calzado",
    size: "42",
    price: 290,
    status: "available",
    img: "img/tenis8.jpeg",
    tag: "formal",
  },
  {
    id: 29,
    name: "Calzado / Tenis - Modelo 09",
    category: "calzado",
    size: "38",
    price: 245,
    status: "available",
    img: "img/tenis9.jpeg",
    tag: "casual",
  },
  {
    id: 30,
    name: "Calzado / Tenis - Modelo 10",
    category: "calzado",
    size: "40",
    price: 265,
    status: "available",
    img: "img/tenis10.jpeg",
    tag: "vintage",
  },
  {
    id: 31,
    name: "Calzado / Tenis - Modelo 11",
    category: "calzado",
    size: "39",
    price: 255,
    status: "available",
    img: "img/tenis11.jpeg",
    tag: "casual",
  },
];

// ==========================================
// CLASIFICACIÓN DE PRODUCTOS POR TIPO DE PRENDA
// ==========================================

products = products.map((product) => {
  const name = product.name.toLowerCase();

  let category = product.category;

  if (/poler[oó]n|chompa|hoodie|sweatshirt/.test(name)) {
    category = "polerones";
  } else if (/polera|t-shirt|camiseta/.test(name)) {
    category = "polera";
  } else if (/pantal[oó]n|pantalones|jeans|pants/.test(name)) {
    category = "pantalones";
  } else if (/calzado|tenis|zapatilla|sneaker/.test(name)) {
    category = "zapatillas";
  }

  return {
    ...product,
    gender: product.gender || product.category,
    category: category,
  };
});

// ==========================================
// VARIABLES GENERALES
// ==========================================

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("qf_cart")) || [];

  if (!Array.isArray(cart)) {
    cart = [];
  }
} catch (error) {
  cart = [];
}

let currentCategory = "all";
let currentSize = "all";
let isZoomed = false;
let toastTimeout;
let currentProductId = null;

let currentLang = localStorage.getItem("qf_language") === "en" ? "en" : "es";

const ADMIN_PHONE = "59167762868";

// TIPO DE CAMBIO: BOLIVIANOS POR DÓLAR
const USD_RATE = 6.96;

// ==========================================
// INICIALIZACIÓN DE LA PÁGINA
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();

  const langSelector = document.getElementById("lang-select");

  if (langSelector) {
    langSelector.value = currentLang;
  }

  changeLanguage(currentLang);
});

// ==========================================
// TRADUCIR NOMBRES DE LOS PRODUCTOS
// ==========================================

function translateProductName(product) {
  if (currentLang === "es") {
    return product.name;
  }

  return product.name
    .replace("Polera Americana", "American T-Shirt")
    .replace("Chompa / Polerón", "Hoodie / Sweatshirt")
    .replace("Calzado / Tenis", "Footwear / Sneakers")
    .replace("Modelo", "Model");
}

// ==========================================
// TRADUCIR CATEGORÍAS
// ==========================================

function translateCategory(category) {
  const categories = {
    polera: {
      es: "Polera",
      en: "T-Shirts",
    },

    polerones: {
      es: "Polerones",
      en: "Hoodies",
    },

    pantalones: {
      es: "Pantalones",
      en: "Pants",
    },

    zapatillas: {
      es: "Zapatillas",
      en: "Sneakers",
    },

    all: {
      es: "Todo",
      en: "All",
    },
  };

  return categories[category]?.[currentLang] || category;
}

// ==========================================
// CONVERSIÓN DE MONEDA
// ==========================================

function formatPrice(price) {
  if (currentLang === "en") {
    const dollars = price / USD_RATE;

    return `$${dollars.toFixed(2)} USD`;
  }

  return `${price} Bs`;
}

// ==========================================
// CAMBIAR IDIOMA
// ==========================================

function changeLanguage(lang) {
  currentLang = lang === "en" ? "en" : "es";

  document.documentElement.lang = currentLang;

  localStorage.setItem("qf_language", currentLang);

  // Traducir textos del HTML
  const elements = document.querySelectorAll("[data-es]");

  elements.forEach((el) => {
    const translation = el.getAttribute(`data-${currentLang}`);

    if (translation !== null) {
      el.innerText = translation;
    }
  });

  // Actualizar selector de idioma
  const langSelector = document.getElementById("lang-select");

  if (langSelector) {
    langSelector.value = currentLang;
  }

  // Traducir título de la página
  const siteTitle = document.getElementById("site-title");

  if (siteTitle) {
    siteTitle.innerText =
      currentLang === "en"
        ? "QF studio | Exclusive American Fashion - Bolivia"
        : "QF studio | Moda Americana Exclusiva - Bolivia";
  }

  // Traducir placeholders del formulario de registro
  const registerUsername = document.getElementById("register-username");

  if (registerUsername) {
    registerUsername.placeholder =
      currentLang === "en" ? "E.g. qf_user" : "Ej. usuario_qf";
  }

  const registerContact = document.getElementById("login-email");

  if (registerContact) {
    registerContact.placeholder =
      currentLang === "en"
        ? "E.g. 70012345 or email@example.com"
        : "Ej. 70012345 o correo@ejemplo.com";
  }

  // Traducir asistente virtual
  const inputChat = document.getElementById("ai-chat-input");

  if (inputChat) {
    inputChat.placeholder =
      currentLang === "en"
        ? "Type what you are looking for..."
        : "Escribe lo que buscas...";
  }

  // Traducir filtro de tallas
  const sizeButton = document.querySelector(
    "#size-buttons .size-btn:first-child",
  );

  if (sizeButton) {
    sizeButton.innerText = currentLang === "en" ? "All" : "Todas";
  }

  // Actualizar catálogo
  renderProducts();

  // Actualizar carrito
  renderCartPage();

  // Actualizar detalles si están abiertos
  const productModal = document.getElementById("product-modal");

  if (
    productModal &&
    !productModal.classList.contains("hidden") &&
    !productModal.classList.contains("modal-closing") &&
    currentProductId !== null
  ) {
    openProductDetail(currentProductId);
  }
}

// ==========================================
// ACTUALIZAR CONTADOR DEL CARRITO
// ==========================================

function updateCartBadge() {
  const badge = document.getElementById("cart-count");

  if (badge) {
    badge.innerText = cart.length;
  }
}

// ==========================================
// FILTRAR PRODUCTOS POR CATEGORÍA
// ==========================================

function selectCategory(cat, btn) {
  currentCategory = cat;
  currentSize = "all";

  document.querySelectorAll(".filter-btn").forEach((b) => {
    b.classList.remove("active");
  });

  btn.classList.add("active");

  const sizeBar = document.getElementById("size-filter-bar");

  const sizeButtonsContainer = document.getElementById("size-buttons");

  if (!sizeBar || !sizeButtonsContainer) return;

  if (cat !== "all") {
    const sizeOrder = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];

    const availableSizes = [
      ...new Set(products.filter((p) => p.category === cat).map((p) => p.size)),
    ].sort((a, b) => {
      const indexA = sizeOrder.indexOf(a);
      const indexB = sizeOrder.indexOf(b);

      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      }

      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;

      return String(a).localeCompare(String(b), undefined, { numeric: true });
    });

    if (availableSizes.length === 0) {
      sizeBar.classList.add("hidden");
      sizeButtonsContainer.innerHTML = "";
    } else {
      sizeBar.classList.remove("hidden");

      const allText = currentLang === "en" ? "All" : "Todas";

      let html = `
                <button class="size-btn active"
                    onclick="selectSize('all', this)">
                    ${allText}
                </button>
            `;

      availableSizes.forEach((s) => {
        html += `
                    <button class="size-btn"
                        onclick="selectSize('${s}', this)">
                        ${s}
                    </button>
                `;
      });

      sizeButtonsContainer.innerHTML = html;
    }
  } else {
    sizeBar.classList.add("hidden");
    sizeButtonsContainer.innerHTML = "";
  }

  renderProducts();
}

// ==========================================
// FILTRAR PRODUCTOS POR TALLA
// ==========================================

function selectSize(size, btn) {
  currentSize = size;

  document.querySelectorAll(".size-btn").forEach((b) => {
    b.classList.remove("active");
  });

  btn.classList.add("active");

  renderProducts();
}

// ==========================================
// MOSTRAR PRODUCTOS DEL CATÁLOGO
// ==========================================

function renderProducts() {
  const grid = document.getElementById("product-grid");

  if (!grid) return;

  grid.innerHTML = "";

  const filtered = products.filter((p) => {
    const matchCat =
      currentCategory === "all" || p.category === currentCategory;

    const matchSize = currentSize === "all" || p.size === currentSize;

    return matchCat && matchSize;
  });

  if (filtered.length === 0) {
    const noMsg =
      currentLang === "en"
        ? "No available pieces found with this selection."
        : "No hay piezas disponibles con esta selección.";

    grid.innerHTML = `

            <p style="grid-column:1/-1;text-align:center;color:#888;padding:30px;">

                ${noMsg}

            </p>

        `;

    return;
  }

  filtered.forEach((p) => {
    const isSold = p.status === "sold";

    const productName = translateProductName(p);

    const soldText = currentLang === "en" ? "Sold Out" : "Agotado";

    const availText = currentLang === "en" ? "Available" : "Disponible";

    const sizeText = currentLang === "en" ? "Size" : "Talla";

    const uniqueText = currentLang === "en" ? "Unique Piece" : "Pieza Única";

    const detailBtnText =
      currentLang === "en" ? "View Details" : "Ver Detalles";

    const soldBtnText =
      currentLang === "en" ? "Piece Sold Out" : "Pieza Agotada";

    grid.innerHTML += `

            <div class="product-card ${isSold ? "sold" : ""}">

                <div class="product-img-wrap"
                    onclick="openProductDetail(${p.id})"
                    style="cursor:pointer;">

                    <img src="${p.img}"
                        alt="${productName}"
                        onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=500&q=80'">

                    <span class="status-badge ${isSold ? "status-sold" : "status-available"}">

                        ${isSold ? soldText : availText}

                    </span>

                </div>

                <div class="product-info">

                    <h3 onclick="openProductDetail(${p.id})"
                        style="cursor:pointer;">

                        ${productName}

                    </h3>

                    <p class="product-meta">

                        ${sizeText}: ${p.size} • ${uniqueText}

                    </p>

                    <p class="product-price">

                        ${formatPrice(p.price)}

                    </p>

                    <button class="btn-primary"
                        onclick="openProductDetail(${p.id})"
                        ${isSold ? 'disabled style="background:#ddd;color:#888;cursor:not-allowed;"' : ""}>

                        ${isSold ? soldBtnText : detailBtnText}

                    </button>

                </div>

            </div>

        `;
  });
}

// ==========================================
// MOSTRAR DETALLES DEL PRODUCTO
// ==========================================

function openProductDetail(id) {
  const product = products.find((p) => p.id === id);

  if (!product) return;

  currentProductId = id;
  isZoomed = false;

  const imgEl = document.getElementById("modal-product-img");

  if (!imgEl) return;

  imgEl.src = product.img;

  imgEl.alt = translateProductName(product);

  imgEl.style.transform = "scale(1)";

  imgEl.style.cursor = "zoom-in";

  // Traducciones del modal
  const detailTitle =
    currentLang === "en" ? "Garment Details" : "Detalle de la Prenda";

  const categoryText = currentLang === "en" ? "Category" : "Categoría";

  const sizeText = currentLang === "en" ? "Available Size" : "Talla disponible";

  const uniqueText = currentLang === "en" ? "Unique Piece" : "Pieza Única";

  const soldBtnText = currentLang === "en" ? "Piece Sold Out" : "Pieza Agotada";

  const addBtnText = currentLang === "en" ? "Add to Cart" : "Añadir al Carrito";

  // Título
  document.getElementById("modal-product-title").innerText = detailTitle;

  // Nombre traducido
  document.getElementById("modal-product-name").innerText =
    translateProductName(product);

  // Categoría traducida
  document.getElementById("modal-product-category").innerText =
    `${categoryText}: ${translateCategory(product.category).toUpperCase()}`;

  // Talla
  document.getElementById("modal-product-meta").innerText =
    `${sizeText}: ${product.size} • ${uniqueText}`;

  // Precio en dólares o bolivianos
  document.getElementById("modal-product-price").innerText = formatPrice(
    product.price,
  );

  const addBtn = document.getElementById("modal-add-btn");

  if (product.status === "sold") {
    addBtn.innerText = soldBtnText;

    addBtn.disabled = true;

    addBtn.style.background = "#ddd";

    addBtn.style.color = "#888";

    addBtn.style.cursor = "not-allowed";

    addBtn.onclick = null;
  } else {
    addBtn.innerText = addBtnText;

    addBtn.disabled = false;

    addBtn.style.background = "var(--text-dark)";

    addBtn.style.color = "var(--bg-light)";

    addBtn.style.cursor = "pointer";

    addBtn.onclick = () => {
      addToCart(product.id);

      closeModal("product-modal");
    };
  }

  openModal("product-modal");
}

// ==========================================
// AMPLIAR IMAGEN DEL PRODUCTO
// ==========================================

function toggleZoomModal() {
  isZoomed = !isZoomed;

  const imgEl = document.getElementById("modal-product-img");

  if (isZoomed) {
    imgEl.style.transform = "scale(1.8)";

    imgEl.style.cursor = "zoom-out";
  } else {
    imgEl.style.transform = "scale(1)";

    imgEl.style.cursor = "zoom-in";
  }
}

// ==========================================
// AÑADIR PRODUCTOS AL CARRITO
// ==========================================

function addToCart(id) {
  const product = products.find((p) => p.id === id);

  if (!product) return;

  // Verificar disponibilidad
  if (product.status !== "available") {
    showToast(
      currentLang === "en"
        ? "This product is sold out."
        : "Esta prenda está agotada.",

      "info",
    );

    return;
  }

  // Evitar productos duplicados
  if (cart.some((item) => item.id === product.id)) {
    showToast(
      currentLang === "en"
        ? "This product is already in your cart."
        : "Este producto ya está en tu carrito.",

      "info",
    );

    return;
  }

  // Agregar producto
  cart.push(product);

  // Guardar carrito
  localStorage.setItem("qf_cart", JSON.stringify(cart));

  // Actualizar contador
  updateCartBadge();

  // Notificación inferior
  showToast(
    currentLang === "en"
      ? "Product successfully added to cart!"
      : "¡Producto añadido al carrito correctamente!",

    "success",
  );
}

// ==========================================
// NOTIFICACIÓN FLOTANTE INFERIOR
// ==========================================

function showToast(message, type = "success") {
  let toast = document.getElementById("qf-toast");

  if (!toast) {
    toast = document.createElement("div");

    toast.id = "qf-toast";

    toast.setAttribute("role", "status");

    toast.setAttribute("aria-live", "polite");

    toast.setAttribute("aria-atomic", "true");

    document.body.appendChild(toast);
  }

  clearTimeout(toastTimeout);

  toast.className = `toast-notification toast-${type}`;

  toast.textContent = message;

  // Reiniciar animación
  void toast.offsetWidth;

  toast.classList.add("show");

  // Ocultar después de tres segundos
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ==========================================
// ELIMINAR PRODUCTOS DEL CARRITO
// ==========================================

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);

  localStorage.setItem("qf_cart", JSON.stringify(cart));

  updateCartBadge();

  renderCartPage();

  showToast(
    currentLang === "en"
      ? "Product removed from cart."
      : "Producto eliminado del carrito.",

    "info",
  );
}

// ==========================================
// MOSTRAR PRODUCTOS DEL CARRITO
// ==========================================

function renderCartPage() {
  const container = document.getElementById("cart-items-container");

  const totalEl = document.getElementById("cart-total-amount");

  if (!container) return;

  const emptyText =
    currentLang === "en" ? "Your cart is empty." : "Tu carrito está vacío.";

  const catalogText = currentLang === "en" ? "View Catalog" : "Ver catálogo";

  const sizeText = currentLang === "en" ? "Size" : "Talla";

  const removeText = currentLang === "en" ? "Remove" : "Eliminar";

  if (cart.length === 0) {
    container.innerHTML = `

            <p style="text-align:center;color:#888;padding:20px;">

                ${emptyText}

                <a href="index.html#productos"
                    style="color:#b05878;">

                    ${catalogText}

                </a>

            </p>

        `;

    if (totalEl) {
      totalEl.innerText = formatPrice(0);
    }

    return;
  }

  let html = "";

  let total = 0;

  cart.forEach((item) => {
    total += Number(item.price);

    html += `

            <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border-light);gap:10px;">

                <div style="display:flex;align-items:center;gap:15px;">

                    <img src="${item.img}"
                        alt="${translateProductName(item)}"
                        style="width:50px;height:50px;object-fit:cover;border-radius:6px;">

                    <div>

                        <h4 style="font-size:14px;font-weight:400;">

                            ${translateProductName(item)}

                        </h4>

                        <p style="font-size:12px;color:var(--text-muted);">

                            ${sizeText}: ${item.size} • ${formatPrice(item.price)}

                        </p>

                    </div>

                </div>

                <button onclick="removeFromCart(${item.id})"
                    style="background:none;border:none;color:#E53E3E;cursor:pointer;font-size:13px;">

                    ${removeText}

                </button>

            </div>

        `;
  });

  container.innerHTML = html;

  if (totalEl) {
    totalEl.innerText = formatPrice(total);

    // Mostrar también el importe real a pagar por QR
    if (currentLang === "en") {
      totalEl.innerText += ` (${total} Bs)`;
    }
  }
}

// ==========================================
// MÉTODOS DE ENVÍO
// ==========================================

// ==========================================
// MÉTODOS DE ENVÍO EN ESPAÑOL E INGLÉS
// ==========================================

function updateCartShippingUI() {
  const method = document.getElementById("shipping-method")?.value;

  const box = document.getElementById("shipping-details-box");

  if (!box) return;

  const isEnglish = currentLang === "en";

  // Conservar datos escritos por el cliente
  const previousAgency = document.getElementById("ship-agency")?.value || "";

  const previousCity = document.getElementById("ship-city")?.value || "";

  // ENVÍO LOCAL POR YANGO
  if (method === "yango") {
    const title = isEnglish
      ? "Local Delivery with Yango:"
      : "Envío Local por Yango:";

    const description = isEnglish
      ? "Immediate delivery coordination in Santa Cruz. The customer pays the delivery fee upon receiving the order."
      : "Coordinación inmediata en Santa Cruz. El costo de la carrera corre por cuenta del cliente al recibir.";

    box.innerHTML = `

            <p>
                <strong>${title}</strong>
            </p>

            <p style="font-size:13px;color:var(--text-muted);margin-top:4px;">

                ${description}

            </p>

        `;
  }

  // RECOJO EN PUNTO DE ENTREGA
  else if (method === "punto") {
    const title = isEnglish
      ? "Pickup Point (Santa Cruz):"
      : "Recojo en Punto de Entrega (Santa Cruz):";

    const description = isEnglish
      ? "East Zone / Monday to Saturday, from 10:00 AM to 7:00 PM."
      : "Zona Este / Lunes a Sábado de 10:00 a 19:00.";

    box.innerHTML = `

            <p>
                <strong>${title}</strong>
            </p>

            <p style="font-size:13px;color:var(--text-muted);margin-top:4px;">

                ${description}

            </p>

        `;
  }

  // ENVÍOS NACIONALES
  else if (method === "nacional") {
    const title = isEnglish
      ? "Nationwide / Regional Shipping:"
      : "Envíos Nacionales / Provinciales:";

    const agencyLabel = isEnglish
      ? "Transport Company:"
      : "Empresa de Transporte o Trufi:";

    const cityLabel = isEnglish ? "Destination City:" : "Ciudad de Destino:";

    const agencyPlaceholder = isEnglish
      ? "E.g. Saguapac Transport"
      : "Ej. Trufi Saguapac";

    const cityPlaceholder = isEnglish ? "E.g. La Paz" : "Ej. La Paz";

    box.innerHTML = `

            <p>
                <strong>${title}</strong>
            </p>

            <label for="ship-agency"
                style="margin-top:8px;">

                ${agencyLabel}

            </label>

            <input type="text"
                id="ship-agency"
                placeholder="${agencyPlaceholder}">

            <label for="ship-city"
                style="margin-top:8px;">

                ${cityLabel}

            </label>

            <input type="text"
                id="ship-city"
                placeholder="${cityPlaceholder}">

        `;

    document.getElementById("ship-agency").value = previousAgency;

    document.getElementById("ship-city").value = previousCity;
  }
}

// ==========================================
// FINALIZAR PEDIDO Y ENVIAR POR WHATSAPP
// ==========================================

function checkoutCartAndSendWhatsApp() {
  if (cart.length === 0) {
    alert(
      currentLang === "en" ? "Your cart is empty." : "Tu carrito está vacío.",
    );

    return;
  }

  const proofCode = document.getElementById("payment-proof")?.value.trim();

  if (!proofCode) {
    alert(
      currentLang === "en"
        ? "Please enter your bank transaction or payment receipt number."
        : "Por favor ingresa el número de comprobante o transacción bancaria por QR.",
    );

    document.getElementById("payment-proof")?.focus();

    return;
  }

  const shippingMethod = document.getElementById("shipping-method").value;

  let shippingText = shippingMethod;

  if (shippingMethod === "yango") {
    shippingText = "Envío Local por Yango";
  } else if (shippingMethod === "punto") {
    shippingText = "Recojo en Punto de Entrega";
  } else if (shippingMethod === "nacional") {
    const agency = document.getElementById("ship-agency")?.value.trim();

    const city = document.getElementById("ship-city")?.value.trim();

    if (!agency || !city) {
      alert(
        currentLang === "en"
          ? "Please complete the transport company and destination city."
          : "Completa la empresa de transporte y la ciudad de destino.",
      );

      return;
    }

    shippingText = `Encomienda Nacional (${agency} hacia ${city})`;
  }

  let totalAmount = 0;

  let itemsListText = "";

  cart.forEach((item) => {
    totalAmount += Number(item.price);

    itemsListText += `- ${item.name} (Talla: ${item.size}) - ${item.price} Bs\n`;
  });

  const msg =
    `Hola QF studio! He realizado un pago por QR y deseo confirmar mi pedido.\n\n` +
    `*Comprobante Nro:* ${proofCode}\n\n` +
    `*Prendas seleccionadas:*\n${itemsListText}\n` +
    `*Total:* ${totalAmount} Bs\n` +
    `*Modalidad de Envío:* ${shippingText}\n\n` +
    `Quedo pendiente de la confirmación del pago.`;

  const waUrl = `https://wa.me/${ADMIN_PHONE}?text=${encodeURIComponent(msg)}`;

  window.open(waUrl, "_blank", "noopener,noreferrer");

  alert(
    currentLang === "en"
      ? "Your order is ready. Send the WhatsApp message to confirm your payment."
      : "Tu pedido está preparado. Envía el mensaje de WhatsApp para confirmar tu pago.",
  );
}

// ==========================================
// ABRIR Y CERRAR ASISTENTE VIRTUAL
// ==========================================

function toggleAI() {
  const widget = document.getElementById("ai-widget");

  if (widget) {
    widget.classList.toggle("hidden");
  }
}

// ==========================================
// ASISTENTE VIRTUAL
// ==========================================

function sendAIChatMessage() {
  const inputEl = document.getElementById("ai-chat-input");

  const chatBody = document.getElementById("ai-chat-body");

  if (!inputEl || !chatBody) return;

  const text = inputEl.value.trim().toLowerCase();

  if (!text) return;

  const userMessage = document.createElement("div");

  userMessage.style.cssText =
    "background:#E5E5E5;" +
    "padding:8px 12px;" +
    "border-radius:8px;" +
    "font-size:12px;" +
    "color:#111;" +
    "align-self:flex-end;" +
    "max-width:85%;";

  userMessage.textContent = inputEl.value;

  chatBody.appendChild(userMessage);

  inputEl.value = "";

  chatBody.scrollTop = chatBody.scrollHeight;

  setTimeout(() => {
    const colorKeywords = [
      "color",
      "colour",
      "plomo",
      "gris",
      "blanco",

      "negro",
      "azul",
      "rojo",
      "verde",
      "amarillo",

      "rosado",
      "black",
      "white",
      "blue",
      "red",

      "green",
      "yellow",
      "pink",
      "gray",
      "grey",
    ];

    const asksForColor = colorKeywords.some((color) => text.includes(color));

    if (asksForColor) {
      const colorMsg =
        currentLang === "en"
          ? "At the moment I cannot detect specific garment colors, but I can help you search by size, category or model."
          : "Por el momento no puedo detectar colores específicos en las prendas, pero puedo ayudarte a buscar por talla, categoría o modelo.";

      const message = document.createElement("div");

      message.style.cssText =
        "background:#F4F4F4;" +
        "padding:10px 12px;" +
        "border-radius:8px;" +
        "font-size:12px;" +
        "color:#111;" +
        "align-self:flex-start;" +
        "max-width:90%;" +
        "border:1px solid var(--border-light);";

      message.textContent = colorMsg;

      chatBody.appendChild(message);
    } else {
      const normalizedText = text

        .replace(/\bwomen\b/g, "mujer")

        .replace(/\bmen\b/g, "hombre")

        .replace(/\bfootwear\b/g, "calzado")

        .replace(/\bsneakers\b/g, "tenis")

        .replace(/\bt-shirts?\b/g, "polera")

        .replace(/\bhoodies?\b/g, "polerón")

        .replace(/\bsweatshirts?\b/g, "chompa")

        .replace(/\bsize\b/g, "talla")

        .replace(/\bmodel\b/g, "modelo");

      const sizeMatch = normalizedText.match(
        /\btalla\s+(xxxl|xxl|xl|xs|s|m|l|\d{2,3})\b/i,
      );

      const modelMatch = normalizedText.match(/\bmodelo\s+(\d{1,2})\b/i);

      const requestedGender = ["hombre", "mujer"].find((gender) =>
        normalizedText.includes(gender),
      );

      let requestedCategory = null;

      if (/poler[oó]n|chompa|hoodie|sweatshirt/.test(normalizedText)) {
        requestedCategory = "polerones";
      } else if (/polera|camiseta|t-shirt/.test(normalizedText)) {
        requestedCategory = "polera";
      } else if (
        /pantal[oó]n|pantalones|jeans|pants|trousers/.test(normalizedText)
      ) {
        requestedCategory = "pantalones";
      } else if (
        /zapatilla|calzado|tenis|sneaker|footwear/.test(normalizedText)
      ) {
        requestedCategory = "zapatillas";
      }

      const requestedTag = ["casual", "vintage", "formal"].find((tag) =>
        normalizedText.includes(tag),
      );

      const hasCriteria = Boolean(
        sizeMatch ||
        modelMatch ||
        requestedCategory ||
        requestedGender ||
        requestedTag,
      );

      const found = products.filter((p) => {
        if (p.status !== "available") return false;

        if (!hasCriteria) return false;

        if (sizeMatch && p.size.toLowerCase() !== sizeMatch[1].toLowerCase())
          return false;

        if (requestedCategory && p.category !== requestedCategory) return false;

        if (requestedGender && p.gender !== requestedGender) return false;

        if (requestedTag && p.tag !== requestedTag) return false;

        if (modelMatch) {
          const productModel = p.name.match(/Modelo\s+(\d+)/i);

          if (
            !productModel ||
            Number(productModel[1]) !== Number(modelMatch[1])
          )
            return false;
        }

        return true;
      });

      if (found.length > 0) {
        const match = found[0];

        const yesText =
          currentLang === "en"
            ? "Yes, it is available! I recommend this unique piece:"
            : "¡Sí tenemos disponibilidad! Te recomiendo esta pieza única:";

        const btnAddText =
          currentLang === "en" ? "Add to Cart" : "Añadir al Carrito";

        const sizeText = currentLang === "en" ? "Size" : "Talla";

        const response = document.createElement("div");

        response.style.cssText =
          "background:#F4F4F4;" +
          "padding:10px;" +
          "border-radius:8px;" +
          "font-size:12px;" +
          "color:#111;" +
          "align-self:flex-start;" +
          "max-width:90%;" +
          "border:1px solid var(--border-light);";

        response.innerHTML = `

                    ${yesText}<br>

                    <div style="display:flex;gap:8px;align-items:center;margin-top:6px;cursor:pointer;"
                        onclick="openProductDetail(${match.id})">

                        <img src="${match.img}"
                            alt="${translateProductName(match)}"
                            style="width:40px;height:40px;object-fit:cover;border-radius:4px;">

                        <div>

                            <strong>

                                ${translateProductName(match)}

                            </strong>

                            <br>

                            <span style="color:#b05878;">

                                ${sizeText}: ${match.size} • ${formatPrice(match.price)}

                            </span>

                        </div>

                    </div>

                    <button class="btn-primary full-width"
                        style="margin-top:8px;padding:4px;font-size:11px;"
                        onclick="addToCart(${match.id})">

                        ${btnAddText}

                    </button>

                `;

        chatBody.appendChild(response);
      } else {
        const notFoundText =
          currentLang === "en"
            ? 'No exact piece found. Try searching for "size M", "men" or "model 01".'
            : 'No encontré una pieza exacta. Prueba buscando "talla M", "hombre" o "modelo 01".';

        const response = document.createElement("div");

        response.style.cssText =
          "background:#F4F4F4;" +
          "padding:8px 12px;" +
          "border-radius:8px;" +
          "font-size:12px;" +
          "color:#111;" +
          "align-self:flex-start;" +
          "border:1px solid var(--border-light);";

        response.textContent = notFoundText;

        chatBody.appendChild(response);
      }
    }

    chatBody.scrollTop = chatBody.scrollHeight;
  }, 500);
}

// ==========================================
// REGISTRO DE USUARIO
// ==========================================

function handleLogin(e) {
  e.preventDefault();

  const username = document.getElementById("register-username").value.trim();
  const contact = document.getElementById("login-email").value.trim();

  const registerMsg =
    currentLang === "en"
      ? `Welcome, ${username}! Account registered with ${contact}. This is a demo registration.`
      : `¡Bienvenida/o, ${username}! Cuenta registrada con ${contact}. Este es un registro de demostración.`;

  alert(registerMsg);

  closeModal("login-modal");
}

// ==========================================
// ABRIR MODAL CON ANIMACIÓN
// ==========================================

function openModal(id) {
  const modal = document.getElementById(id);

  if (!modal) return;

  clearTimeout(modal.closeTimer);

  modal.classList.remove("modal-closing");

  modal.classList.remove("hidden");

  // Compatible con la animación anterior
  void modal.offsetWidth;

  modal.classList.add("modal-active");

  document.body.classList.add("modal-open");
}

// ==========================================
// CERRAR MODAL CON ANIMACIÓN
// ==========================================

function closeModal(id) {
  const modal = document.getElementById(id);

  if (
    !modal ||
    modal.classList.contains("hidden") ||
    modal.classList.contains("modal-closing")
  )
    return;

  clearTimeout(modal.closeTimer);

  modal.classList.remove("modal-active");

  modal.classList.add("modal-closing");

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  modal.closeTimer = setTimeout(
    () => {
      modal.classList.add("hidden");

      modal.classList.remove("modal-closing");

      if (id === "product-modal") {
        currentProductId = null;
      }

      if (!document.querySelector(".modal:not(.hidden)")) {
        document.body.classList.remove("modal-open");
      }
    },
    reduceMotion ? 0 : 400,
  );
}

// ==========================================
// CERRAR MODAL AL PULSAR FUERA
// ==========================================

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("modal")) {
    closeModal(event.target.id);
  }
});

// ==========================================
// CERRAR MODAL CON TECLA ESC
// ==========================================

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal:not(.hidden)").forEach((modal) => {
      closeModal(modal.id);
    });
  }
});
// ==========================================
// ANIMACIÓN DEL FONDO AL HACER SCROLL
// ==========================================

function initScrollBackground() {
  const catalog = document.querySelector(".catalog-section");

  if (!catalog) return;

  const transitionDistance = 500;

  let ticking = false;

  function updateBackground() {
    const catalogTop = catalog.getBoundingClientRect().top;

    const scrollProgress = Math.max(
      0,
      Math.min(1, -catalogTop / transitionDistance),
    );

    catalog.style.setProperty("--yin-opacity", scrollProgress.toFixed(3));

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateBackground);
        ticking = true;
      }
    },
    { passive: true },
  );

  window.addEventListener("resize", updateBackground);

  updateBackground();
}

document.addEventListener("DOMContentLoaded", initScrollBackground);
