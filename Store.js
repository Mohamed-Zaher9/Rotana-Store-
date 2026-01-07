type =
  "application/ld+json" >
  {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Rotana Store",
    description: "متجر متخصص في الشنط والأحزمة والأكسسوارات النسائية",
    url: "https://rotanastore.com",
    telephone: "+201220513343",
    address: {
      "@type": "PostalAddress",
      addressCountry: "Egypt",
    },
    priceRange: "$$",
  };

const CONFIG = {
  ADMIN_PASSWORD: "rotana@2024",
  WHATSAPP_NUMBER: "201220513343",
  STORE_NAME: "Rotana Store",
  CURRENCY: "ج.م",
  TAX_RATE: 0.14,
  SHIPPING_COST: 50,
  FREE_SHIPPING_THRESHOLD: 500,
};

let productsData = [];
let cart = [];
let currentSlide = 0;
let slideInterval;
let currentUser = null;
let orders = [];
let reviews = [];
let priceChanges = {};

document.addEventListener("DOMContentLoaded", function () {
  initializeWebsite();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("sw.js")
      .then((registration) => console.log("Service Worker registered"))
      .catch((error) =>
        console.log("Service Worker registration failed:", error)
      );
  }

  trackPageView();
});

function initializeWebsite() {
  loadFromLocalStorage();
  initializeCarousel();
  initializeProducts();
  filterProducts("all");
  startCarousel();
  setupScrollEffects();
  updateStatistics();
  loadReviews();
  setupEventListeners();
  updateCartDisplay();
}

function loadFromLocalStorage() {
  const savedProducts = localStorage.getItem("rotana_products");
  if (savedProducts) {
    productsData = JSON.parse(savedProducts);
  } else {
    productsData = getDefaultProducts();
    saveProducts();
  }

  const savedCart = localStorage.getItem("rotana_cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }

  const savedOrders = localStorage.getItem("rotana_orders");
  if (savedOrders) {
    orders = JSON.parse(savedOrders);
  }

  const savedReviews = localStorage.getItem("rotana_reviews");
  if (savedReviews) {
    reviews = JSON.parse(savedReviews);
  }

  const savedUser = localStorage.getItem("rotana_user");
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
  }
}

function saveProducts() {
  localStorage.setItem("rotana_products", JSON.stringify(productsData));
}

function saveCart() {
  localStorage.setItem("rotana_cart", JSON.stringify(cart));
  updateCartDisplay();
}

function saveOrders() {
  localStorage.setItem("rotana_orders", JSON.stringify(orders));
}

function saveReviews() {
  localStorage.setItem("rotana_reviews", JSON.stringify(reviews));
}

