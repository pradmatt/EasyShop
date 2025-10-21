// Global variables
let products = [];
let categories = [];
let cart = [];
let filteredProducts = [];
let currentUser = null;
let selectedShipping = 5;
let selectedCountry = "AZ";

// Tax rates by country (vergi dərəcələri)
const taxRates = {
  AZ: 18, // Azərbaycan
  TR: 20, // Türkiyə
  GE: 18, // Gürcüstan
  RU: 20, // Rusiya
  US: 8, // ABŞ
  DE: 19, // Almaniya
  UK: 20, // Böyük Britaniya
};

// Shipping costs by country and type (kargo haqqları)
const shippingCosts = {
  AZ: { standard: 5, express: 15, overnight: 25 },
  TR: { standard: 20, express: 40, overnight: 60 },
  GE: { standard: 15, express: 30, overnight: 50 },
  RU: { standard: 25, express: 50, overnight: 80 },
  US: { standard: 30, express: 60, overnight: 100 },
  DE: { standard: 25, express: 50, overnight: 80 },
  UK: { standard: 25, express: 50, overnight: 80 },
};

// Category data (15+ kateqoriya)
const categoryData = [
  { name: "Elektronika", icon: "fa-laptop", count: 0, color: "#667eea" },
  { name: "Geyim", icon: "fa-tshirt", count: 0, color: "#ff6b6b" },
  { name: "Ev Əşyaları", icon: "fa-home", count: 0, color: "#4ecdc4" },
  { name: "Kitablar", icon: "fa-book", count: 0, color: "#a55eea" },
  { name: "İdman", icon: "fa-dumbbell", count: 0, color: "#f0932b" },
  { name: "Kosmetika", icon: "fa-gem", count: 0, color: "#eb4d4b" },
  { name: "Avtomobil", icon: "fa-car", count: 0, color: "#6c5ce7" },
  { name: "Mətbəx", icon: "fa-utensils", count: 0, color: "#00b894" },
  { name: "Ayaqqabı", icon: "fa-shoe-prints", count: 0, color: "#fdcb6e" },
  { name: "Aksesuarlar", icon: "fa-gift", count: 0, color: "#e17055" },
  { name: "Oyun", icon: "fa-gamepad", count: 0, color: "#74b9ff" },
  { name: "Səyahət", icon: "fa-plane", count: 0, color: "#0984e3" },
  { name: "Sağlamlıq", icon: "fa-heartbeat", count: 0, color: "#00cec9" },
  { name: "Ofis", icon: "fa-briefcase", count: 0, color: "#fd79a8" },
  { name: "Uşaq", icon: "fa-baby", count: 0, color: "#ffeaa7" },
];