function getDefaultProducts() {
  return [
    {
      id: 1,
      name: "شنط موديل 1",
      category: "شنط",
      image: "img2/IMG-20260101-WA0026.jpg",
      price: 299,
      rating: 4.5,
    },
    {
      id: 2,
      name: "شنط موديل 2",
      category: "شنط",
      image: "img2/IMG-20260101-WA0027.jpg",
      price: 349,
      rating: 4.7,
    },
    {
      id: 3,
      name: "شنط موديل 3",
      category: "شنط",
      image: "img2/IMG-20260101-WA0028.jpg",
      price: 399,
      rating: 4.3,
    },
    {
      id: 4,
      name: "شنط موديل 4",
      category: "شنط",
      image: "img2/IMG-20260101-WA0030.jpg",
      price: 279,
      rating: 4.6,
    },
    {
      id: 5,
      name: "شنط موديل 5",
      category: "شنط",
      image: "img2/IMG-20260101-WA0031.jpg",
      price: 329,
      rating: 4.8,
    },
    {
      id: 6,
      name: "شنط موديل 6",
      category: "شنط",
      image: "img2/IMG-20260101-WA0032.jpg",
      price: 369,
      rating: 4.4,
    },
    {
      id: 7,
      name: "شنط موديل 7",
      category: "شنط",
      image: "img2/IMG-20260101-WA0034.jpg",
      price: 299,
      rating: 4.5,
    },
    {
      id: 8,
      name: "شنط موديل 8",
      category: "شنط",
      image: "img2/IMG-20260101-WA0035.jpg",
      price: 349,
      rating: 4.7,
    },
    {
      id: 9,
      name: "شنط موديل 9",
      category: "شنط",
      image: "img2/IMG-20260101-WA0036.jpg",
      price: 399,
      rating: 4.3,
    },
    {
      id: 10,
      name: "شنط موديل 10",
      category: "شنط",
      image: "img2/IMG-20260101-WA0038.jpg",
      price: 279,
      rating: 4.6,
    },
    {
      id: 11,
      name: "شنط موديل 11",
      category: "شنط",
      image: "img2/IMG-20260101-WA0039.jpg",
      price: 329,
      rating: 4.8,
    },
    {
      id: 12,
      name: "شنط موديل 12",
      category: "شنط",
      image: "img2/IMG-20260101-WA0040.jpg",
      price: 369,
      rating: 4.4,
    },
    {
      id: 13,
      name: "شنط موديل 13",
      category: "شنط",
      image: "img2/IMG-20260101-WA0041.jpg",
      price: 299,
      rating: 4.5,
    },
    {
      id: 14,
      name: "شنط موديل 14",
      category: "شنط",
      image: "img2/IMG-20260101-WA0042.jpg",
      price: 349,
      rating: 4.7,
    },
    {
      id: 15,
      name: "شنط موديل 15",
      category: "شنط",
      image: "img2/IMG-20260101-WA0043.jpg",
      price: 399,
      rating: 4.3,
    },
    {
      id: 16,
      name: "شنط موديل 16",
      category: "شنط",
      image: "img2/IMG-20260101-WA0044.jpg",
      price: 279,
      rating: 4.6,
    },
    {
      id: 17,
      name: "شنط موديل 17",
      category: "شنط",
      image: "img2/IMG-20260101-WA0045.jpg",
      price: 329,
      rating: 4.8,
    },
    {
      id: 18,
      name: "شنط موديل 18",
      category: "شنط",
      image: "img2/IMG-20260101-WA0046.jpg",
      price: 369,
      rating: 4.4,
    },
    {
      id: 19,
      name: "شنط موديل 19",
      category: "شنط",
      image: "img2/IMG-20260101-WA0048.jpg",
      price: 299,
      rating: 4.5,
    },
    {
      id: 20,
      name: "شنط موديل 20",
      category: "شنط",
      image: "img2/IMG-20260101-WA0049.jpg",
      price: 349,
      rating: 4.7,
    },
    {
      id: 21,
      name: "شنط موديل 21",
      category: "شنط",
      image: "img2/IMG-20260101-WA0050.jpg",
      price: 399,
      rating: 4.3,
    },
    {
      id: 22,
      name: "شنط موديل 22",
      category: "شنط",
      image: "img2/IMG-20260101-WA0051.jpg",
      price: 279,
      rating: 4.6,
    },
    {
      id: 23,
      name: "شنط موديل 23",
      category: "شنط",
      image: "img2/IMG-20260101-WA0052.jpg",
      price: 329,
      rating: 4.8,
    },
    {
      id: 24,
      name: "شنط موديل 24",
      category: "شنط",
      image: "img2/IMG-20260101-WA0055.jpg",
      price: 369,
      rating: 4.4,
    },
    {
      id: 25,
      name: "شنط موديل 25",
      category: "شنط",
      image: "img2/IMG-20260101-WA0056.jpg",
      price: 299,
      rating: 4.5,
    },
    {
      id: 26,
      name: "شنط موديل 26",
      category: "شنط",
      image: "img2/IMG-20260101-WA0057.jpg",
      price: 349,
      rating: 4.7,
    },
    {
      id: 27,
      name: "شنط موديل 27",
      category: "شنط",
      image: "img2/IMG-20260101-WA0058.jpg",
      price: 399,
      rating: 4.3,
    },
    {
      id: 28,
      name: "شنط موديل 28",
      category: "شنط",
      image: "img2/IMG-20260101-WA0059.jpg",
      price: 279,
      rating: 4.6,
    },
    {
      id: 29,
      name: "شنط موديل 29",
      category: "شنط",
      image: "img2/IMG-20260101-WA0061.jpg",
      price: 329,
      rating: 4.8,
    },
    {
      id: 30,
      name: "شنط موديل 30",
      category: "شنط",
      image: "img2/IMG-20260101-WA0063.jpg",
      price: 369,
      rating: 4.4,
    },
    {
      id: 31,
      name: "شنط موديل 31",
      category: "شنط",
      image: "img2/IMG-20260101-WA0064.jpg",
      price: 299,
      rating: 4.5,
    },
    {
      id: 32,
      name: "شنط موديل 32",
      category: "شنط",
      image: "img2/IMG-20260101-WA0065.jpg",
      price: 349,
      rating: 4.7,
    },
    {
      id: 33,
      name: "شنط موديل 33",
      category: "شنط",
      image: "img2/IMG-20260101-WA0066.jpg",
      price: 399,
      rating: 4.3,
    },
    {
      id: 34,
      name: "شنط موديل 34",
      category: "شنط",
      image: "img2/IMG-20260101-WA0067.jpg",
      price: 279,
      rating: 4.6,
    },
    {
      id: 35,
      name: "شنط موديل 35",
      category: "شنط",
      image: "img2/IMG-20260101-WA0068.jpg",
      price: 329,
      rating: 4.8,
    },
    {
      id: 36,
      name: "شنط موديل 36",
      category: "شنط",
      image: "img2/IMG-20260101-WA0069.jpg",
      price: 369,
      rating: 4.4,
    },
    {
      id: 37,
      name: "شنط موديل 37",
      category: "شنط",
      image: "img2/IMG-20260101-WA0071.jpg",
      price: 299,
      rating: 4.5,
    },
    {
      id: 38,
      name: "شنط موديل 38",
      category: "شنط",
      image: "img2/IMG-20260101-WA0073.jpg",
      price: 349,
      rating: 4.7,
    },
    {
      id: 39,
      name: "شنط موديل 39",
      category: "شنط",
      image: "img2/IMG-20260101-WA0076.jpg",
      price: 399,
      rating: 4.3,
    },

    // كوتشيات (33 منتج)
    {
      id: 40,
      name: "كوتش موديل 1",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0003.jpg",
      price: 599,
      rating: 4.8,
    },
    {
      id: 41,
      name: "كوتش موديل 2",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0004.jpg",
      price: 649,
      rating: 4.9,
    },
    {
      id: 42,
      name: "كوتش موديل 3",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0005.jpg",
      price: 549,
      rating: 4.7,
    },
    {
      id: 43,
      name: "كوتش موديل 4",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0006.jpg",
      price: 699,
      rating: 4.6,
    },
    {
      id: 44,
      name: "كوتش موديل 5",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0007.jpg",
      price: 599,
      rating: 4.8,
    },
    {
      id: 45,
      name: "كوتش موديل 6",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0008.jpg",
      price: 649,
      rating: 4.9,
    },
    {
      id: 46,
      name: "كوتش موديل 7",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0009.jpg",
      price: 549,
      rating: 4.7,
    },
    {
      id: 47,
      name: "كوتش موديل 8",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0010.jpg",
      price: 699,
      rating: 4.6,
    },
    {
      id: 48,
      name: "كوتش موديل 9",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0011.jpg",
      price: 599,
      rating: 4.8,
    },
    {
      id: 49,
      name: "كوتش موديل 10",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0012.jpg",
      price: 649,
      rating: 4.9,
    },
    {
      id: 50,
      name: "كوتش موديل 11",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0013.jpg",
      price: 549,
      rating: 4.7,
    },
    {
      id: 51,
      name: "كوتش موديل 12",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0014.jpg",
      price: 699,
      rating: 4.6,
    },
    {
      id: 52,
      name: "كوتش موديل 13",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0015.jpg",
      price: 599,
      rating: 4.8,
    },
    {
      id: 53,
      name: "كوتش موديل 14",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0016.jpg",
      price: 649,
      rating: 4.9,
    },
    {
      id: 54,
      name: "كوتش موديل 15",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0017.jpg",
      price: 549,
      rating: 4.7,
    },
    {
      id: 55,
      name: "كوتش موديل 16",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0018.jpg",
      price: 699,
      rating: 4.6,
    },
    {
      id: 56,
      name: "كوتش موديل 17",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0019.jpg",
      price: 599,
      rating: 4.8,
    },
    {
      id: 57,
      name: "كوتش موديل 18",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0020.jpg",
      price: 649,
      rating: 4.9,
    },
    {
      id: 58,
      name: "كوتش موديل 19",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0021.jpg",
      price: 549,
      rating: 4.7,
    },
    {
      id: 59,
      name: "كوتش موديل 20",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0022.jpg",
      price: 699,
      rating: 4.6,
    },
    {
      id: 60,
      name: "كوتش موديل 21",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0023.jpg",
      price: 599,
      rating: 4.8,
    },
    {
      id: 61,
      name: "كوتش موديل 22",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0029.jpg",
      price: 649,
      rating: 4.9,
    },
    {
      id: 62,
      name: "كوتش موديل 23",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0033.jpg",
      price: 549,
      rating: 4.7,
    },
    {
      id: 63,
      name: "كوتش موديل 24",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0037.jpg",
      price: 699,
      rating: 4.6,
    },
    {
      id: 64,
      name: "كوتش موديل 25",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0047.jpg",
      price: 599,
      rating: 4.8,
    },
    {
      id: 65,
      name: "كوتش موديل 26",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0053.jpg",
      price: 649,
      rating: 4.9,
    },
    {
      id: 66,
      name: "كوتش موديل 27",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0054.jpg",
      price: 549,
      rating: 4.7,
    },
    {
      id: 67,
      name: "كوتش موديل 28",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0060.jpg",
      price: 699,
      rating: 4.6,
    },
    {
      id: 68,
      name: "كوتش موديل 29",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0062.jpg",
      price: 599,
      rating: 4.8,
    },
    {
      id: 69,
      name: "كوتش موديل 30",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0070.jpg",
      price: 649,
      rating: 4.9,
    },
    {
      id: 70,
      name: "كوتش موديل 31",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0072.jpg",
      price: 549,
      rating: 4.7,
    },
    {
      id: 71,
      name: "كوتش موديل 32",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0074.jpg",
      price: 699,
      rating: 4.6,
    },
    {
      id: 72,
      name: "كوتش موديل 33",
      category: "كوتشيات",
      image: "img/IMG-20260101-WA0075.jpg",
      price: 599,
      rating: 4.8,
    },
  ];
}

const carouselImages = [
  "img/IMG-20260101-WA0003.jpg",
  "img/IMG-20260101-WA0004.jpg",
  "img/IMG-20260101-WA0008.jpg",
  "img/IMG-20260101-WA0074.jpg",
  "img/IMG-20260101-WA0016.jpg",
  "img2/IMG-20260101-WA0026.jpg",
  "img2/IMG-20260101-WA0028.jpg",
  "img2/IMG-20260101-WA0035.jpg",
  "img2/IMG-20260101-WA0076.jpg",
  "img2/IMG-20260101-WA0071.jpg",
];

const imageCache = new Map();