// Base products for generation (əsas məhsul şablonları)
const baseProducts = {
  Elektronika: [
    {
      title: "iPhone 15 Pro",
      desc: "Son model Apple smartfonu",
      basePrice: 2500,
      icon: "fa-mobile-alt",
    },
    {
      title: "MacBook Air M3",
      desc: "Güclü və yüngül noutbuk",
      basePrice: 3200,
      icon: "fa-laptop",
    },
    {
      title: 'Samsung QLED TV 55"',
      desc: "4K Ultra HD Smart TV",
      basePrice: 1800,
      icon: "fa-tv",
    },
    {
      title: "iPad Pro",
      desc: "Professional planşet",
      basePrice: 2200,
      icon: "fa-tablet-alt",
    },
    {
      title: "AirPods Pro",
      desc: "Simsiz qulaqlıq",
      basePrice: 650,
      icon: "fa-headphones",
    },
    {
      title: "Apple Watch Series 9",
      desc: "Smart saat",
      basePrice: 890,
      icon: "fa-clock",
    },
    {
      title: "Sony PlayStation 5",
      desc: "Oyun konsolu",
      basePrice: 1200,
      icon: "fa-gamepad",
    },
    {
      title: "Canon EOS R5",
      desc: "Professional kamera",
      basePrice: 4500,
      icon: "fa-camera",
    },
  ],
  Geyim: [
    {
      title: "Nike Air Force 1",
      desc: "Klassik idman ayaqqabısı",
      basePrice: 180,
      icon: "fa-running",
    },
    {
      title: "Adidas Hoodie",
      desc: "Rahat kapüşonlu svitşört",
      basePrice: 120,
      icon: "fa-tshirt",
    },
    {
      title: "Levi's 501 Jeans",
      desc: "Klassik kot şalvar",
      basePrice: 150,
      icon: "fa-tshirt",
    },
    {
      title: "North Face Jacket",
      desc: "Qış geyimi",
      basePrice: 350,
      icon: "fa-tshirt",
    },
    {
      title: "Champion T-Shirt",
      desc: "İdman köynəyi",
      basePrice: 45,
      icon: "fa-tshirt",
    },
    {
      title: "Puma Sweatpants",
      desc: "İdman şalvarı",
      basePrice: 80,
      icon: "fa-running",
    },
  ],
  "Ev Əşyaları": [
    {
      title: "IKEA Sofa",
      desc: "Rahat oturma dəsti",
      basePrice: 1200,
      icon: "fa-couch",
    },
    {
      title: "Samsung Refrigerator",
      desc: "Ağıllı soyuducu",
      basePrice: 2800,
      icon: "fa-snowflake",
    },
    {
      title: "Dyson Vacuum",
      desc: "Güclü tozsoran",
      basePrice: 450,
      icon: "fa-broom",
    },
    {
      title: "Philips LED Lamp",
      desc: "Smart işıqlandırma",
      basePrice: 85,
      icon: "fa-lightbulb",
    },
    {
      title: "Xiaomi Air Purifier",
      desc: "Hava təmizləyicisi",
      basePrice: 280,
      icon: "fa-wind",
    },
    {
      title: "Robot Vacuum",
      desc: "Avtomatik tozsoran",
      basePrice: 650,
      icon: "fa-robot",
    },
  ],
  Kitablar: [
    {
      title: "JavaScript Complete Guide",
      desc: "Proqramlaşdırma kitabı",
      basePrice: 45,
      icon: "fa-book",
    },
    {
      title: "Design Patterns",
      desc: "Software dizayn kitabı",
      basePrice: 65,
      icon: "fa-book-open",
    },
    {
      title: "Business Strategy",
      desc: "Biznes planlaşdırması",
      basePrice: 35,
      icon: "fa-briefcase",
    },
    {
      title: "Digital Marketing",
      desc: "Rəqəmsal marketinq",
      basePrice: 40,
      icon: "fa-chart-line",
    },
    {
      title: "Data Science Handbook",
      desc: "Məlumat analitikası",
      basePrice: 55,
      icon: "fa-database",
    },
  ],
  İdman: [
    {
      title: "Professional Dumbbell Set",
      desc: "Ağırlıq dəsti",
      basePrice: 320,
      icon: "fa-dumbbell",
    },
    {
      title: "Yoga Mat Premium",
      desc: "Yoga döşəkçəsi",
      basePrice: 85,
      icon: "fa-running",
    },
    {
      title: "Treadmill Pro",
      desc: "Koşu bantı",
      basePrice: 1800,
      icon: "fa-running",
    },
    {
      title: "Protein Powder",
      desc: "İdman qidası",
      basePrice: 65,
      icon: "fa-dumbbell",
    },
    {
      title: "Fitness Tracker",
      desc: "Fəaliyyət izləyicisi",
      basePrice: 180,
      icon: "fa-heartbeat",
    },
  ],
  Kosmetika: [
    {
      title: "MAC Lipstick Collection",
      desc: "Dodaq boyası dəsti",
      basePrice: 120,
      icon: "fa-gem",
    },
    {
      title: "Chanel Perfume",
      desc: "Lüks ətir",
      basePrice: 180,
      icon: "fa-spray-can",
    },
    {
      title: "L'Oreal Face Cream",
      desc: "Üz kremi",
      basePrice: 45,
      icon: "fa-gem",
    },
    {
      title: "Urban Decay Palette",
      desc: "Göz kölgəsi paleti",
      basePrice: 95,
      icon: "fa-palette",
    },
  ],
  Avtomobil: [
    {
      title: "Michelin Tire Set",
      desc: "Premium təkər dəsti",
      basePrice: 650,
      icon: "fa-car",
    },
    {
      title: "Car GPS Navigator",
      desc: "Avtomobil naviqasiyası",
      basePrice: 280,
      icon: "fa-map",
    },
    {
      title: "Dash Camera 4K",
      desc: "Avtomobil kamerası",
      basePrice: 180,
      icon: "fa-video",
    },
    {
      title: "Car Air Freshener",
      desc: "Avtomobil ətirləyicisi",
      basePrice: 25,
      icon: "fa-leaf",
    },
  ],
  Mətbəx: [
    {
      title: "KitchenAid Mixer",
      desc: "Professional qarışdırıcı",
      basePrice: 450,
      icon: "fa-utensils",
    },
    {
      title: "Nespresso Machine",
      desc: "Kofe makinası",
      basePrice: 280,
      icon: "fa-coffee",
    },
    {
      title: "Air Fryer Deluxe",
      desc: "Hava ilə bişirmə",
      basePrice: 180,
      icon: "fa-utensils",
    },
    {
      title: "Ceramic Knife Set",
      desc: "Keramik bıçaq dəsti",
      basePrice: 120,
      icon: "fa-cut",
    },
  ],
  Ayaqqabı: [
    {
      title: "Nike Jordan 1",
      desc: "İkonik basketbol ayaqqabısı",
      basePrice: 220,
      icon: "fa-shoe-prints",
    },
    {
      title: "Adidas Ultraboost",
      desc: "Koşu ayaqqabısı",
      basePrice: 190,
      icon: "fa-running",
    },
    {
      title: "Dr. Martens Boots",
      desc: "Klassik bot",
      basePrice: 180,
      icon: "fa-shoe-prints",
    },
    {
      title: "Converse All Star",
      desc: "Klassik krossovka",
      basePrice: 85,
      icon: "fa-shoe-prints",
    },
  ],
  Aksesuarlar: [
    {
      title: "Rolex Submariner",
      desc: "Lüks qol saatı",
      basePrice: 8500,
      icon: "fa-clock",
    },
    {
      title: "Ray-Ban Sunglasses",
      desc: "Designer eynək",
      basePrice: 180,
      icon: "fa-glasses",
    },
    {
      title: "Leather Wallet",
      desc: "Dəri pul kisəsi",
      basePrice: 85,
      icon: "fa-wallet",
    },
    {
      title: "Gold Necklace",
      desc: "Qızıl boyunbağı",
      basePrice: 450,
      icon: "fa-gem",
    },
  ],
  Oyun: [
    {
      title: "Gaming Keyboard RGB",
      desc: "Oyun klaviaturası",
      basePrice: 120,
      icon: "fa-keyboard",
    },
    {
      title: "Gaming Mouse Pro",
      desc: "Professional oyun siçanı",
      basePrice: 80,
      icon: "fa-mouse",
    },
    {
      title: "Gaming Headset",
      desc: "Oyun qulaqlığı",
      basePrice: 150,
      icon: "fa-headphones",
    },
    {
      title: "Gaming Chair",
      desc: "Oyun oturacağı",
      basePrice: 350,
      icon: "fa-chair",
    },
  ],
  Səyahət: [
    {
      title: "Samsonite Suitcase",
      desc: "Premium çamadan",
      basePrice: 280,
      icon: "fa-suitcase",
    },
    {
      title: "Travel Backpack",
      desc: "Səyahət çantası",
      basePrice: 120,
      icon: "fa-backpack",
    },
    {
      title: "Power Bank 20000mAh",
      desc: "Portativ batareya",
      basePrice: 65,
      icon: "fa-battery-full",
    },
    {
      title: "Travel Pillow",
      desc: "Səyahət yastığı",
      basePrice: 35,
      icon: "fa-plane",
    },
  ],
  Sağlamlıq: [
    {
      title: "Blood Pressure Monitor",
      desc: "Qan təzyiqi ölçən",
      basePrice: 85,
      icon: "fa-heartbeat",
    },
    {
      title: "Digital Thermometer",
      desc: "Rəqəmsal termometr",
      basePrice: 25,
      icon: "fa-thermometer",
    },
    {
      title: "Vitamin D Supplement",
      desc: "Vitamin əlavəsi",
      basePrice: 35,
      icon: "fa-pills",
    },
    {
      title: "Massage Gun",
      desc: "Masaj cihazı",
      basePrice: 180,
      icon: "fa-hand-paper",
    },
  ],
  Ofis: [
    {
      title: "Herman Miller Chair",
      desc: "Ergonomik ofis kreslosu",
      basePrice: 850,
      icon: "fa-chair",
    },
    {
      title: "Standing Desk",
      desc: "Ayaqüstü iş masası",
      basePrice: 450,
      icon: "fa-desk",
    },
    {
      title: 'Monitor 4K 27"',
      desc: "Professional monitor",
      basePrice: 650,
      icon: "fa-desktop",
    },
    {
      title: "Wireless Printer",
      desc: "Simsiz printer",
      basePrice: 180,
      icon: "fa-print",
    },
  ],
  Uşaq: [
    {
      title: "LEGO Creator Set",
      desc: "Konstruktor dəsti",
      basePrice: 85,
      icon: "fa-cubes",
    },
    {
      title: "Baby Stroller",
      desc: "Uşaq arabası",
      basePrice: 350,
      icon: "fa-baby-carriage",
    },
    {
      title: "Educational Tablet",
      desc: "Təhsil planşeti",
      basePrice: 180,
      icon: "fa-tablet",
    },
    {
      title: "Toy Robot",
      desc: "Oyuncaq robot",
      basePrice: 65,
      icon: "fa-robot",
    },
  ],
};

// Generate 200+ products
function generateProducts() {
  products = [];
  let productId = 1;

  // Her kateqoriya üçün məhsullar generasiya et
  categoryData.forEach((category) => {
    const categoryProducts = baseProducts[category.name] || [];
    const targetCount = Math.floor(Math.random() * 15) + 10; // 10-25 məhsul hər kateqoriyada

    for (let i = 0; i < targetCount; i++) {
      const baseProduct = categoryProducts[i % categoryProducts.length] || {
        title: `${category.name} Məhsul ${i + 1}`,
        desc: `${category.name} üçün keyfiyyətli məhsul`,
        basePrice: Math.floor(Math.random() * 500) + 20,
        icon: category.icon,
      };

      const product = {
        id: productId++,
        title:
          i === 0
            ? baseProduct.title
            : `${baseProduct.title} ${
                i > categoryProducts.length - 1 ? "Plus" : ""
              }`,
        description: baseProduct.desc,
        price: baseProduct.basePrice + Math.floor(Math.random() * 200) - 100, // Qiymət varyasiyası
        category: category.name,
        icon: baseProduct.icon,
        popularity: Math.floor(Math.random() * 100) + 1,
        inStock: Math.random() > 0.1, // 90% məhsul stokda
        discount: Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 5 : 0, // 30% məhsulda endirim
      };

      // Qiyməti minimum 10₼ saxla
      if (product.price < 10) product.price = 10;

      products.push(product);
    }

    // Kateqoriyadakı məhsul sayını yenilə
    category.count = products.filter(
      (p) => p.category === category.name
    ).length;
  });

  // Filtrlənmiş məhsulları yenilə
  filteredProducts = [...products];

  console.log(
    `Generated ${products.length} products across ${categoryData.length} categories`
  );
}