function initializeCarousel() {
  const carouselContainer = document.getElementById("carouselImages");
  const dotsContainer = document.getElementById("carouselDots");

  carouselImages.forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = `منتج ${index + 1}`;
    img.loading = "lazy";
    img.addEventListener("click", () => openModal(src));
    carouselContainer.appendChild(img);

    const dot = document.createElement("div");
    dot.className = "dot";
    dot.addEventListener("click", () => showSlide(index));
    dotsContainer.appendChild(dot);
  });

  showSlide(0);
}

function showSlide(index) {
  const slides = document.querySelectorAll(".carousel-images img");
  const dots = document.querySelectorAll(".dot");

  slides.forEach((slide) => {
    slide.classList.remove("active");
  });

  dots.forEach((dot) => {
    dot.classList.remove("active");
  });

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function startCarousel() {
  slideInterval = setInterval(nextSlide, 4000);

  const carousel = document.querySelector(".carousel");
  carousel.addEventListener("mouseenter", () => {
    clearInterval(slideInterval);
  });

  carousel.addEventListener("mouseleave", () => {
    startCarousel();
  });
}

function initializeProducts() {
  const productGrid = document.getElementById("productGrid");
  productGrid.innerHTML = "";

  productsData.forEach((product) => {
    const productElement = document.createElement("div");
    productElement.className = "product";
    productElement.dataset.category = product.category;
    productElement.dataset.id = product.id;

    productElement.innerHTML = `
            <img src="${product.image}" 
                 alt="${product.name}" 
                 loading="lazy"
                 onclick="openModal('${product.image}')" />
            <h3>${product.name}</h3>
            <div class="product-price">${product.price} ${CONFIG.CURRENCY}</div>
            <div class="product-rating">${renderStars(product.rating)}</div>
            <button onclick="addToCart(${product.id})">
              <i class="fas fa-cart-plus"></i>
              أضف إلى السلة
            </button>
            <button onclick="orderProductWithImage(${
              product.id
            })" style="margin-top: 10px; background: linear-gradient(45deg, #ff69b4, #ff1493);">
              <i class="fas fa-camera"></i>
              اطلب مع صورة
            </button>
          `;

    productGrid.appendChild(productElement);
  });
}

function renderStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars += '<i class="fas fa-star"></i>';
    } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
      stars += '<i class="fas fa-star-half-alt"></i>';
    } else {
      stars += '<i class="far fa-star"></i>';
    }
  }
  return stars;
}

function filterProducts(category) {
  const products = document.querySelectorAll(".product");
  const buttons = document.querySelectorAll("#filter-buttons button");

  buttons.forEach((button) => {
    button.classList.remove("active");
  });

  const activeButton = Array.from(buttons).find((button) =>
    button.textContent.includes(category === "all" ? "جميع" : category)
  );
  if (activeButton) {
    activeButton.classList.add("active");
  }

  products.forEach((product) => {
    if (category === "all" || product.dataset.category === category) {
      product.style.display = "block";
      setTimeout(() => {
        product.style.opacity = "1";
        product.style.transform = "translateY(0)";
      }, 10);
    } else {
      product.style.opacity = "0";
      product.style.transform = "translateY(20px)";
      setTimeout(() => {
        product.style.display = "none";
      }, 300);
    }
  });
}

function searchProducts(query) {
  const products = document.querySelectorAll(".product");

  products.forEach((product) => {
    const productName = product.querySelector("h3").textContent.toLowerCase();
    const category = product.dataset.category.toLowerCase();

    if (
      productName.includes(query.toLowerCase()) ||
      category.includes(query.toLowerCase())
    ) {
      product.style.display = "block";
      setTimeout(() => {
        product.style.opacity = "1";
        product.style.transform = "translateY(0)";
      }, 10);
    } else {
      product.style.opacity = "0";
      product.style.transform = "translateY(20px)";
      setTimeout(() => {
        product.style.display = "none";
      }, 300);
    }
  });
}

function addToCart(productId) {
  const product = productsData.find((p) => p.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  saveCart();
  showNotification(`تم إضافة ${product.name} إلى السلة`, "success");
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
}

function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
  }
}

function clearCart() {
  cart = [];
  saveCart();
  showNotification("تم إفراغ السلة", "info");
}

function toggleCart() {
  const cartElement = document.getElementById("shoppingCart");
  cartElement.classList.toggle("active");
}

function updateCartDisplay() {
  const cartCount = document.querySelector(".cart-count");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if (cartCount) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
  }

  if (cartItems) {
    if (cart.length === 0) {
      cartItems.innerHTML =
        '<p style="text-align: center; color: #888;">السلة فارغة</p>';
    } else {
      cartItems.innerHTML = cart
        .map(
          (item) => `
              <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                  <h4 style="margin: 0; font-size: 16px;">${item.name}</h4>
                  <p style="margin: 5px 0; color: #ff1493;">${item.price} ${CONFIG.CURRENCY}</p>
                </div>
                <div class="cart-item-controls">
                  <button onclick="updateQuantity(${item.id}, -1)" style="background: #ff4444; color: white; border: none; width: 30px; height: 30px; border-radius: 50%; cursor: pointer;">-</button>
                  <span style="font-weight: bold; min-width: 30px; text-align: center;">${item.quantity}</span>
                  <button onclick="updateQuantity(${item.id}, 1)" style="background: #25d366; color: white; border: none; width: 30px; height: 30px; border-radius: 50%; cursor: pointer;">+</button>
                  <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: #ff4444; cursor: pointer; font-size: 18px;">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            `
        )
        .join("");
    }
  }

  if (cartTotal) {
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    cartTotal.textContent = total.toFixed(2);
  }
}

function checkout() {
  if (cart.length === 0) {
    showNotification("السلة فارغة", "warning");
    return;
  }

  toggleCart();
  document.getElementById("checkoutModal").style.display = "flex";
}

function closeCheckout() {
  document.getElementById("checkoutModal").style.display = "none";
}

function selectPayment(method) {
  const options = document.querySelectorAll(".payment-option");
  options.forEach((option) => option.classList.remove("selected"));

  const selectedOption = document.querySelector(
    `[value="${method}"]`
  ).parentElement;
  selectedOption.classList.add("selected");
}

document
  .getElementById("checkoutForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const notes = document.getElementById("notes").value;
    const paymentMethod = document.querySelector(
      'input[name="payment"]:checked'
    ).value;

    const order = {
      id: Date.now(),
      customer: { name, phone, address },
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      paymentMethod,
      notes,
      status: "pending",
      date: new Date().toISOString(),
    };

    orders.push(order);
    saveOrders();

    clearCart();

    closeCheckout();

    await sendOrderToWhatsApp(order);

    showNotification("تم إرسال طلبك بنجاح!", "success");
  });