// Initialize application
function initApp() {
  showLoading(true);

  try {
    generateProducts();
    loadCartFromStorage();
    setupEventListeners();
    renderCategories();
    renderProducts();
    updateCartUI();
    setupCategoryFilter();

    // Google Sign-In initialize
    initializeGoogleSignIn();

    // Header scroll effect
    setupHeaderScrollEffect();

    showLoading(false);
    showNotification("MegaShop yükləndi! 🎉", "success");
  } catch (error) {
    console.error("App initialization error:", error);
    showLoading(false);
    showNotification("Xəta baş verdi! Səhifəni yeniləyin.", "error");
  }
}

// Setup event listeners
function setupEventListeners() {
  // Search input
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        searchProducts();
      }
    });

    searchInput.addEventListener("input", function () {
      if (this.value === "") {
        renderProducts();
      }
    });
  }

  // Close modals when clicking outside
  window.addEventListener("click", function (e) {
    if (e.target.classList.contains("modal")) {
      closeAllModals();
    }
  });

  // Escape key to close modals
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllModals();
    }
  });

  // Shipping radio buttons
  document.querySelectorAll('input[name="shipping"]').forEach((radio) => {
    radio.addEventListener("change", updateShipping);
  });

  // Country select
  const countrySelect = document.getElementById("countrySelect");
  if (countrySelect) {
    countrySelect.addEventListener("change", updateCountry);
  }

  // Checkout form
  const checkoutForm = document.getElementById("checkoutForm");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", handleCheckoutSubmit);
  }
}

// Header scroll effect
function setupHeaderScrollEffect() {
  window.addEventListener("scroll", function () {
    const header = document.querySelector(".header");
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

// Setup category filter dropdown
function setupCategoryFilter() {
  const categoryFilter = document.getElementById("categoryFilter");
  if (categoryFilter) {
    // Add categories to filter dropdown
    categoryData.forEach((category) => {
      const option = document.createElement("option");
      option.value = category.name;
      option.textContent = `${category.name} (${category.count})`;
      categoryFilter.appendChild(option);
    });
  }
}

// Google Sign-In initialization
function initializeGoogleSignIn() {
  const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID_HERE"; // Dəyişdirin!

  if (typeof google !== "undefined" && google.accounts) {
    google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: handleCredentialResponse,
    });
  } else {
    console.warn("Google Sign-In API not loaded");
  }
}

// Google OAuth callback
function handleCredentialResponse(response) {
  try {
    // JWT token-i decode et
    const payload = JSON.parse(
      atob(
        response.credential.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
      )
    );

    currentUser = {
      id: payload.sub,
      name: payload.name,
      email: payload.email,
      picture: payload.picture,
    };

    showUserInfo();
    closeLoginModal();
    showNotification(`Xoş gəldiniz, ${currentUser.name}! 👋`, "success");

    console.log("User logged in:", currentUser);
  } catch (error) {
    console.error("Login error:", error);
    showNotification("Giriş zamanı xəta baş verdi!", "error");
  }
}

// Show user info in header
function showUserInfo() {
  const loginBtn = document.getElementById("loginBtn");
  const userInfo = document.getElementById("userInfo");

  if (loginBtn && userInfo && currentUser) {
    loginBtn.style.display = "none";
    userInfo.style.display = "flex";

    document.getElementById("userName").textContent = currentUser.name;
    document.getElementById("userEmail").textContent = currentUser.email;
    document.getElementById("userPicture").src = currentUser.picture;
  }
}

// Logout function
function handleLogout() {
  currentUser = null;

  const loginBtn = document.getElementById("loginBtn");
  const userInfo = document.getElementById("userInfo");

  if (loginBtn && userInfo) {
    loginBtn.style.display = "flex";
    userInfo.style.display = "none";
  }

  showNotification("Uğurla çıxış etdiniz! 👋", "success");
}

// Render categories
function renderCategories() {
  const categoryGrid = document.getElementById("categoryGrid");
  if (!categoryGrid) return;

  categoryGrid.innerHTML = "";

  categoryData.forEach((category, index) => {
    const categoryCard = document.createElement("div");
    categoryCard.className = "category-card";
    categoryCard.style.animationDelay = `${index * 0.1}s`;
    categoryCard.onclick = () => filterByCategory(category.name);

    categoryCard.innerHTML = `
            <i class="fas ${category.icon}" style="color: ${category.color};"></i>
            <h3>${category.name}</h3>
            <p>${category.count} məhsul</p>
            <div class="category-count">${category.count}</div>
        `;

    categoryGrid.appendChild(categoryCard);
  });
}

let currentPage = 1;
const itemsPerPage = 12; // Number of products per page

// Calculate total pages
function calculateTotalPages(totalItems) {
  return Math.ceil(totalItems / itemsPerPage);
}

// Get products for current page
function getCurrentPageProducts(products) {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return products.slice(startIndex, endIndex);
}

// Render pagination controls
function renderPaginationControls(totalItems) {
  const paginationControls = document.getElementById("paginationControls");
  if (!paginationControls) return;

  const totalPages = calculateTotalPages(totalItems);

  paginationControls.innerHTML = "";

  // No need for pagination if there's only one page
  if (totalPages <= 1) {
    paginationControls.style.display = "none";
    return;
  }

  paginationControls.style.display = "flex";

  // Previous button
  const prevBtn = document.createElement("button");
  prevBtn.className = "pagination-btn prev";
  prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderProducts();
      scrollToTop();
    }
  };
  paginationControls.appendChild(prevBtn);

  // Page buttons
  const maxVisiblePages = 5; // Maximum number of page buttons to show

  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  // Adjust start page if we're near the end
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  // First page button if not starting from page 1
  if (startPage > 1) {
    const firstBtn = document.createElement("button");
    firstBtn.className = "pagination-btn";
    firstBtn.textContent = "1";
    firstBtn.onclick = () => {
      currentPage = 1;
      renderProducts();
      scrollToTop();
    };
    paginationControls.appendChild(firstBtn);

    // Ellipsis if there's a gap
    if (startPage > 2) {
      const ellipsis = document.createElement("span");
      ellipsis.className = "pagination-ellipsis";
      ellipsis.textContent = "...";
      paginationControls.appendChild(ellipsis);
    }
  }

  // Page number buttons
  for (let i = startPage; i <= endPage; i++) {
    const pageBtn = document.createElement("button");
    pageBtn.className = "pagination-btn" + (i === currentPage ? " active" : "");
    pageBtn.textContent = i;
    pageBtn.onclick = () => {
      currentPage = i;
      renderProducts();
      scrollToTop();
    };
    paginationControls.appendChild(pageBtn);
  }

  // Last page button if not ending at the last page
  if (endPage < totalPages) {
    // Ellipsis if there's a gap
    if (endPage < totalPages - 1) {
      const ellipsis = document.createElement("span");
      ellipsis.className = "pagination-ellipsis";
      ellipsis.textContent = "...";
      paginationControls.appendChild(ellipsis);
    }

    const lastBtn = document.createElement("button");
    lastBtn.className = "pagination-btn";
    lastBtn.textContent = totalPages;
    lastBtn.onclick = () => {
      currentPage = totalPages;
      renderProducts();
      scrollToTop();
    };
    paginationControls.appendChild(lastBtn);
  }

  // Next button
  const nextBtn = document.createElement("button");
  nextBtn.className = "pagination-btn next";
  nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderProducts();
      scrollToTop();
    }
  };
  paginationControls.appendChild(nextBtn);
}