async function sendOrderToWhatsApp(order) {
  const message = formatOrderMessage(order);
  const url = `https://wa.me/${
    CONFIG.WHATSAPP_NUMBER
  }?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function formatOrderMessage(order) {
  return `📦 *طلب جديد - ${CONFIG.STORE_NAME}*

🆔 رقم الطلب: ${order.id}
📅 التاريخ: ${new Date(order.date).toLocaleString("ar-EG")}

👤 *معلومات العميل:*
الاسم: ${order.customer.name}
الهاتف: ${order.customer.phone}
العنوان: ${order.customer.address}

📋 *المنتجات:*
${order.items
  .map((item) => `- ${item.name} (${item.quantity} × ${item.price} ج.م)`)
  .join("\n")}

💰 *الإجمالي: ${order.total.toFixed(2)} ج.م*

💳 *طريقة الدفع: ${getPaymentMethodName(order.paymentMethod)}*

📝 *ملاحظات: ${order.notes || "لا توجد ملاحظات"}*

🚚 *الحالة: قيد الانتظار*

شكراً لاختيارك ${CONFIG.STORE_NAME} 💖`;
}

function getPaymentMethodName(method) {
  const methods = {
    cash: "الدفع عند الاستلام",
    visa: "الدفع بالبطاقة",
    vodafone: "فودافون كاش",
  };
  return methods[method] || method;
}

function showUserModal() {
  document.getElementById("userModal").style.display = "flex";
}

function closeUserModal() {
  document.getElementById("userModal").style.display = "none";
}

function showRegister() {
  document.getElementById("userModal").innerHTML = `
          <div class="user-form">
            <div class="cart-header">
              <h3>📝 إنشاء حساب جديد</h3>
              <button onclick="closeUserModal()" style="background: none; border: none; font-size: 30px; cursor: pointer; color: #ff1493;">×</button>
            </div>
            <form id="registerForm">
              <div class="form-group">
                <label for="registerName">الاسم الكامل *</label>
                <input type="text" id="registerName" required>
              </div>
              <div class="form-group">
                <label for="registerEmail">البريد الإلكتروني *</label>
                <input type="email" id="registerEmail" required>
              </div>
              <div class="form-group">
                <label for="registerPhone">رقم الهاتف *</label>
                <input type="tel" id="registerPhone" required>
              </div>
              <div class="form-group">
                <label for="registerPassword">كلمة المرور *</label>
                <input type="password" id="registerPassword" required>
              </div>
              <button type="submit" class="add-to-cart-btn">✅ إنشاء حساب</button>
              <button type="button" onclick="showUserModal()" class="add-to-cart-btn" style="background: linear-gradient(45deg, #666, #333); margin-top: 10px;">↩️ العودة لتسجيل الدخول</button>
            </form>
          </div>
        `;

  document
    .getElementById("registerForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      registerUser();
    });
}

function registerUser() {
  const name = document.getElementById("registerName").value;
  const email = document.getElementById("registerEmail").value;
  const phone = document.getElementById("registerPhone").value;
  const password = document.getElementById("registerPassword").value;

  currentUser = {
    id: Date.now(),
    name,
    email,
    phone,
    orders: [],
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem("rotana_user", JSON.stringify(currentUser));
  closeUserModal();
  showNotification("تم إنشاء حسابك بنجاح!", "success");
}

function loadReviews() {
  if (reviews.length === 0) {
    reviews = [
      {
        id: 1,
        name: "سارة محمد",
        rating: 5,
        comment: "منتجات رائعة وجودة عالية، والتوصيل سريع جداً",
        date: "2024-01-15",
      },
      {
        id: 2,
        name: "أمنية أحمد",
        rating: 4,
        comment: "التوصيل سريع والمنتجات جميلة، أنصح بالتعامل معهم",
        date: "2024-01-10",
      },
      {
        id: 3,
        name: "فاطمة علي",
        rating: 5,
        comment: "أجمل شنط شفتها، الأسعار مناسبة والجودة ممتازة",
        date: "2024-01-05",
      },
    ];
    saveReviews();
  }

  const container = document.getElementById("reviewsContainer");
  container.innerHTML = reviews
    .map(
      (review) => `
          <div class="review">
            <div class="review-header">
              <h4>${review.name}</h4>
              <div class="product-rating">${renderStars(review.rating)}</div>
            </div>
            <p>${review.comment}</p>
            <small>${new Date(review.date).toLocaleDateString("ar-EG")}</small>
          </div>
        `
    )
    .join("");
}

function showReviewForm() {
  const form = `
          <div class="review" style="background: #f8f9fa;">
            <h4 style="color: #ff1493;">أضف تقييمك</h4>
            <div style="margin: 15px 0;">
              <div class="product-rating" id="reviewStars">
                <i class="far fa-star" onclick="setRating(1)" style="cursor: pointer;"></i>
                <i class="far fa-star" onclick="setRating(2)" style="cursor: pointer;"></i>
                <i class="far fa-star" onclick="setRating(3)" style="cursor: pointer;"></i>
                <i class="far fa-star" onclick="setRating(4)" style="cursor: pointer;"></i>
                <i class="far fa-star" onclick="setRating(5)" style="cursor: pointer;"></i>
              </div>
            </div>
            <textarea id="reviewComment" placeholder="اكتب تقييمك هنا..." style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 8px; margin-bottom: 10px;"></textarea>
            <button onclick="submitReview()" class="add-to-cart-btn" style="width: auto; padding: 10px 20px;">إرسال التقييم</button>
          </div>
        `;

  document
    .getElementById("reviewsContainer")
    .insertAdjacentHTML("afterbegin", form);
}

let currentRating = 0;

function setRating(rating) {
  currentRating = rating;
  const stars = document.querySelectorAll("#reviewStars i");
  stars.forEach((star, index) => {
    if (index < rating) {
      star.className = "fas fa-star";
    } else {
      star.className = "far fa-star";
    }
  });
}

function submitReview() {
  const comment = document.getElementById("reviewComment").value;
  if (!currentRating) {
    showNotification("الرجاء تحديد التقييم", "warning");
    return;
  }
  if (!comment.trim()) {
    showNotification("الرجاء كتابة تعليق", "warning");
    return;
  }

  const review = {
    id: Date.now(),
    name: currentUser ? currentUser.name : "مستخدم",
    rating: currentRating,
    comment: comment,
    date: new Date().toISOString(),
  };

  reviews.unshift(review);
  saveReviews();
  loadReviews();
  showNotification("شكراً لتقييمك!", "success");
}

function showPriceEditor() {
  showPasswordPromptForPriceEditor();
}

function hidePriceEditor() {
  document.getElementById("priceEditorPanel").style.display = "none";
  document.body.style.overflow = "auto";
}

function showPasswordPromptForPriceEditor() {
  const modal = document.createElement("div");
  modal.className = "password-modal";
  modal.innerHTML = `
          <div class="password-modal-content" onclick="event.stopPropagation()">
            <div class="password-modal-header">
              <h3><i class="fas fa-tag"></i> إدخال كلمة المرور لتعديل الأسعار</h3>
              <span class="close-modal" onclick="closePasswordModal()">&times;</span>
            </div>
            <div class="password-modal-body">
              <div class="password-input-container">
                <input type="password" 
                       id="pricePasswordInput" 
                       placeholder="أدخل كلمة المرور "
                       class="password-input-field"
                       autocomplete="current-password">
                <button type="button" 
                        id="togglePricePasswordBtn" 
                        class="password-toggle-btn"
                        onclick="togglePricePasswordVisibility()">
                  <i class="fas fa-eye"></i>
                </button>
              </div>
              <div class="password-actions">
                <button onclick="submitPriceEditorPassword()" class="password-submit-btn">
                  <i class="fas fa-check"></i> فتح محرر الأسعار
                </button>
                <button onclick="closePasswordModal()" class="password-cancel-btn">
                  <i class="fas fa-times"></i> إلغاء
                </button>
              </div>
              <div class="password-hint">
                <i class="fas fa-info-circle"></i>
                كلمة المرور مطلوبة للوصول إلى محرر الأسعار
              </div>
            </div>
          </div>
        `;

  document.body.appendChild(modal);
  document.body.style.overflow = "hidden";

  setTimeout(() => {
    document.getElementById("pricePasswordInput").focus();
  }, 100);

  document
    .getElementById("pricePasswordInput")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        submitPriceEditorPassword();
      }
    });
}

function togglePricePasswordVisibility() {
  const passwordInput = document.getElementById("pricePasswordInput");
  const toggleBtn = document.getElementById("togglePricePasswordBtn");
  const icon = toggleBtn.querySelector("i");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    icon.className = "fas fa-eye-slash";
    toggleBtn.title = "إخفاء كلمة المرور";
  } else {
    passwordInput.type = "password";
    icon.className = "fas fa-eye";
    toggleBtn.title = "إظهار كلمة المرور";
  }

  toggleBtn.style.transform = "scale(1.2)";
  setTimeout(() => {
    toggleBtn.style.transform = "scale(1)";
  }, 200);
}

function submitPriceEditorPassword() {
  const passwordInput = document.getElementById("pricePasswordInput");
  const password = passwordInput.value;

  if (password === CONFIG.ADMIN_PASSWORD) {
    closePasswordModal();
    document.getElementById("priceEditorPanel").style.display = "block";
    document.body.style.overflow = "hidden";
    loadPriceProducts();
    updatePriceSummary();
    showNotification("✅ تم فتح محرر الأسعار بنجاح", "success");
  } else if (password) {
    passwordInput.style.animation = "shake 0.5s";
    showNotification("❌ كلمة المرور غير صحيحة!", "error");
    setTimeout(() => {
      passwordInput.style.animation = "";
    }, 500);

    passwordInput.value = "";
    passwordInput.focus();
  } else {
    showNotification("⚠️ يرجى إدخال كلمة المرور", "warning");
  }
}

function loadPriceProducts() {
  const container = document.getElementById("priceProductsList");
  const searchTerm = document
    .getElementById("searchPriceProducts")
    .value.toLowerCase();

  let filteredProducts = productsData;
  if (searchTerm) {
    filteredProducts = productsData.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.includes(searchTerm)
    );
  }

  let html = "";
  filteredProducts.forEach((product, index) => {
    const currentPrice = priceChanges[product.id] || product.price;

    html += `
            <div class="product-item" style="border-right-color: ${getCategoryColor(
              product.category
            )};">
              <div style="flex-shrink:0;">
                <img src="${product.image}" 
                     alt="${product.name}" 
                     style="width:70px; height:70px; object-fit:cover; border-radius:10px; border:2px solid #444;"
                     onerror="this.onerror=null; this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzAiIGhlaWdodD0iNzAiIHZpZXdCb3g9IjAgMCA3MCA3MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNzAiIGhlaWdodD0iNzAiIHJ4PSIxMCIgZmlsbD0iIzMzMyIvPjx0ZXh0IHg9IjM1IiB5PSI0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSJ3aGl0ZSI+${
                       product.category === "شنط"
                         ? "👝"
                         : product.category === "كوتشيات"
                         ? "👟"
                         : "💎"
                     }</dGV4dD48L3N2Zz4='">
              </div>
              
              <div style="flex:1;">
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
                  <strong style="color:white; font-size:16px;">${
                    product.name
                  }</strong>
                  <span class="product-badge" style="background:${getCategoryColor(
                    product.category
                  )};">
                    ${product.category}
                  </span>
                </div>
                <div style="color:#aaa; font-size:12px;">
                  🆔 ${product.id} | ⭐ ${product.rating} | 📊 ${
      product.price
    } ج.م ← ${currentPrice} ج.م
                </div>
              </div>
              
              <div style="flex-shrink:0; display:flex; align-items:center; gap:10px;">
                <div style="color:#ffcc00; font-weight:bold; text-decoration:line-through; opacity:0.7;">
                  ${product.price} ج.م
                </div>
                <input type="number" 
                       value="${currentPrice}"
                       onchange="updateProductPrice(${product.id}, this.value)"
                       style="width:100px; padding:8px; border-radius:8px; border:2px solid #25d366; background:#222; color:white; text-align:center; font-weight:bold;">
                <div style="color:#25d366; font-weight:bold; font-size:12px;">
                  ${
                    currentPrice > product.price
                      ? "↑"
                      : currentPrice < product.price
                      ? "↓"
                      : "="
                  }
                </div>
              </div>
            </div>
          `;
  });

  container.innerHTML =
    html ||
    '<p style="text-align:center; color:#888; padding:40px;">لا توجد منتجات</p>';
  updatePriceSummary();
}

function getCategoryColor(category) {
  const colors = {
    شنط: "#ff69b4",
    كوتشيات: "#25d366",
    اكسسوارات: "#ffcc00",
  };
  return colors[category] || "#4285f4";
}

function updateProductPrice(productId, newPrice) {
  const price = parseFloat(newPrice);
  if (isNaN(price) || price < 0) {
    showNotification("السعر غير صالح", "error");
    return;
  }

  priceChanges[productId] = price;
  showNotification(`تم تحديث السعر للرقم ${productId}`, "info");
  updatePriceSummary();
}

function filterPriceProducts() {
  loadPriceProducts();
}

function applyBulkUpdate() {
  const category = document.getElementById("bulkCategory").value;
  const percentage = parseFloat(
    document.getElementById("bulkPercentage").value
  );

  if (isNaN(percentage)) {
    showNotification("أدخل نسبة صحيحة", "warning");
    return;
  }

  let updatedCount = 0;
  productsData.forEach((product) => {
    if (category === "all" || product.category === category) {
      const newPrice = Math.round(product.price * (1 + percentage / 100));
      priceChanges[product.id] = newPrice;
      updatedCount++;
    }
  });

  showNotification(`تم تحديث ${updatedCount} منتج`, "success");
  loadPriceProducts();
}

function saveAllPriceChanges() {
  let updatedCount = 0;

  Object.keys(priceChanges).forEach((productId) => {
    const id = parseInt(productId);
    const newPrice = priceChanges[id];
    const productIndex = productsData.findIndex((p) => p.id === id);

    if (productIndex !== -1) {
      productsData[productIndex].price = newPrice;
      updatedCount++;
    }
  });

  saveProducts();
  initializeProducts();
  priceChanges = {};

  showNotification(`✅ تم حفظ ${updatedCount} سعر جديد`, "success");
  updatePriceSummary();
  loadPriceProducts();
}

function updatePriceSummary() {
  const totalProducts = productsData.length;
  const totalPrice = productsData.reduce(
    (sum, product) => sum + (priceChanges[product.id] || product.price),
    0
  );
  const averagePrice = totalProducts > 0 ? totalPrice / totalProducts : 0;

  document.getElementById("totalProductsCount").textContent = totalProducts;
  document.getElementById("totalPriceValue").textContent =
    totalPrice.toFixed(2) + " ج.م";
  document.getElementById("averagePrice").textContent =
    averagePrice.toFixed(2) + " ج.م";
}

function showPasswordPrompt() {
  const modal = document.createElement("div");
  modal.className = "password-modal";
  modal.innerHTML = `
          <div class="password-modal-content" onclick="event.stopPropagation()">
            <div class="password-modal-header">
              <h3><i class="fas fa-lock"></i> إدخال كلمة المرور</h3>
              <span class="close-modal" onclick="closePasswordModal()">&times;</span>
            </div>
            <div class="password-modal-body">
              <div class="password-input-container">
                <input type="password" 
                       id="passwordInput" 
                       placeholder="أدخل كلمة المرور للإدارة"
                       class="password-input-field"
                       autocomplete="current-password">
                <button type="button" 
                        id="togglePasswordBtn" 
                        class="password-toggle-btn"
                        onclick="togglePasswordVisibility()">
                  <i class="fas fa-eye"></i>
                </button>
              </div>
              <div class="password-actions">
                <button onclick="submitAdminPassword()" class="password-submit-btn">
                  <i class="fas fa-check"></i> تأكيد الدخول
                </button>
                <button onclick="closePasswordModal()" class="password-cancel-btn">
                  <i class="fas fa-times"></i> إلغاء
                </button>
              </div>
              <div class="password-hint">
                <i class="fas fa-info-circle"></i>
                كلمة المرور مطلوبة للوصول إلى لوحة إدارة المنتجات
              </div>
            </div>
          </div>
        `;

  document.body.appendChild(modal);
  document.body.style.overflow = "hidden";

  setTimeout(() => {
    document.getElementById("passwordInput").focus();
  }, 100);

  document
    .getElementById("passwordInput")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        submitAdminPassword();
      }
    });
}

function closePasswordModal() {
  const modal = document.querySelector(".password-modal");
  if (modal) {
    modal.remove();
    document.body.style.overflow = "auto";
  }
}

function togglePasswordVisibility() {
  const passwordInput = document.getElementById("passwordInput");
  const toggleBtn = document.getElementById("togglePasswordBtn");
  const icon = toggleBtn.querySelector("i");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    icon.className = "fas fa-eye-slash";
    toggleBtn.title = "إخفاء كلمة المرور";
  } else {
    passwordInput.type = "password";
    icon.className = "fas fa-eye";
    toggleBtn.title = "إظهار كلمة المرور";
  }

  toggleBtn.style.transform = "scale(1.2)";
  setTimeout(() => {
    toggleBtn.style.transform = "scale(1)";
  }, 200);
}

function submitAdminPassword() {
  const passwordInput = document.getElementById("passwordInput");
  const password = passwordInput.value;

  if (password === CONFIG.ADMIN_PASSWORD) {
    closePasswordModal();
    document.getElementById("adminPanel").style.display = "block";
    document.body.style.overflow = "hidden";
    loadAdminProducts();
    loadAdminOrders();
    updateStatistics();
    showNotification("✅ تم الدخول بنجاح إلى لوحة الإدارة", "success");
  } else if (password) {
    passwordInput.style.animation = "shake 0.5s";
    showNotification("❌ كلمة المرور غير صحيحة!", "error");
    setTimeout(() => {
      passwordInput.style.animation = "";
    }, 500);

    passwordInput.value = "";
    passwordInput.focus();
  } else {
    showNotification("⚠️ يرجى إدخال كلمة المرور", "warning");
  }
}

function showAdminPanel() {
  showPasswordPrompt();
}

function hideAdminPanel() {
  document.getElementById("adminPanel").style.display = "none";
  document.body.style.overflow = "auto";
}

function loadAdminProducts() {
  const container = document.getElementById("adminProductsList");
  const searchTerm = document
    .getElementById("searchProductsAdmin")
    .value.toLowerCase();

  let filteredProducts = productsData;
  if (searchTerm) {
    filteredProducts = productsData.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.includes(searchTerm)
    );
  }

  if (filteredProducts.length === 0) {
    container.innerHTML = `
            <div style="text-align:center; padding:40px; color:#888;">
              <div style="font-size:60px;">📭</div>
              <h4>لا توجد منتجات</h4>
              <p>${
                searchTerm
                  ? "لم يتم العثور على نتائج"
                  : "ابدأ بإضافة منتجات جديدة"
              }</p>
            </div>
          `;
    document.getElementById("productsCount").textContent = "0";
    return;
  }

  let html = "";
  filteredProducts.forEach((product, index) => {
    html += `
            <div class="product-item" style="border-right-color: ${
              product.category === "شنط"
                ? "#ff69b4"
                : product.category === "كوتشيات"
                ? "#25d366"
                : "#ffcc00"
            }">
              <div style="flex-shrink:0;">
                <img src="${product.image}" 
                     alt="${product.name}" 
                     style="width:80px; height:80px; object-fit:cover; border-radius:10px; border:2px solid #444;"
                     onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAiIGhlaWdodD0iODAiIHJ4PSIxMCIgZmlsbD0iIzMzMyIvPjx0ZXh0IHg9IjQwIiB5PSI0NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEyIiBmaWxsPSJ3aGl0ZSI+${
                       product.category === "شنط"
                         ? "👝"
                         : product.category === "كوتشيات"
                         ? "👟"
                         : "💎"
                     }</dGV4dD48L3N2Zz4='">
              </div>
              
              <div style="flex:1;">
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
                  <strong style="color:white; font-size:18px;">${
                    product.name
                  }</strong>
                  <span class="product-badge" style="background:${
                    product.category === "شنط"
                      ? "#ff69b4"
                      : product.category === "كوتشيات"
                      ? "#25d366"
                      : "#ffcc00"
                  }">
                    ${product.category}
                  </span>
                  <span style="color:#25d366; font-weight:bold;">${
                    product.price
                  } ج.م</span>
                </div>
                <div style="color:#aaa; font-size:14px;">
                  🆔 الرقم: ${product.id} | ⭐ ${product.rating} | 📁 ${
      product.image
    }
                </div>
              </div>
              
              <div style="flex-shrink:0; display:flex; gap:10px;">
                <button onclick="editProductAdmin(${index})" 
                        style="background:#ffaa00; color:white; border:none; padding:8px 20px; border-radius:20px; cursor:pointer; display:flex; align-items:center; gap:5px;">
                  <i class="fas fa-edit"></i> تعديل
                </button>
                <button onclick="deleteProductAdmin(${index})" 
                        style="background:#ff4444; color:white; border:none; padding:8px 20px; border-radius:20px; cursor:pointer; display:flex; align-items:center; gap:5px;">
                  <i class="fas fa-trash"></i> حذف
                </button>
              </div>
            </div>
          `;
  });

  container.innerHTML = html;
  document.getElementById("productsCount").textContent =
    filteredProducts.length;
}

function loadAdminOrders() {
  const container = document.getElementById("adminOrdersList");

  if (orders.length === 0) {
    container.innerHTML =
      '<p style="text-align: center; color: #888; padding: 20px;">لا توجد طلبات</p>';
    document.getElementById("ordersTotal").textContent = "0";
    return;
  }

  let html = "";
  orders.forEach((order, index) => {
    html += `
            <div class="product-item" style="border-right-color: ${
              order.status === "pending"
                ? "#ffaa00"
                : order.status === "completed"
                ? "#25d366"
                : "#ff4444"
            }">
              <div style="flex:1;">
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
                  <strong style="color:white; font-size:18px;">طلب #${
                    order.id
                  }</strong>
                  <span class="product-badge" style="background:${
                    order.status === "pending"
                      ? "#ffaa00"
                      : order.status === "completed"
                      ? "#25d366"
                      : "#ff4444"
                  }">
                    ${getOrderStatusName(order.status)}
                  </span>
                  <span style="color:#25d366; font-weight:bold;">${
                    order.total
                  } ج.م</span>
                </div>
                <div style="color:#aaa; font-size:14px;">
                  👤 ${order.customer.name} | 📱 ${
      order.customer.phone
    } | 📅 ${new Date(order.date).toLocaleDateString("ar-EG")}
                </div>
                <div style="margin-top: 10px; display: flex; gap: 10px;">
                  <button onclick="updateOrderStatus(${index}, 'pending')" style="background: #ffaa00; color: white; border: none; padding: 5px 15px; border-radius: 15px; cursor: pointer; font-size: 12px;">قيد الانتظار</button>
                  <button onclick="updateOrderStatus(${index}, 'processing')" style="background: #4285f4; color: white; border: none; padding: 5px 15px; border-radius: 15px; cursor: pointer; font-size: 12px;">قيد التجهيز</button>
                  <button onclick="updateOrderStatus(${index}, 'completed')" style="background: #25d366; color: white; border: none; padding: 5px 15px; border-radius: 15px; cursor: pointer; font-size: 12px;">مكتمل</button>
                  <button onclick="deleteOrder(${index})" style="background: #ff4444; color: white; border: none; padding: 5px 15px; border-radius: 15px; cursor: pointer; font-size: 12px;">حذف</button>
                </div>
              </div>
            </div>
          `;
  });

  container.innerHTML = html;
  document.getElementById("ordersTotal").textContent = orders.length;
}

function getOrderStatusName(status) {
  const statuses = {
    pending: "قيد الانتظار",
    processing: "قيد التجهيز",
    completed: "مكتمل",
    cancelled: "ملغي",
  };
  return statuses[status] || status;
}

function updateOrderStatus(index, status) {
  orders[index].status = status;
  saveOrders();
  loadAdminOrders();
  showNotification("تم تحديث حالة الطلب", "success");
}

function deleteOrder(index) {
  if (confirm("هل أنت متأكد من حذف هذا الطلب؟")) {
    orders.splice(index, 1);
    saveOrders();
    loadAdminOrders();
    showNotification("تم حذف الطلب", "error");
  }
}

function addProductAdmin() {
  const name = document.getElementById("adminProductName").value.trim();
  const category = document.getElementById("adminProductCategory").value;
  const price = parseFloat(document.getElementById("adminProductPrice").value);
  const image = document.getElementById("adminProductImage").value.trim();
  const description = document
    .getElementById("adminProductDescription")
    .value.trim();

  if (!name || !price || !image) {
    showNotification("⚠️ يرجى ملء جميع الحقول المطلوبة", "warning");
    return;
  }

  if (!image.startsWith("img/") && !image.startsWith("img2/")) {
    showNotification("⚠️ مسار الصورة يجب أن يبدأ بـ img/ أو img2/", "warning");
    return;
  }

  const newId =
    productsData.length > 0
      ? Math.max(...productsData.map((p) => p.id)) + 1
      : 1;

  const newProduct = {
    id: newId,
    name: name,
    category: category,
    price: price,
    image: image,
    description: description,
    rating: 5,
    stock: 10,
  };

  productsData.push(newProduct);
  saveProducts();

  initializeProducts();
  loadAdminProducts();
  updateStatistics();

  document.getElementById("adminProductName").value = "";
  document.getElementById("adminProductPrice").value = "";
  document.getElementById("adminProductImage").value = "";
  document.getElementById("adminProductDescription").value = "";

  showNotification(`✅ تم إضافة "${name}" بنجاح!`, "success");
}

function editProductAdmin(index) {
  const product = productsData[index];

  const newName = prompt("✏️ أدخل الاسم الجديد:", product.name);
  if (newName && newName !== product.name) {
    product.name = newName;
  }

  const newPrice = prompt("💰 أدخل السعر الجديد:", product.price);
  if (newPrice && newPrice !== product.price) {
    product.price = parseFloat(newPrice);
  }

  const newImage = prompt("🖼️ أدخل مسار الصورة الجديد:", product.image);
  if (newImage && newImage !== product.image) {
    product.image = newImage;
  }

  saveProducts();
  initializeProducts();
  loadAdminProducts();
  showNotification("✏️ تم تحديث المنتج", "info");
}

function deleteProductAdmin(index) {
  if (
    !confirm(
      "⚠️ هل أنت متأكد من حذف هذا المنتج؟\nهذا الإجراء لا يمكن التراجع عنه."
    )
  ) {
    return;
  }

  const product = productsData[index];
  productsData.splice(index, 1);

  saveProducts();
  initializeProducts();
  loadAdminProducts();
  updateStatistics();

  showNotification(`🗑️ تم حذف "${product.name}"`, "error");
}

function updateStatistics() {
  const bags = productsData.filter((p) => p.category === "شنط").length;
  const shoes = productsData.filter((p) => p.category === "كوتشيات").length;
  const accessories = productsData.filter(
    (p) => p.category === "اكسسوارات"
  ).length;
  const total = productsData.length;

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pageViews = parseInt(localStorage.getItem("rotana_page_views") || "0");

  document.getElementById("bagsCount").textContent = bags;
  document.getElementById("shoesCount").textContent = shoes;
  document.getElementById("totalCount").textContent = total;
  document.getElementById("ordersCount").textContent = orders.length;
  document.getElementById("revenueCount").textContent =
    totalRevenue.toFixed(2) + " ج.م";
  document.getElementById("visitorsCount").textContent = pageViews;
}

function trackPageView() {
  let pageViews = parseInt(localStorage.getItem("rotana_page_views") || "0");
  pageViews++;
  localStorage.setItem("rotana_page_views", pageViews.toString());

  const analyticsEvent = {
    type: "page_view",
    page: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  let analytics = JSON.parse(localStorage.getItem("rotana_analytics") || "[]");
  analytics.push(analyticsEvent);
  localStorage.setItem("rotana_analytics", JSON.stringify(analytics));
}

function showNotification(message, type = "info") {
  const oldNotifications = document.querySelectorAll(".notification");
  oldNotifications.forEach((n) => n.remove());

  const colors = {
    success: "#25d366",
    error: "#ff4444",
    warning: "#ffaa00",
    info: "#ff69b4",
  };

  const icons = {
    success: "✅",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️",
  };

  const notification = document.createElement("div");
  notification.className = "notification";
  notification.style.background = colors[type] || colors.info;
  notification.innerHTML = `${icons[type] || "💡"} ${message}`;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function openModal(imageSrc) {
  const modal = document.getElementById("storyModal");
  const modalImg = document.getElementById("storyImg");

  modalImg.src = imageSrc;
  modalImg.alt = "صورة المنتج مكبرة";
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeStory() {
  const modal = document.getElementById("storyModal");
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

function setupScrollEffects() {
  window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");
    if (window.scrollY > 100) {
      nav.style.background = "rgba(255, 105, 180, 0.98)";
      nav.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.4)";
    } else {
      nav.style.background =
        "linear-gradient(135deg, rgba(255, 105, 180, 0.95), rgba(255, 20, 147, 0.95))";
      nav.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
    }
  });
}

function setupEventListeners() {
  document.querySelectorAll("img").forEach((img) => {
    img.onerror = function () {
      this.src =
        "https://via.placeholder.com/400x400/ff69b4/ffffff?text=صورة+غير+متاحة";
      this.style.opacity = "0.7";
    };
  });

  document.addEventListener("contextmenu", (e) => {
    if (e.target.tagName === "IMG") {
      e.preventDefault();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeStory();
      closeCheckout();
      closeUserModal();
      hideAdminPanel();
      hidePriceEditor();
    }
  });
}

function copyCoupon(code) {
  navigator.clipboard
    .writeText(code)
    .then(() => showNotification(`تم نسخ الكود: ${code}`, "success"))
    .catch((err) => {
      console.error("Failed to copy:", err);
      showNotification("فشل نسخ الكود", "error");
    });
}

async function orderProductWithImage(productId) {
  const product = productsData.find((p) => p.id === productId);
  if (!product) {
    alert("المنتج غير موجود!");
    return;
  }

  try {
    showLoading("جاري تحميل صورة المنتج...");
    updateLoadingProgress(30);

    const base64Image = await imageToBase64(product.image);
    updateLoadingProgress(70);

    const message = `📦 *طلب منتج جديد* 📦

🏷️ *اسم المنتج:* ${product.name}
🆔 *رقم المنتج:* ${product.id}
📋 *الفئة:* ${product.category}
💰 *السعر:* ${product.price} ${CONFIG.CURRENCY}

📸 *صورة المنتج:* تم إرسالها كمرفق

🕒 *وقت الطلب:* ${new Date().toLocaleString("ar-EG")}

📞 *للتواصل:* 01220513343

🎁 *شكرًا لاختيارك متجر روتانا*`;

    const whatsappURL = `https://wa.me/${
      CONFIG.WHATSAPP_NUMBER
    }?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
    updateLoadingProgress(100);

    setTimeout(() => {
      hideLoading();
      showNotification(`✅ تم إرسال طلب "${product.name}" بنجاح!`, "success");
    }, 1000);
  } catch (error) {
    hideLoading();
    console.error("خطأ في إرسال الطلب:", error);

    const fallbackMessage = `مرحبًا، أريد طلب المنتج التالي:

${product.name}
رقم المنتج: ${product.id}
الفئة: ${product.category}
السعر: ${product.price} ${CONFIG.CURRENCY}

الرجاء التواصل معي للتفاصيل.`;

    const fallbackURL = `https://wa.me/${
      CONFIG.WHATSAPP_NUMBER
    }?text=${encodeURIComponent(fallbackMessage)}`;
    window.open(fallbackURL, "_blank");
    showNotification("تم إرسال الطلب بدون صورة", "warning");
  }
}