function scrollToTop() {
  document
    .querySelector(".products-container")
    .scrollIntoView({ behavior: "smooth" });
}

// Render products
function renderProducts(productsToShow = filteredProducts) {
  const productGrid = document.getElementById("productGrid");
  if (!productGrid) return;

  productGrid.innerHTML = "";

  if (productsToShow.length === 0) {
    productGrid.innerHTML = `
            <div class="no-products" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <h3>Heç bir məhsul tapılmadı</h3>
                <p>Axtarış kriteriyanızı dəyişdirməyi cəhd edin</p>
            </div>
        `;
    renderPaginationControls(0);
    return;
  }

  // Get products for current page
  const paginatedProducts = getCurrentPageProducts(productsToShow);

  paginatedProducts.forEach((product, index) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";
    productCard.style.animationDelay = `${index * 0.05}s`;
    productCard.onclick = () => showProductModal(product);

    const badge =
      product.popularity > 80
        ? '<div class="product-badge">Populyar</div>'
        : product.discount > 0
        ? `<div class="product-badge">-${product.discount}%</div>`
        : "";

    const originalPrice =
      product.discount > 0
        ? `<span style="text-decoration: line-through; color: #999; font-size: 1rem; margin-right: 0.5rem;">${Math.floor(
            product.price / (1 - product.discount / 100)
          )}₼</span>`
        : "";

    const stockStatus = !product.inStock
      ? '<div class="out-of-stock" style="color: #ff4757; font-size: 0.9rem; margin-bottom: 0.5rem;">Stokda yoxdur</div>'
      : "";

    productCard.innerHTML = `
            <div class="product-image">
                <i class="fas ${product.icon}"></i>
                ${badge}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                ${stockStatus}
                <div class="product-price">
                    ${originalPrice}${product.price}₼
                </div>
                <div class="product-meta" style="display: flex; justify-content: space-between; margin-bottom: 1rem; font-size: 0.8rem; color: #666;">
                    <span><i class="fas fa-star"></i> ${
                      product.popularity
                    }%</span>
                    <span><i class="fas fa-tag"></i> ${product.category}</span>
                </div>
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${
                  product.id
                })" ${!product.inStock ? "disabled" : ""}>
                    <i class="fas fa-cart-plus"></i> 
                    ${product.inStock ? "Səbətə əlavə et" : "Stokda yoxdur"}
                </button>
            </div>
        `;

    productGrid.appendChild(productCard);
  });

  // Render pagination controls
  renderPaginationControls(productsToShow.length);
}

// Search products
function searchProducts() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  const searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm === "") {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter(
      (product) =>
        product.title.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
  }

  renderProducts();

  // Show search results info
  if (searchTerm !== "") {
    showNotification(
      `${filteredProducts.length} məhsul tapıldı: "${searchTerm}"`,
      "success"
    );
  }
}

// Filter by category
function filterByCategory(categoryName) {
  if (categoryName === "all") {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter(
      (product) => product.category === categoryName
    );
  }

  renderProducts();

  // Update filter dropdown
  const categoryFilter = document.getElementById("categoryFilter");
  if (categoryFilter) {
    categoryFilter.value = categoryName;
  }

  // Scroll to products
  scrollToProducts();

  showNotification(
    `${filteredProducts.length} məhsul göstərilir: ${categoryName}`,
    "success"
  );
}

// Filter by price range
function filterByPrice(priceRange) {
  let filtered = [...products];

  if (priceRange !== "all") {
    if (priceRange === "1000+") {
      filtered = products.filter((p) => p.price >= 1000);
    } else {
      const [min, max] = priceRange.split("-").map(Number);
      filtered = products.filter((p) => p.price >= min && p.price <= max);
    }
  }

  filteredProducts = filtered;
  renderProducts();

  showNotification(
    `${filteredProducts.length} məhsul göstərilir (${priceRange})`,
    "success"
  );
}

// Sort products
function sortProducts(sortBy) {
  let sorted = [...filteredProducts];

  switch (sortBy) {
    case "name":
      sorted.sort((a, b) => a.title.localeCompare(b.title, "az"));
      break;
    case "price-low":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "popular":
      sorted.sort((a, b) => b.popularity - a.popularity);
      break;
    default:
      return;
  }

  filteredProducts = sorted;
  renderProducts();

  const sortLabels = {
    name: "ada görə",
    "price-low": "qiymət (az-çox)",
    "price-high": "qiymət (çox-az)",
    popular: "populyarlıq",
  };

  showNotification(`Məhsullar ${sortLabels[sortBy]} sıralandı`, "success");
}

// Cart functions
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) {
    showNotification("Məhsul tapılmadı!", "error");
    return;
  }

  if (!product.inStock) {
    showNotification("Bu məhsul stokda yoxdur!", "error");
    return;
  }

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
    showNotification(
      `${product.title} miqdarı artırıldı! (${existingItem.quantity})`,
      "success"
    );
  } else {
    cart.push({ ...product, quantity: 1 });
    showNotification(`${product.title} səbətə əlavə edildi! 🛒`, "success");
  }

  saveCartToStorage();
  updateCartUI();

  // Add to cart animation
  animateAddToCart();
}

// Remove from cart
function removeFromCart(productId) {
  const product = cart.find((item) => item.id === productId);
  if (product) {
    cart = cart.filter((item) => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
    renderCartItems();
    showNotification(`${product.title} səbətdən silindi!`, "success");
  }
}

// Update quantity
function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);

  if (!item) return;

  const newQuantity = item.quantity + change;

  if (newQuantity <= 0) {
    removeFromCart(productId);
  } else if (newQuantity > 99) {
    showNotification("Maksimum miqdar 99-dur!", "warning");
  } else {
    item.quantity = newQuantity;
    saveCartToStorage();
    updateCartUI();
    renderCartItems();
  }
}

// Update cart UI
function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Update cart count
  const cartCount = document.getElementById("cartCount");
  if (cartCount) {
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? "flex" : "none";
  }

  // Update cart total in header
  const cartHeaderTotal = document.getElementById("cartHeaderTotal");
  if (cartHeaderTotal) {
    cartHeaderTotal.textContent = `${subtotal.toFixed(0)}₼`;
  }

  // Update subtotal
  const subtotalElement = document.getElementById("subtotal");
  if (subtotalElement) {
    subtotalElement.textContent = `${subtotal.toFixed(0)}₼`;
  }

  // Update totals
  updateTotals();
}