async function imageToBase64(imageUrl) {
  if (imageCache.has(imageUrl)) {
    return imageCache.get(imageUrl);
  }

  try {
    const response = await fetch(imageUrl);
    const blob = await response.blob();

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        imageCache.set(imageUrl, base64String);
        resolve(base64String);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error("خطأ في تحميل الصورة:", error);
    throw error;
  }
}

function showLoading(message = "جاري تحضير طلبك...") {
  const overlay = document.getElementById("loadingOverlay");
  const loadingText = document.getElementById("loadingText");
  const progressBar = document.getElementById("loadingProgressBar");

  loadingText.textContent = message;
  progressBar.style.width = "0%";
  overlay.classList.add("active");
}

function updateLoadingProgress(progress) {
  const progressBar = document.getElementById("loadingProgressBar");
  progressBar.style.width = `${progress}%`;
}

function hideLoading() {
  const overlay = document.getElementById("loadingOverlay");
  overlay.classList.remove("active");
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    const swContent = `
            const CACHE_NAME = 'rotana-store-v1';
            const urlsToCache = [
              '/',
              '/index.html',
              '/logo/Eng Zaher.png'
            ];

            self.addEventListener('install', (event) => {
              event.waitUntil(
                caches.open(CACHE_NAME)
                  .then((cache) => cache.addAll(urlsToCache))
              );
            });

            self.addEventListener('fetch', (event) => {
              event.respondWith(
                caches.match(event.request)
                  .then((response) => {
                    if (response) {
                      return response;
                    }
                    return fetch(event.request);
                  })
              );
            });

            self.addEventListener('activate', (event) => {
              const cacheWhitelist = [CACHE_NAME];
              event.waitUntil(
                caches.keys().then((cacheNames) => {
                  return Promise.all(
                    cacheNames.map((cacheName) => {
                      if (!cacheWhitelist.includes(cacheName)) {
                        return caches.delete(cacheName);
                      }
                    })
                  );
                })
              );
            });
          `;

    const blob = new Blob([swContent], { type: "application/javascript" });
    const swURL = URL.createObjectURL(blob);

    navigator.serviceWorker
      .register(swURL)
      .then((registration) => {
        console.log(
          "Service Worker registered with scope:",
          registration.scope
        );
      })
      .catch((error) => {
        console.log("Service Worker registration failed:", error);
      });
  });
}

function setupTouchSwipe() {
  const carousel = document.querySelector(".carousel-images");
  let touchStartX = 0;
  let touchEndX = 0;

  carousel.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  carousel.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }
}

setupTouchSwipe();

function showAnalyticsDashboard() {
  document.getElementById("analyticsDashboard").style.display = "block";
  document.body.style.overflow = "hidden";
  loadAdvancedAnalytics();
}

function hideAnalytics() {
  document.getElementById("analyticsDashboard").style.display = "none";
  document.body.style.overflow = "auto";
}

function loadAdvancedAnalytics() {
  const container = document.getElementById("advancedAnalytics");

  let analytics = JSON.parse(localStorage.getItem("rotana_analytics") || "[]");
  const pageViews = analytics.filter((e) => e.type === "page_view").length;

  const today = new Date().toDateString();
  const todaySales = orders.filter(
    (order) => new Date(order.date).toDateString() === today
  ).length;

  const conversionRate =
    orders.length > 0
      ? Math.round((orders.length / pageViews) * 10000) / 100
      : 0;

  const avgOrderValue =
    orders.length > 0
      ? orders.reduce((sum, order) => sum + order.total, 0) / orders.length
      : 0;

  container.innerHTML = `
          <div class="stats-grid">
            <div class="stat-card">
              <h3>معدل التحويل</h3>
              <p style="font-size: 28px; font-weight: bold; color: #25d366;">${conversionRate}%</p>
            </div>
            <div class="stat-card">
              <h3>مبيعات اليوم</h3>
              <p style="font-size: 28px; font-weight: bold; color: #ff69b4;">${todaySales}</p>
            </div>
            <div class="stat-card">
              <h3>متوسط قيمة الطلب</h3>
              <p style="font-size: 28px; font-weight: bold; color: #ffcc00;">${avgOrderValue.toFixed(
                2
              )} ج.م</p>
            </div>
            <div class="stat-card">
              <h3>العملاء النشطين</h3>
              <p style="font-size: 28px; font-weight: bold; color: #4285f4;">${
                currentUser ? 1 : 0
              }</p>
            </div>
            <div class="stat-card">
              <h3>التقييم العام</h3>
              <p style="font-size: 28px; font-weight: bold; color: #ffaa00;">4.7/5</p>
            </div>
            <div class="stat-card">
              <h3>زمن التحميل</h3>
              <p style="font-size: 28px; font-weight: bold; color: #00bcd4;">1.2s</p>
            </div>
          </div>
          
          <div style="margin-top: 30px; background: rgba(255,255,255,0.1); padding: 20px; border-radius: 15px;">
            <h3 style="color: #ff69b4;">📊 تحليل المنتجات الأكثر مبيعاً</h3>
            <div id="topProductsChart" style="margin-top: 20px;">
              ${getTopProductsChart()}
            </div>
          </div>
        `;
}