// Render cart items
function renderCartItems() {
  const cartItemsContainer = document.getElementById("cartItems");
  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                <p>Səbətiniz boşdur 😊</p>
                <button onclick="toggleCart(); scrollToProducts();" class="cta-btn" style="margin-top: 1rem; font-size: 0.9rem; padding: 0.8rem 1.5rem;">
                    Alış-verişə başla
                </button>
            </div>
        `;
    return;
  }

  cart.forEach((item) => {
    const cartItemDiv = document.createElement("div");
    cartItemDiv.className = "cart-item";
    cartItemDiv.innerHTML = `
            <div class="cart-item-image">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price}₼</div>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, -1)" ${
      item.quantity <= 1
        ? 'title="Məhsulu silmək üçün 🗑️ düyməsini istifadə edin"'
        : ""
    }>
                        ${item.quantity <= 1 ? "🗑️" : "-"}
                    </button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${
                      item.id
                    })" title="Səbətdən sil">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <div class="item-total">${(item.price * item.quantity).toFixed(
                  0
                )}₼</div>
            </div>
        `;
    cartItemsContainer.appendChild(cartItemDiv);
  });
}

// Update shipping
function updateShipping() {
  const selectedRadio = document.querySelector(
    'input[name="shipping"]:checked'
  );
  if (selectedRadio) {
    selectedShipping = parseInt(selectedRadio.value);
    updateTotals();
  }
}

// Update country
function updateCountry() {
  const countrySelect = document.getElementById("countrySelect");
  if (!countrySelect) return;

  selectedCountry = countrySelect.value;

  // Update tax rate display
  const taxRate = taxRates[selectedCountry] || 18;
  const taxRateElement = document.getElementById("taxRate");
  if (taxRateElement) {
    taxRateElement.textContent = taxRate;
  }

  // Update shipping costs for selected country
  const shipping = shippingCosts[selectedCountry] || shippingCosts["AZ"];
  const shippingOptions = document.querySelectorAll('input[name="shipping"]');

  shippingOptions.forEach((option, index) => {
    const prices = [shipping.standard, shipping.express, shipping.overnight];
    option.value = prices[index];

    const label = option.nextElementSibling;
    if (label) {
      const texts = [
        `Standart (${prices[0]}₼) - 3-5 gün`,
        `Ekspress (${prices[1]}₼) - 1-2 gün`,
        `Bir gecəlik (${prices[2]}₼) - Sabah`,
      ];
      label.textContent = texts[index];
    }
  });

  // Reset to standard shipping
  if (shippingOptions[0]) {
    shippingOptions[0].checked = true;
    selectedShipping = shipping.standard;
  }

  updateTotals();

  const countryNames = {
    AZ: "Azərbaycan",
    TR: "Türkiyə",
    GE: "Gürcüstan",
    RU: "Rusiya",
    US: "ABŞ",
    DE: "Almaniya",
    UK: "Böyük Britaniya",
  };

  showNotification(
    `Çatdırılma ölkəsi: ${countryNames[selectedCountry] || selectedCountry}`,
    "success"
  );
}

// Update totals (vergi və kargo daxil)
function updateTotals() {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingCost = cart.length > 0 ? selectedShipping : 0;
  const taxRate = taxRates[selectedCountry] || 18;
  const taxAmount = Math.round((subtotal * taxRate) / 100);
  const grandTotal = subtotal + shippingCost + taxAmount;

  // Update shipping cost display
  const shippingCostElement = document.getElementById("shippingCost");
  if (shippingCostElement) {
    shippingCostElement.textContent = `${shippingCost}₼`;
  }

  // Update tax amount display
  const taxAmountElement = document.getElementById("taxAmount");
  if (taxAmountElement) {
    taxAmountElement.textContent = `${taxAmount}₼`;
  }

  // Update grand total
  const grandTotalElement = document.getElementById("grandTotal");
  if (grandTotalElement) {
    grandTotalElement.textContent = `${grandTotal}₼`;
  }

  // Update checkout total
  const checkoutTotalElement = document.getElementById("checkoutTotal");
  if (checkoutTotalElement) {
    checkoutTotalElement.textContent = `${grandTotal}₼`;
  }
}

// Toggle cart sidebar
function toggleCart() {
  const cartSidebar = document.getElementById("cartSidebar");
  if (!cartSidebar) return;

  cartSidebar.classList.toggle("active");

  if (cartSidebar.classList.contains("active")) {
    renderCartItems();
    updateTotals();
    document.body.style.overflow = "hidden"; // Prevent scrolling
  } else {
    document.body.style.overflow = "auto";
  }
}

// Show product modal
function showProductModal(product) {
  const productModalBody = document.getElementById("productModalBody");
  if (!productModalBody) return;

  const originalPrice =
    product.discount > 0
      ? `<span style="text-decoration: line-through; color: #999; margin-right: 1rem; font-size: 1.8rem;">${Math.floor(
          product.price / (1 - product.discount / 100)
        )}₼</span>`
      : "";

  const stockStatus = !product.inStock
    ? '<div class="out-of-stock" style="color: #ff4757; font-size: 1.1rem; margin-bottom: 1rem; font-weight: 600;">⚠️ Stokda yoxdur</div>'
    : "";

  productModalBody.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                <i class="fas ${
                  product.icon
                }" style="font-size: 5rem; color: #667eea;"></i>
            </div>
            <div class="product-detail-info">
                <h2>${product.title}</h2>
                <p class="product-detail-description">${product.description}</p>
                ${stockStatus}
                <div class="product-detail-price">
                    ${originalPrice}${product.price}₼
                    ${
                      product.discount > 0
                        ? `<span class="discount-badge" style="background: #ff4757; color: white; padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 1rem; margin-left: 1rem;">-${product.discount}%</span>`
                        : ""
                    }
                </div>
                <div class="product-detail-meta">
                    <span><i class="fas fa-star"></i> Populyarlıq: ${
                      product.popularity
                    }%</span>
                    <span><i class="fas fa-tag"></i> Kateqoriya: ${
                      product.category
                    }</span>
                    <span><i class="fas fa-box"></i> ${
                      product.inStock ? "Stokda var" : "Stokda yoxdur"
                    }</span>
                </div>
                <div class="product-actions" style="display: flex; gap: 1rem; margin-top: 2rem;">
                    <button class="add-to-cart-large" onclick="addToCart(${
                      product.id
                    }); closeProductModal();" ${
    !product.inStock ? "disabled" : ""
  }>
                        <i class="fas fa-cart-plus"></i> ${
                          product.inStock ? "Səbətə əlavə et" : "Stokda yoxdur"
                        }
                    </button>
                    <button class="btn-secondary" onclick="addToWishlist(${
                      product.id
                    })" style="padding: 1rem; background: #f8f9fa; border: 2px solid #e9ecef; border-radius: 15px; cursor: pointer;">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

  document.getElementById("productModal").style.display = "block";
}

// Close product modal
function closeProductModal() {
  document.getElementById("productModal").style.display = "none";
}

// Show login modal
function showLoginModal() {
  document.getElementById("loginModal").style.display = "block";
}

// Close login modal
function closeLoginModal() {
  document.getElementById("loginModal").style.display = "none";
}

// Proceed to checkout
function proceedToCheckout() {
  if (cart.length === 0) {
    showNotification("Səbətiniz boşdur!", "error");
    return;
  }

  if (!currentUser) {
    showNotification("Ödəniş üçün daxil olun!", "warning");
    toggleCart();
    showLoginModal();
    return;
  }

  // Pre-fill user info
  if (currentUser.name) {
    const nameParts = currentUser.name.split(" ");
    document.getElementById("firstName").value = nameParts[0] || "";
    document.getElementById("lastName").value =
      nameParts.slice(1).join(" ") || "";
  }
  if (currentUser.email) {
    document.getElementById("email").value = currentUser.email;
  }

  toggleCart();
  document.getElementById("checkoutModal").style.display = "block";
}

// Close checkout modal
function closeCheckoutModal() {
  document.getElementById("checkoutModal").style.display = "none";
}

// Handle checkout form submission
function handleCheckoutSubmit(e) {
  e.preventDefault();

  // Validate form
  const requiredFields = [
    "firstName",
    "lastName",
    "email",
    "phone",
    "address",
    "city",
    "cardNumber",
  ];
  let isValid = true;

  requiredFields.forEach((fieldId) => {
    const field = document.getElementById(fieldId);
    if (!field.value.trim()) {
      field.style.borderColor = "#ff4757";
      isValid = false;
    } else {
      field.style.borderColor = "#e9ecef";
    }
  });

  if (!isValid) {
    showNotification("Zəhmət olmasa bütün sahələri doldurun!", "error");
    return;
  }

  // Simulate payment processing
  showLoading(true);

  setTimeout(() => {
    showLoading(false);

    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartUI();

    closeCheckoutModal();

    showNotification(
      "🎉 Sifarişiniz uğurla təsdiqləndi! Təşəkkür edirik!",
      "success"
    );

    // Show success message with order details
    setTimeout(() => {
      alert(`Sifariş təsdiqləndi! 🎉

Sifarişçi: ${document.getElementById("firstName").value} ${
        document.getElementById("lastName").value
      }
Email: ${document.getElementById("email").value}
Çatdırılma: ${document.getElementById("address").value}, ${
        document.getElementById("city").value
      }

Sizinlə əlaqə saxlanacaq!`);
    }, 1000);
  }, 3000);
}

// Close all modals
function closeAllModals() {
  const modals = document.querySelectorAll(".modal");
  modals.forEach((modal) => {
    modal.style.display = "none";
  });
}

// Scroll to products section
function scrollToProducts() {
  const productsSection = document.getElementById("products");
  if (productsSection) {
    productsSection.scrollIntoView({ behavior: "smooth" });
  }
}

// Cart storage functions
function saveCartToStorage() {
  try {
    localStorage.setItem("megashop_cart", JSON.stringify(cart));
  } catch (error) {
    console.error("Error saving cart:", error);
  }
}

function loadCartFromStorage() {
  try {
    const savedCart = localStorage.getItem("megashop_cart");
    if (savedCart) {
      cart = JSON.parse(savedCart);
    }
  } catch (error) {
    console.error("Error loading cart:", error);
    cart = [];
  }
}

// Loading overlay
function showLoading(show) {
  const loadingOverlay = document.getElementById("loadingOverlay");
  if (loadingOverlay) {
    loadingOverlay.style.display = show ? "flex" : "none";
  }
}

// Notification system
function showNotification(message, type = "success") {
  const container = document.getElementById("notification-container");
  if (!container) return;

  const notification = document.createElement("div");
  notification.className = `notification ${type}`;

  const icons = {
    success: "fa-check-circle",
    error: "fa-exclamation-circle",
    warning: "fa-exclamation-triangle",
  };

  notification.innerHTML = `
        <i class="fas ${icons[type] || icons.success}"></i>
        <span>${message}</span>
    `;

  container.appendChild(notification);

  // Auto remove after 4 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = "slideOut 0.3s ease forwards";
      setTimeout(() => {
        container.removeChild(notification);
      }, 300);
    }
  }, 4000);
}

// Add to cart animation
function animateAddToCart() {
  const cartBtn = document.querySelector(".cart-btn");
  if (cartBtn) {
    cartBtn.style.animation = "pulse 0.5s ease";
    setTimeout(() => {
      cartBtn.style.animation = "";
    }, 500);
  }
}

// Add to wishlist (placeholder)
function addToWishlist(productId) {
  showNotification(
    "Wishlist funksiyası tezliklə əlavə ediləcək! 💝",
    "warning"
  );
}

// Mobile menu toggle
function toggleMobileMenu() {
  const nav = document.querySelector(".nav");
  if (nav) {
    nav.classList.toggle("mobile-active");
  }
}

// Initialize app when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  console.log("🚀 MegaShop starting...");
  initApp();
});

// Handle page visibility change
document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible") {
    // Update cart when page becomes visible again
    updateCartUI();
  }
});

// Handle page unload
window.addEventListener("beforeunload", function () {
  // Save cart before page unload
  saveCartToStorage();
});

// Error handling
window.addEventListener("error", function (e) {
  console.error("JavaScript error:", e);
  showNotification("Xəta baş verdi! Səhifəni yeniləyin.", "error");
});

console.log("✅ MegaShop JavaScript loaded successfully!");