function getTopProductsChart() {
  const productSales = {};
  orders.forEach((order) => {
    order.items.forEach((item) => {
      productSales[item.id] = (productSales[item.id] || 0) + item.quantity;
    });
  });

  const topProducts = Object.entries(productSales)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  if (topProducts.length === 0) {
    return '<p style="text-align: center; color: #888;">لا توجد بيانات مبيعات بعد</p>';
  }

  let html = "";
  topProducts.forEach(([productId, sales]) => {
    const product = productsData.find((p) => p.id === parseInt(productId));
    if (product) {
      const percentage =
        (sales / Math.max(...topProducts.map((p) => p[1]))) * 100;
      html += `
              <div style="margin-bottom: 15px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                  <span>${product.name}</span>
                  <span>${sales} مبيع</span>
                </div>
                <div style="background: rgba(255,255,255,0.1); height: 10px; border-radius: 5px; overflow: hidden;">
                  <div style="width: ${percentage}%; height: 100%; background: linear-gradient(90deg, #ff69b4, #ff1493);"></div>
                </div>
              </div>
            `;
    }
  });

  return html;
}
let deferredPrompt;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;

  setTimeout(() => {
    if (deferredPrompt) {
      showNotification("💖 يمكنك تثبيت التطبيق لاستخدامه دون اتصال", "info");
    }
  }, 5000);
});

function installPWA() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === "accepted") {
        console.log("User accepted the install prompt");
      } else {
        console.log("User dismissed the install prompt");
      }
      deferredPrompt = null;
    });
  }
}
