// API Base URL: localhost during local development, Render in production
const API_BASE =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1" ||
  window.location.protocol === "file:"
    ? "http://localhost:5000"
    : "https://indian-cafe-management-system.onrender.com";

// Menu data
const menuCategories = [
  {
    title: "Hot Beverages",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>`,
    items: [
      {
        id: "hb1",
        name: "Masala Chai",
        price: 25,
        description:
          "Traditional Indian spiced tea with aromatic blend of spices",
      },
      {
        id: "hb2",
        name: "Filter Coffee",
        price: 40,
        description: "Authentic South Indian style coffee decoction with milk",
      },
      {
        id: "hb3",
        name: "Adrak Tulsi Chai",
        price: 30,
        description: "Refreshing ginger-tulsi tea for immunity",
      },
      {
        id: "hb4",
        name: "Green Tea",
        price: 35,
        description: "Pure green tea leaves with natural antioxidants",
      },
      {
        id: "hb5",
        name: "Kesar Badam Milk",
        price: 60,
        description: "Rich saffron and almond flavored milk",
      },
    ],
  },
  {
    title: "Cold Beverages",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" x2="6" y1="1" y2="4"/><line x1="10" x2="10" y1="1" y2="4"/><line x1="14" x2="14" y1="1" y2="4"/></svg>`,
    items: [
      {
        id: "cb1",
        name: "Cold Coffee",
        price: 60,
        description: "Creamy blended coffee with ice cream",
      },
      {
        id: "cb2",
        name: "Ice Tea",
        price: 50,
        description: "Refreshing black tea served with ice and lemon",
      },
      {
        id: "cb3",
        name: "Lassi",
        price: 55,
        description: "Choose from Sweet, Salted, or Mango flavors",
      },
      {
        id: "cb4",
        name: "Nimbu Pani",
        price: 30,
        description: "Refreshing Indian lemonade with mint and spices",
      },
      {
        id: "cb5",
        name: "Mint Mojito",
        price: 65,
        description: "Fresh mint leaves muddled with lime and soda",
      },
    ],
  },
  {
    title: "Snacks & Quick Bites",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M12 5v3"/><path d="M5 8h14"/><path d="M15.54 11.29l-9.54 9.54"/><path d="M18.5 18.5l-3-3"/><path d="M2 12h10"/><path d="M2 12a10 10 0 0 0 20 0"/><path d="M12 2a10 10 0 0 0-8 4"/></svg>`,
    items: [
      {
        id: "sb1",
        name: "Vada Pav",
        price: 20,
        description:
          "Mumbai's favorite street food - spiced potato fritter in bun",
      },
      {
        id: "sb2",
        name: "Samosa",
        price: 25,
        description: "2 pieces of crispy pastry filled with spiced potatoes",
      },
      {
        id: "sb3",
        name: "Paneer Kathi Roll",
        price: 75,
        description: "Grilled flatbread wrapped with spiced cottage cheese",
      },
      {
        id: "sb4",
        name: "Chole Bhature",
        price: 90,
        description: "Fluffy fried bread with spiced chickpea curry",
      },
      {
        id: "sb5",
        name: "Mumbai-Style Sandwich",
        price: 60,
        description: "Grilled sandwich with vegetables and chutney",
      },
      {
        id: "sb6",
        name: "Dhokla",
        price: 45,
        description: "Steamed Gujarati snack made from fermented batter",
      },
    ],
  },
  {
    title: "Desserts",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>`,
    items: [
      {
        id: "d1",
        name: "Rasmalai",
        price: 70,
        description: "Soft cottage cheese dumplings in saffron milk",
      },
      {
        id: "d2",
        name: "Gulab Jamun",
        price: 55,
        description: "Deep-fried milk solids in sugar syrup",
      },
      {
        id: "d3",
        name: "Malai Kulfi",
        price: 45,
        description: "Traditional Indian ice cream with nuts",
      },
      {
        id: "d4",
        name: "Gajar Ka Halwa",
        price: 60,
        description: "Traditional carrot pudding with nuts and cardamom",
      },
      {
        id: "d5",
        name: "Rabri",
        price: 65,
        description: "Condensed milk dessert with layers of malai",
      },
      {
        id: "d6",
        name: "Jalebi",
        price: 40,
        description: "Crispy spiral sweets soaked in saffron syrup",
      },
    ],
  },
];

// Cart state
let cart = {
  items: [],
  total: 0,
};

// Add this near the top of your script.js
const broadcastChannel = new BroadcastChannel("menu-update");

broadcastChannel.onmessage = (event) => {
  if (event.data.type === "UPDATE_MENU") {
    const activeBtn = document.querySelector("#menu-categories .menu-tab-btn.is-active");
    const activeTitle = activeBtn?.querySelector("span")?.textContent;
    const activeCategory =
      menuCategories.find((cat) => cat.title === activeTitle) || menuCategories[0];
    displayMenuItems(activeCategory);
  }
};

// ================= DOM Elements =================
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");
const menuCategoriesContainer = document.getElementById("menu-categories");
const menuItemsContainer = document.getElementById("menu-items");
const cartContainer = document.getElementById("cart-container");
const cartButton = document.getElementById("cart-button");
const mobileCartButton = document.getElementById("mobile-cart-button");
const cartCount = document.getElementById("cart-count");
const mobileCartCount = document.getElementById("mobile-cart-count");
const currentYearElement = document.getElementById("current-year");
const toastContainer = document.getElementById("toast-container");
const menuList = document.getElementById("menu-list");
const cartDrawer = document.getElementById("cart-drawer");
const cartDrawerBackdrop = document.getElementById("cart-drawer-backdrop");
const closeCartDrawerBtn = document.getElementById("close-cart-drawer");
const drawerCartItems = document.getElementById("drawer-cart-items");
const drawerSubtotal = document.getElementById("drawer-subtotal");
const drawerCheckoutJump = document.getElementById("drawer-checkout-jump");

// ================= Set Current Year =================
currentYearElement.textContent = new Date().getFullYear();

// ================= Mobile Menu handled by initPillNav =================

// ================= Init Menu Buttons =================
function initMenuCategories() {
  menuCategoriesContainer.innerHTML = "";

  menuCategories.forEach((category, index) => {
    const button = document.createElement("button");
    button.className = `menu-tab-btn${index === 0 ? " is-active" : ""}`;
    button.type = "button";
    button.innerHTML = `${category.icon}<span>${category.title}</span>`;

    button.addEventListener("click", () => {
      document
        .querySelectorAll("#menu-categories .menu-tab-btn")
        .forEach((btn) => {
          btn.classList.remove("is-active");
        });
      button.classList.add("is-active");

      displayMenuItems(category);
    });

    menuCategoriesContainer.appendChild(button);
  });

  displayMenuItems(menuCategories[0]);
}

// ================= Display Items =================
let activeMenuRequest = 0;

function renderMenuItemCards(items, categoryTitle) {
  menuItemsContainer.innerHTML = "";

  if (items.length === 0) {
    menuItemsContainer.innerHTML =
      '<p class="text-center py-8" style="color: var(--text-soft);">No menu items found.</p>';
    return;
  }

  items.forEach((item, idx) => {
    const itemElement = document.createElement("div");
    itemElement.className = "menu-card";
    itemElement.style.animationDelay = `${idx * 45}ms`;
    itemElement.innerHTML = `
      <div>
        <div class="menu-card-top">
          <div>
            <span class="menu-card-tag">${categoryTitle}</span>
            <h3 class="menu-card-title">${item.name}</h3>
          </div>
          <span class="menu-card-price">₹${item.price}</span>
        </div>
        <p class="menu-card-desc">${item.description}</p>
      </div>
      <button class="add-to-cart-btn menu-add-btn" type="button"
        data-id="${item._id || item.id}"
        data-name="${item.name}"
        data-price="${item.price}">
        <span>+ Add to Order</span>
      </button>
    `;
    menuItemsContainer.appendChild(itemElement);
  });

  // Add event listeners for Add to Cart buttons
  menuItemsContainer.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.getAttribute("data-id");
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));
      addToCart({ id, name, price });
      if (cartButton && typeof cartButton.animate === "function") {
        cartButton.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.12, 0.88)", offset: 0.35 },
            { transform: "scale(1)" },
          ],
          { duration: 360, easing: "ease-out" },
        );
      }
    });
  });
}

async function displayMenuItems(category) {
  const requestId = ++activeMenuRequest;
  const staticItems =
    menuCategories.find((cat) => cat.title === category.title)?.items || [];

  // Render static items immediately so the menu never blocks on backend cold-starts
  renderMenuItemCards(staticItems, category.title);

  try {
    const response = await fetch(`${API_BASE}/menu`);
    if (!response.ok || requestId !== activeMenuRequest) return;
    const dbMenuItems = await response.json();
    if (requestId !== activeMenuRequest) return;
    const dynamicItems = dbMenuItems.filter(
      (item) => item.category === category.title,
    );
    if (dynamicItems.length > 0) {
      renderMenuItemCards([...staticItems, ...dynamicItems], category.title);
    }
  } catch (error) {
    console.warn("Backend not available, showing only static items.");
  }
}

// ================= Cart Functions =================
function addToCart(item) {
  const existing = cart.items.find((i) => i.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.items.push({ ...item, quantity: 1 });
  }
  cart.total += item.price;
  updateCartDisplay();
  showToast(`${item.name} added to cart`, "success");
}

function updateQuantity(id, quantity) {
  const item = cart.items.find((i) => i.id === id);
  if (!item || quantity < 1) return;
  const diff = quantity - item.quantity;
  item.quantity = quantity;
  cart.total += item.price * diff;
  updateCartDisplay();
}

function removeItem(id) {
  const index = cart.items.findIndex((i) => i.id === id);
  if (index === -1) return;
  cart.total -= cart.items[index].price * cart.items[index].quantity;
  cart.items.splice(index, 1);
  updateCartDisplay();
  showToast("Item removed from cart", "success");
}

function clearCart() {
  cart.items = [];
  cart.total = 0;
  updateCartDisplay();
}

function renderCartItemRows() {
  if (cart.items.length === 0) {
    return `
      <div class="cart-empty-state">
        <div class="cart-empty-icon">☕</div>
        <p style="margin:0;font-weight:600;color:#1c1209;">Your cart is empty</p>
        <p style="margin:0.35rem 0 0;font-size:0.86rem;">Add fresh chai, cold coffee, or snacks to start your table order.</p>
        <a href="#menu" class="cart-empty-cta" data-close-drawer-link="true">Browse Menu</a>
      </div>
    `;
  }

  let html = '<div class="cart-items-list">';
  cart.items.forEach((item) => {
    html += `
      <div class="cart-item-row">
        <div>
          <h4 class="cart-item-name">${item.name}</h4>
          <p class="cart-item-price">₹${item.price} × ${item.quantity} = ₹${(item.price * item.quantity).toFixed(0)}</p>
        </div>
        <div class="cart-qty-controls">
          <button class="quantity-decrease cart-qty-btn" type="button" aria-label="Decrease quantity" data-id="${item.id}">−</button>
          <span class="cart-qty-val">${item.quantity}</span>
          <button class="quantity-increase cart-qty-btn" type="button" aria-label="Increase quantity" data-id="${item.id}">+</button>
          <button class="remove-item cart-remove-btn" type="button" aria-label="Remove item" data-id="${item.id}">✕</button>
        </div>
      </div>
    `;
  });
  html += "</div>";
  return html;
}

function bindCartRowListeners(root) {
  if (!root) return;
  root.querySelectorAll(".quantity-decrease").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = cart.items.find(
        (i) => i.id === btn.getAttribute("data-id"),
      );
      if (!item) return;
      if (item.quantity <= 1) removeItem(item.id);
      else updateQuantity(item.id, item.quantity - 1);
    });
  });
  root.querySelectorAll(".quantity-increase").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = cart.items.find(
        (i) => i.id === btn.getAttribute("data-id"),
      );
      if (item) updateQuantity(item.id, item.quantity + 1);
    });
  });
  root.querySelectorAll(".remove-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeItem(btn.getAttribute("data-id"));
    });
  });
  root.querySelectorAll("[data-close-drawer-link]").forEach((a) => {
    a.addEventListener("click", () => closeCartDrawer());
  });
}

function updateCartDisplay() {
  const count = cart.items.reduce((sum, i) => sum + i.quantity, 0);
  if (cartButton) {
    cartButton.setAttribute(
      "aria-label",
      `Cart, ${count} item${count === 1 ? "" : "s"}`,
    );
  }
  if (count > 0) {
    if (cartCount) {
      cartCount.textContent = count;
      cartCount.classList.remove("hidden");
    }
    if (mobileCartCount) {
      mobileCartCount.textContent = count;
      mobileCartCount.classList.remove("hidden");
    }
  } else {
    if (cartCount) cartCount.classList.add("hidden");
    if (mobileCartCount) mobileCartCount.classList.add("hidden");
  }

  const rowsHtml = renderCartItemRows();

  if (drawerCartItems) {
    drawerCartItems.innerHTML = rowsHtml;
    bindCartRowListeners(drawerCartItems);
  }
  if (drawerSubtotal) {
    drawerSubtotal.textContent = `₹${cart.total.toFixed(2)}`;
  }

  if (cartContainer) {
    if (cart.items.length === 0) {
      cartContainer.innerHTML = rowsHtml;
    } else {
      cartContainer.innerHTML = `
        ${rowsHtml}
        <div class="cart-summary-box">
          <div class="cart-total-row">
            <span>Order Total</span>
            <span class="cart-total-amount">₹${cart.total.toFixed(2)}</span>
          </div>
          <div class="cart-table-row">
            <label for="table-number-input" class="cart-table-label">Table Number</label>
            <input id="table-number-input" type="text" placeholder="e.g., 5A" class="cart-table-input" />
          </div>
          <button id="checkout-button" class="cart-checkout-btn" type="button">Place Table Order</button>
        </div>
      `;

      bindCartRowListeners(cartContainer);
      document
        .getElementById("checkout-button")
        ?.addEventListener("click", () => {
          if (!isLoggedIn()) {
            openAuthModal(true);
          } else {
            checkout();
          }
        });
    }
  }
}

// ================= Slide-Over Cart Drawer =================
function openCartDrawer() {
  if (!cartDrawer) return;
  cartDrawer.classList.remove("hidden");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCartDrawer() {
  if (!cartDrawer) return;
  cartDrawer.classList.add("hidden");
  cartDrawer.setAttribute("aria-hidden", "true");
}

if (closeCartDrawerBtn)
  closeCartDrawerBtn.addEventListener("click", closeCartDrawer);
if (cartDrawerBackdrop)
  cartDrawerBackdrop.addEventListener("click", closeCartDrawer);
if (drawerCheckoutJump) {
  drawerCheckoutJump.addEventListener("click", () => {
    closeCartDrawer();
    const contactSection = document.getElementById("contact");
    if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const tableInput = document.getElementById("table-number-input");
      if (tableInput) tableInput.focus();
    }, 450);
  });
}

// ================= Toast Notification =================
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = message;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = "slideOut 0.3s ease-in forwards";
    setTimeout(() => {
      toastContainer.removeChild(toast);
    }, 300);
  }, 3000);
}

// ================= Cart Drawer Trigger =================
if (cartButton) {
  cartButton.addEventListener("click", () => {
    openCartDrawer();
  });
}

if (mobileCartButton) {
  mobileCartButton.addEventListener("click", () => {
    if (mobileMenu) mobileMenu.classList.add("hidden");
    openCartDrawer();
  });
}

// ================= Init =================
document.addEventListener("DOMContentLoaded", () => {
  initMenuCategories();
  updateCartDisplay();
  updateLoginBtn(); // Show correct Login/Logout state on page load
  initPillNav();
  initNocturneHero();
  initGoogleAuth();
});

// ==================== AUTHENTICATION MODAL ====================
const authModal = document.getElementById("auth-modal");
const closeAuthModalBtn = document.getElementById("close-auth-modal");
const loginBtn = document.getElementById("login-btn");
const mobileLoginBtn = document.getElementById("mobile-login-btn");
const orderBtn = document.getElementById("order-btn");
const modalTitle = document.getElementById("modal-title");
const authForm = document.getElementById("auth-form");
const authEmailInput = document.getElementById("auth-email");
const authSubmitBtn = document.getElementById("auth-submit-btn");
const togglePasswordBtn = document.getElementById("toggle-password-btn");
const authFooter = document.getElementById("auth-footer");
const authFooterText = document.getElementById("auth-footer-text");
const authFooterAction = document.getElementById("auth-footer-action");
const googleAuthSection = document.getElementById("google-auth-section");
const googleSigninBtn = document.getElementById("google-signin-btn");
const googleFallbackBtn = document.getElementById("google-fallback-btn");

let isLoginMode = true;
let googleInitialized = false;
let googleStatusReason = "not_checked";

// Helper for JWT storage
function storeToken(token) {
  localStorage.setItem("jwtToken", token);
}
function getToken() {
  return localStorage.getItem("jwtToken");
}
function clearToken() {
  localStorage.removeItem("jwtToken");
}
function isLoggedIn() {
  return !!getToken();
}

function showCredentialsStep(loginMode = true) {
  isLoginMode = loginMode;
  authForm.classList.remove("hidden");
  if (authFooter) authFooter.classList.remove("hidden");
  if (googleAuthSection) googleAuthSection.classList.remove("hidden");

  const pwEl = document.getElementById("auth-password");
  if (pwEl) pwEl.type = "password";

  modalTitle.textContent = loginMode ? "Sign in" : "Create an account";
  authSubmitBtn.textContent = loginMode ? "Log in" : "Create account";

  // Update footer text and action label
  if (authFooterText && authFooterAction) {
    if (loginMode) {
      authFooterText.textContent = "New here?";
      authFooterAction.textContent = "Create an account";
    } else {
      authFooterText.textContent = "Already have an account?";
      authFooterAction.textContent = "Log in";
    }
  }
}

// Open modal (login or signup)
function openAuthModal(loginMode = true) {
  authModal.classList.remove("hidden");
  showCredentialsStep(loginMode);
  if (!googleInitialized) initGoogleAuth();
}

// Close modal
function closeAuthModal() {
  authModal.classList.add("hidden");
  authForm.reset();
}

async function initGoogleAuth() {
  if (googleInitialized || !googleSigninBtn) return;
  if (window.location.protocol === "file:") {
    googleStatusReason = "file_protocol";
    return;
  }
  try {
    const res = await fetch(`${API_BASE}/api/auth-config`);
    if (!res.ok) {
      googleStatusReason = "backend_error";
      return;
    }
    const { googleClientId } = await res.json();
    if (!googleClientId) {
      googleStatusReason = "missing_client_id";
      return;
    }

    const renderGoogleBtn = () => {
      if (!window.google?.accounts?.id || googleInitialized) return false;
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: handleGoogleCredentialResponse,
      });
      googleSigninBtn.innerHTML = "";
      window.google.accounts.id.renderButton(googleSigninBtn, {
        theme: "outline",
        size: "large",
        shape: "rectangular",
        text: "continue_with",
        width: 318,
      });
      googleInitialized = true;
      googleStatusReason = "ready";
      if (googleAuthSection) {
        googleAuthSection.classList.remove("hidden");
      }
      return true;
    };

    if (!renderGoogleBtn()) {
      googleStatusReason = "gsi_loading";
      let attempts = 0;
      const timer = setInterval(() => {
        attempts += 1;
        if (renderGoogleBtn()) {
          clearInterval(timer);
        } else if (attempts >= 20) {
          googleStatusReason = "gsi_unavailable";
          clearInterval(timer);
        }
      }, 250);
    }
  } catch (err) {
    googleStatusReason = "backend_unreachable";
    console.warn("Could not load Google auth config.");
  }
}

if (googleFallbackBtn) {
  googleFallbackBtn.addEventListener("click", async () => {
    await initGoogleAuth();
    if (googleInitialized) return;
    if (googleStatusReason === "file_protocol") {
      showToast(
        "Open the site over http://localhost (e.g. Live Server), not file://, to use Google Sign-In.",
        "error",
      );
    } else if (googleStatusReason === "missing_client_id") {
      showToast(
        "Add GOOGLE_CLIENT_ID to backend/.env and restart the backend to enable Google Sign-In.",
        "error",
      );
    } else if (googleStatusReason === "backend_unreachable" || googleStatusReason === "backend_error") {
      showToast(
        "Cannot reach the backend server. Start the backend on port 5000 first.",
        "error",
      );
    } else {
      showToast(
        "Google Sign-In is still loading or blocked by the browser.",
        "error",
      );
    }
  });
}

async function handleGoogleCredentialResponse(response) {
  try {
    const res = await fetch(`${API_BASE}/api/google-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential: response.credential }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Google Sign-In failed");
    storeToken(data.token);
    showToast("Signed in with Google!", "success");
    closeAuthModal();
    updateLoginBtn();
  } catch (err) {
    showToast(err.message, "error");
  }
}
// Toggle Login/Logout button based on auth state
function updateLoginBtn() {
  const buttons = [loginBtn, mobileLoginBtn].filter(Boolean);
  buttons.forEach((btn) => {
    if (isLoggedIn()) {
      btn.textContent = "Logout";
      btn.classList.add("is-logged-in");
    } else {
      btn.textContent = "Login";
      btn.classList.remove("is-logged-in");
    }
  });
}

[loginBtn, mobileLoginBtn].forEach((btn) => {
  if (!btn) return;
  btn.addEventListener("click", () => {
    if (isLoggedIn()) {
      clearToken();
      updateLoginBtn();
      showToast("Logged out successfully.", "success");
    } else {
      openAuthModal(true);
    }
    if (mobileMenu) mobileMenu.classList.add("hidden");
  });
});
orderBtn &&
  orderBtn.addEventListener("click", () => {
    if (!isLoggedIn()) {
      openAuthModal(true);
    } else {
      // Scroll to cart/checkout area
      const contactSection = document.getElementById("contact");
      if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
    }
  });
closeAuthModalBtn &&
  closeAuthModalBtn.addEventListener("click", closeAuthModal);
// wire footer action button (toggles between create account and login)
if (authFooterAction) {
  authFooterAction.addEventListener("click", () => {
    openAuthModal(!isLoginMode);
  });
}
if (authModal) {
  authModal.addEventListener("click", (e) => {
    if (e.target === authModal) closeAuthModal();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeAuthModal();
    closeCartDrawer();
  }
});

if (togglePasswordBtn) {
  togglePasswordBtn.addEventListener("click", () => {
    const pwEl = document.getElementById("auth-password");
    if (!pwEl) return;
    const isHidden = pwEl.type === "password";
    pwEl.type = isHidden ? "text" : "password";
    togglePasswordBtn.setAttribute(
      "aria-label",
      isHidden ? "Hide password" : "Show password",
    );
  });
}

// Login/Signup form submit
if (authForm) {
  authForm.onsubmit = async function (event) {
    event.preventDefault();
    const emailEl = document.getElementById("auth-email");
    const passwordEl = document.getElementById("auth-password");
    const email = emailEl ? emailEl.value.trim() : "";
    const password = passwordEl ? passwordEl.value : "";
    authSubmitBtn.disabled = true;
    authSubmitBtn.textContent = isLoginMode
      ? "Logging in..."
      : "Creating account...";
    try {
      const url = isLoginMode
        ? `${API_BASE}/api/login`
        : `${API_BASE}/api/register`;

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Auth failed");

      storeToken(data.token);
      showToast(
        isLoginMode ? "Logged in!" : "Account created! Welcome to Chai Theory.",
        "success",
      );
      closeAuthModal();
      updateLoginBtn();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      authSubmitBtn.disabled = false;
      authSubmitBtn.textContent = isLoginMode ? "Log in" : "Create account";
    }
  };
}

// ==================== JWT-AUTH ORDERS ====================
async function checkout() {
  if (cart.items.length === 0) {
    showToast("Your cart is empty!", "error");
    return;
  }
  const tableInput = document.getElementById("table-number-input");
  const tableNumber = tableInput ? tableInput.value.trim() : "";
  if (!tableNumber) {
    showToast(
      "Please enter your table number before placing the order!",
      "error",
    );
    if (tableInput) tableInput.focus();
    return;
  }
  if (!isLoggedIn()) {
    openAuthModal(true);
    return;
  }
  const total = cart.total;
  try {
    const token = getToken();
    const response = await fetch(`${API_BASE}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cart.items,
          total,
          tableNumber,
        }),
      },
    );
    if (!response.ok)
      throw new Error(
        (await response.json()).error || "Order submission failed",
      );
    const data = await response.json();
    showToast("Order placed successfully!", "success");
    clearCart();
    if (tableInput) tableInput.value = "";
    console.log("✅ Order saved:", data);
  } catch (error) {
    if (error.message.match(/token|authoriz/i)) {
      clearToken();
      showToast("Session expired. Please login again.", "error");
      openAuthModal(true);
    } else {
      console.error("❌ Order failed:", error);
      showToast("Something went wrong. Try again!", "error");
    }
  }
}

// ==================== 3D ORBIT CIRCULAR CAROUSEL HERO ====================
function initNocturneHero() {
  const root = document.getElementById("circular-carousel");
  const stage = document.getElementById("cc-stage");
  const camera = document.getElementById("cc-camera");
  const ring = document.getElementById("cc-ring");
  if (!root || !stage || !camera || !ring) return;

  const liveEl = document.getElementById("cc-live");
  const prevBtn = document.getElementById("cc-prev");
  const nextBtn = document.getElementById("cc-next");

  const SPECIAL_ITEMS = [
    {
      id: "hb1",
      title: "Masala Chai",
      subtitle: "Hot Beverages",
      price: 25,
      src: "./assets/specials/masala-chai.webp",
      alt: "Steaming fluted glass of Masala Chai with whole cardamom, cinnamon and star anise",
    },
    {
      id: "cb1",
      title: "Cold Coffee",
      subtitle: "Cold Beverages",
      price: 60,
      src: "./assets/specials/cold-coffee.webp",
      alt: "Creamy iced Cold Coffee with swirling milk ribbons, ice cubes and coffee beans",
    },
    {
      id: "sb4",
      title: "Chole Bhature",
      subtitle: "Snacks & Quick Bites",
      price: 90,
      src: "./assets/specials/chole-bhature.webp",
      alt: "Golden puffy bhature paired with rich spiced Punjabi chole",
    },
    {
      id: "d4",
      title: "Gajar Ka Halwa",
      subtitle: "Desserts",
      price: 60,
      src: "./assets/specials/Gajar-halawa.webp",
      alt: "Warm ghee-roasted carrot halwa topped with cashews and khoya",
    },
    {
      id: "hb2",
      title: "Filter Coffee",
      subtitle: "Hot Beverages",
      price: 40,
      src: "./assets/specials/filter-coffee.webp",
      alt: "South Indian brass tumbler and dabarah overflowing with frothy Filter Coffee",
    },
    {
      id: "cb5",
      title: "Mint Mojito",
      subtitle: "Cold Beverages",
      price: 65,
      src: "./assets/specials/mint-mojito.webp",
      alt: "Sparkling iced Mint Mojito with fresh mint leaves and lime slices",
    },
    {
      id: "sb1",
      title: "Vada Pav",
      subtitle: "Snacks & Quick Bites",
      price: 20,
      src: "./assets/specials/vada-pav.webp",
      alt: "Mumbai spiced potato vada in buttered pav with green chili and chutney",
    },
    {
      id: "d1",
      title: "Rasmalai",
      subtitle: "Desserts",
      price: 70,
      src: "./assets/specials/rasmalai.webp",
      alt: "Chilled saffron-milk Rasmalai garnished with pistachios and almonds",
    },
  ];

  // Orbit preset constants (4:5 portrait, full-screen scale)
  const count = SPECIAL_ITEMS.length;
  const cardW = 340;
  const cardH = 425;
  const gap = 26;
  const tilt = -13;
  const perspective = 1650;
  const spread = 1.24;
  const speed = 14;
  const momentum = 0.6;
  const parallax = 0.3;
  const stretch = 0.5;
  const depthFade = 0.34;
  const DRAG_THRESHOLD = 5;
  const SPRING = 118;
  const SETTLE_SPEED = 9;
  const INTRO_RISE_MS = 1400;
  const TO_RAD = Math.PI / 180;

  const step = 360 / count;
  const pitch = (cardW + gap) * spread;
  const chord = pitch / (2 * Math.sin(Math.PI / Math.max(count, 3)));
  const radius = Math.max(chord, cardW * 0.6);

  const reducedMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isReduced = () => reducedMQ.matches;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const wrap = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180;
  const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);

  const rotateX = (p, deg) => {
    const r = deg * TO_RAD;
    const c = Math.cos(r);
    const s = Math.sin(r);
    return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c];
  };
  const rotateY = (p, deg) => {
    const r = deg * TO_RAD;
    const c = Math.cos(r);
    const s = Math.sin(r);
    return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
  };

  // Build 8 orbit cards (1 tile each in orbit billboard mode -> ultra lag-free)
  ring.innerHTML = "";
  const cardRefs = SPECIAL_ITEMS.map((item, index) => {
    const card = document.createElement("div");
    card.className = `circular-carousel__card${index === 0 ? " is-front" : ""}`;
    card.setAttribute("data-cc-index", String(index));
    card.setAttribute("role", "group");
    card.setAttribute("aria-roledescription", "slide");
    card.setAttribute("aria-label", `${item.title}, ${index + 1} of ${count}`);

    const tile = document.createElement("div");
    tile.className = "circular-carousel__tile";
    tile.style.left = `${-cardW / 2}px`;
    tile.style.top = `${-cardH / 2}px`;
    tile.style.width = `${cardW}px`;
    tile.style.height = `${cardH}px`;
    tile.setAttribute("aria-hidden", "true");

    const frame = document.createElement("div");
    frame.className = "circular-carousel__frame";
    frame.style.height = `${cardH}px`;
    frame.style.borderRadius = "var(--cc-radius)";

    const img = document.createElement("img");
    img.className = "circular-carousel__photo";
    img.src = item.src;
    img.alt = "";
    img.draggable = false;
    img.decoding = "async";
    img.style.left = "0px";
    img.style.top = "0px";
    img.style.width = `${cardW}px`;
    img.style.height = `${cardH}px`;

    const shade = document.createElement("div");
    shade.className = "circular-carousel__shade";

    frame.appendChild(img);
    frame.appendChild(shade);
    tile.appendChild(frame);
    card.appendChild(tile);
    ring.appendChild(card);
    return card;
  });

  const state = {
    angle: 0,
    velocity: 0,
    target: null,
    dir: -1, // left drift
    press: null,
    drag: false,
    hover: false,
    pointer: { inside: false, x: 0, y: 0 },
    yaw: 0,
    pitch: 0,
    intro: null,
    introDone: false,
    holdUntil: 0,
    suppressClick: false,
    wheelTimer: 0,
    fit: 1,
    shift: 0,
    drop: 0,
    last: 0,
    ready: false,
    active: 0,
  };

  function updateSpotlight(index) {
    state.active = index;
    const item = SPECIAL_ITEMS[index] || SPECIAL_ITEMS[0];
    cardRefs.forEach((c, i) => c.classList.toggle("is-front", i === index));
    if (liveEl) liveEl.textContent = `${item.title}, ${index + 1} of ${count}`;
  }
  updateSpotlight(0);

  let raf = 0;
  let visible = true;

  const nearest = (angle) => Math.round(angle / step) * step;

  function measure() {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const targetWidth =
      rect.width <= 680 ? rect.width * 2.45 : rect.width * 0.96;
    const height = rect.height * 0.92;
    const corners = [
      [-cardW / 2, -cardH / 2],
      [cardW / 2, -cardH / 2],
      [-cardW / 2, cardH / 2],
      [cardW / 2, cardH / 2],
    ];
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    for (let a = -180; a <= 180; a += 7.5) {
      for (const [cx, cy] of corners) {
        const c = rotateY([0, 0, radius], a);
        const p = rotateX([c[0] + cx, cy, c[2]], tilt);
        const pz = p[2] - radius;
        if (pz >= perspective * 0.95) continue;
        const k = perspective / (perspective - pz);
        minX = Math.min(minX, p[0] * k);
        maxX = Math.max(maxX, p[0] * k);
        minY = Math.min(minY, p[1] * k);
        maxY = Math.max(maxY, p[1] * k);
      }
    }
    const spanX = Math.max(maxX - minX, 1);
    const spanY = Math.max(maxY - minY, 1);
    const fit = Math.min(1.65, targetWidth / spanX, height / spanY);
    state.fit = fit;
    state.shift = -((minY + maxY) / 2) * fit;
    state.drop = (rect.height / fit) * 0.55 + cardH;
    stage.style.perspective = `${perspective}px`;
    stage.style.transform = `translate3d(0, ${state.shift}px, 0) scale(${fit})`;
  }

  function introLift(elapsed, landing) {
    if (!state.intro) return 0;
    const reach = Math.abs(wrap(landing + state.angle));
    const delay = (reach / 180) * 480;
    const p = easeOutQuint(clamp((elapsed - delay) / 900, 0, 1));
    return (1 - p) * state.drop;
  }

  function advance(dt, now) {
    const reduced = isReduced();
    if (!state.introDone && state.ready) {
      if (!state.intro) {
        if (reduced) state.introDone = true;
        else state.intro = { start: now };
      }
      if (state.intro && now - state.intro.start >= INTRO_RISE_MS) {
        state.intro = null;
        state.introDone = true;
      }
    }

    const paused =
      state.hover || state.drag || now < state.holdUntil || reduced;
    const cruise = !paused && !state.intro ? speed * state.dir : 0;
    let busy = Boolean(state.intro) || state.drag;

    if (state.drag || state.intro) {
      state.velocity = state.drag ? state.velocity : 0;
    } else if (state.target !== null) {
      let remaining = dt;
      const damping = 2 * Math.sqrt(SPRING);
      while (remaining > 0) {
        const h = Math.min(remaining, 1 / 240);
        const accel =
          SPRING * (state.target - state.angle) - damping * state.velocity;
        state.velocity += accel * h;
        state.angle += state.velocity * h;
        remaining -= h;
      }
      if (
        Math.abs(state.target - state.angle) < 0.004 &&
        Math.abs(state.velocity) < 0.03
      ) {
        state.angle = state.target;
        state.velocity = 0;
        state.target = null;
      }
      busy = true;
    } else {
      const tau = 0.18 + momentum * 1.5;
      state.velocity += (cruise - state.velocity) * (1 - Math.exp(-dt / tau));
      state.angle += state.velocity * dt;
      if (cruise === 0 && Math.abs(state.velocity) < SETTLE_SPEED) {
        state.target = nearest(state.angle);
      }
      busy =
        busy ||
        cruise !== 0 ||
        Math.abs(state.velocity) > 0.01 ||
        state.target !== null;
    }

    if (now < state.holdUntil) busy = true;

    const pEase = 1 - Math.exp(-dt / 0.35);
    const pFactor = reduced ? 0 : parallax;
    const aimYaw = state.pointer.inside ? state.pointer.x * pFactor * 9 : 0;
    const aimPitch = state.pointer.inside ? -state.pointer.y * pFactor * 6 : 0;
    state.yaw += (aimYaw - state.yaw) * pEase;
    state.pitch += (aimPitch - state.pitch) * pEase;
    if (
      Math.abs(aimYaw - state.yaw) > 0.01 ||
      Math.abs(aimPitch - state.pitch) > 0.01
    )
      busy = true;

    return busy;
  }

  function render(now) {
    const elapsed = state.intro ? now - state.intro.start : 0;
    const sFactor = isReduced() ? 0 : stretch;
    const swell =
      1 + sFactor * 0.12 * Math.min(1, Math.abs(state.velocity) / 420);
    const R = radius * swell;

    camera.style.transform = `translate3d(0, 0, ${-R}px) rotateX(${tilt + state.pitch}deg) rotateY(${state.yaw}deg)`;
    ring.style.transform = `rotateY(${state.angle}deg)`;

    for (let i = 0; i < count; i++) {
      const card = cardRefs[i];
      const base = i * step;
      const lift = introLift(elapsed, base);
      let transform = `rotateY(${base}deg) translateZ(${R}px) rotateY(${-(base + state.angle)}deg)`;
      if (lift) transform += ` translateY(${lift}px)`;
      card.style.transform = transform;

      const world = wrap(base + state.angle);
      const facing = Math.cos(world * TO_RAD);
      const fade = depthFade * Math.pow((1 - facing) / 2, 1.25);
      card.style.setProperty("--cc-depth", fade.toFixed(3));
    }

    const index =
      ((Math.round(-state.angle / step) % count) + count) % count || 0;
    if (index !== state.active) {
      updateSpotlight(index);
    }
  }

  function frame(now) {
    raf = 0;
    const dt = state.last ? Math.min((now - state.last) / 1000, 0.05) : 1 / 60;
    state.last = now;
    const busy = advance(dt, now);
    render(now);
    if (busy && visible && !document.hidden) raf = requestAnimationFrame(frame);
    else state.last = 0;
  }

  function wake() {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
  }

  function focusIndex(index) {
    let target = -index * step;
    target += 360 * Math.round((state.angle - target) / 360);
    state.target = target;
    state.holdUntil = performance.now() + 2800;
    wake();
  }

  function stepBy(delta) {
    const base = state.target ?? nearest(state.angle);
    state.target = base - delta * step;
    state.holdUntil = performance.now() + 2800;
    wake();
  }

  // Decode all 8 square images before rising into view
  const decodePromises = SPECIAL_ITEMS.map(
    (item) =>
      new Promise((resolve) => {
        const im = new Image();
        im.decoding = "async";
        im.onload = () =>
          im.decode ? im.decode().then(resolve, resolve) : resolve();
        im.onerror = resolve;
        im.src = item.src;
      }),
  );
  Promise.race([
    Promise.all(decodePromises),
    new Promise((resolve) => setTimeout(resolve, 2400)),
  ]).then(() => {
    state.ready = true;
    root.setAttribute("data-ready", "");
    measure();
    wake();
  });

  // Resize & visibility observers
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => {
      measure();
      wake();
    }).observe(root);
  } else {
    window.addEventListener("resize", () => {
      measure();
      wake();
    });
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
        state.last = 0;
      }
    }).observe(root);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      state.last = 0;
    } else wake();
  });

  // Pointer Drag + Momentum + Parallax
  root.addEventListener("pointerdown", (e) => {
    state.suppressClick = false;
    if (e.button !== 0 || e.target.closest(".orbit-arrow")) return;
    state.press = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      angle: state.angle,
      moved: false,
      origin: 0,
      samples: [{ time: performance.now(), angle: state.angle }],
    };
  });

  root.addEventListener("pointermove", (e) => {
    const rect = root.getBoundingClientRect();
    if (e.pointerType === "mouse" && rect.width && rect.height) {
      state.pointer.inside = true;
      state.pointer.x = clamp(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -1,
        1,
      );
      state.pointer.y = clamp(
        ((e.clientY - rect.top) / rect.height) * 2 - 1,
        -1,
        1,
      );
    }
    const press = state.press;
    if (!press || press.id !== e.pointerId) {
      wake();
      return;
    }
    const delta = e.clientX - press.x;
    const cross = e.clientY - press.y;
    if (!press.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD) return;
      if (
        Math.abs(cross) > Math.abs(delta) * 1.2 &&
        e.pointerType !== "mouse"
      ) {
        state.press = null;
        return;
      }
      press.moved = true;
      press.origin = delta;
      state.drag = true;
      state.target = null;
      state.velocity = 0;
      root.setAttribute("data-dragging", "");
      try {
        root.setPointerCapture(e.pointerId);
      } catch (_) {}
    }
    const perPixel = 180 / (Math.PI * radius * state.fit);
    state.angle = press.angle + (delta - press.origin) * perPixel;
    const now = performance.now();
    press.samples.push({ time: now, angle: state.angle });
    while (press.samples.length > 2 && now - press.samples[0].time > 110) {
      press.samples.shift();
    }
    wake();
  });

  function releasePointer(e) {
    const press = state.press;
    if (!press || press.id !== e.pointerId) return;
    state.press = null;
    if (!press.moved) return;
    state.drag = false;
    root.removeAttribute("data-dragging");
    state.suppressClick = true;
    const first = press.samples[0];
    const last = press.samples[press.samples.length - 1];
    const span = (last.time - first.time) / 1000;
    const vel =
      span > 0.008 ? clamp((last.angle - first.angle) / span, -1400, 1400) : 0;
    state.velocity = vel;
    if (Math.abs(vel) > 60) state.dir = Math.sign(vel);
    const coasting = !(state.hover && e.pointerType === "mouse");
    if (!coasting) {
      const tau = 0.18 + momentum * 1.5;
      state.target = Math.round((state.angle + vel * tau * 0.55) / step) * step;
    }
    wake();
  }
  root.addEventListener("pointerup", releasePointer);
  root.addEventListener("pointercancel", releasePointer);

  root.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse") return;
    state.hover = true;
    wake();
  });
  root.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") {
      state.hover = false;
      state.pointer.inside = false;
    }
    wake();
  });

  root.addEventListener("click", (e) => {
    if (state.suppressClick) {
      state.suppressClick = false;
      return;
    }
    const card = e.target.closest?.("[data-cc-index]");
    if (!card) return;
    const idx = Number(card.getAttribute("data-cc-index"));
    if (idx === state.active) {
      flyCardToCart(idx);
    } else {
      focusIndex(idx);
    }
  });

  // Horizontal wheel spins the 3D orbit; vertical wheel scrolls page normally
  root.addEventListener(
    "wheel",
    (e) => {
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;
      if (!delta) return;
      e.preventDefault();
      const perPixel = 180 / (Math.PI * radius * state.fit);
      state.target = null;
      state.angle -= delta * perPixel;
      state.velocity = -delta * perPixel * 30;
      state.holdUntil = performance.now() + 1600;
      clearTimeout(state.wheelTimer);
      state.wheelTimer = setTimeout(() => {
        state.target = nearest(state.angle + state.velocity * 0.12);
        wake();
      }, 140);
      wake();
    },
    { passive: false },
  );

  // Orbital arrows + keyboard navigation
  if (prevBtn) prevBtn.addEventListener("click", () => stepBy(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepBy(1));

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (authModal && !authModal.classList.contains("hidden")) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    }
  });

  // ── Flying Card to Cart + Real Cart Add ──
  function bumpCartUI(wasEmpty) {
    if (
      cartButton &&
      typeof cartButton.animate === "function" &&
      !isReduced()
    ) {
      cartButton.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.14, 0.84)", offset: 0.28 },
          { transform: "scale(0.95, 1.08)", offset: 0.58 },
          { transform: "scale(1.02, 0.98)", offset: 0.8 },
          { transform: "scale(1)" },
        ],
        { duration: 560, easing: "ease-out" },
      );
    }
    if (
      cartCount &&
      typeof cartCount.animate === "function" &&
      !isReduced()
    ) {
      cartCount.animate(
        [
          { transform: `scale(${wasEmpty ? 0 : 1})` },
          { transform: "scale(1.35)", offset: 0.45 },
          { transform: "scale(1)" },
        ],
        { duration: 420, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" },
      );
    }
  }

  function flyCardToCart(index) {
    const item = SPECIAL_ITEMS[index] || SPECIAL_ITEMS[0];
    const cartItem = { id: item.id, name: item.title, price: item.price };
    const card = cardRefs[index];
    const frameEl = card?.querySelector(".circular-carousel__frame");

    if (isReduced() || !frameEl || !cartButton) {
      const wasEmpty = cart.items.length === 0;
      addToCart(cartItem);
      bumpCartUI(wasEmpty);
      return;
    }

    const fRect = frameEl.getBoundingClientRect();
    const cRect = cartButton.getBoundingClientRect();
    if (!fRect.width || !cRect.width) {
      const wasEmpty = cart.items.length === 0;
      addToCart(cartItem);
      bumpCartUI(wasEmpty);
      return;
    }

    const w = fRect.width;
    const h = fRect.height;
    const sx = fRect.left + w / 2;
    const sy = fRect.top + h / 2;
    const ex = cRect.left + cRect.width / 2;
    const ey = cRect.top + cRect.height / 2;
    const cx = sx + 0.75 * (ex - sx);
    const cy = Math.max(10, ey - 70);
    const endScale = (0.9 * cRect.height) / h;

    const fly = document.createElement("div");
    fly.className = "fly";
    fly.style.width = `${w}px`;
    fly.style.height = `${h}px`;
    fly.style.backgroundImage = `url("${item.src}")`;
    document.body.appendChild(fly);

    const start = performance.now();
    const duration = 850;
    const stepFly = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const t = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      const omt = 1 - t;
      const x = omt * omt * sx + 2 * omt * t * cx + t * t * ex;
      const y = omt * omt * sy + 2 * omt * t * cy + t * t * ey;
      const sc = 1 + (endScale - 1) * Math.pow(t, 0.65);
      const rot = 12 * Math.sin(Math.PI * t);
      const op = p > 0.88 ? Math.max(0, (1 - p) / 0.12) : 1;

      fly.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0) scale(${sc}) rotate(${rot}deg)`;
      fly.style.opacity = String(op);

      if (p < 1) {
        requestAnimationFrame(stepFly);
      } else {
        fly.remove();
        const wasEmpty = cart.items.length === 0;
        addToCart(cartItem);
        bumpCartUI(wasEmpty);
      }
    };
    requestAnimationFrame(stepFly);
  }

  measure();
  render(performance.now());
  wake();
}

// ==================== PILLNAV FLOATING GLASS ENGINE ====================
function initPillNav() {
  const root = document.getElementById("main-nav");
  if (!root) return;

  const logoWrap = document.getElementById("pn-logo");
  const mark = document.getElementById("pn-mark");
  const bar = document.getElementById("pn-bar");
  const track = document.getElementById("pn-track");
  const dot = document.getElementById("pn-dot");
  const slots = Array.from(root.querySelectorAll("[data-pn-slot]"));
  const toggleBtn = document.getElementById("mobile-menu-button");
  const panel = document.getElementById("mobile-menu");
  const actionsWrap = root.querySelector(".pill-nav__action-bar");
  const reduced =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

  const bounce = 0.3;
  const rects = [];
  let activeIndex = 0;
  let hoverIndex = -1;
  let focusVisible = false;
  let dotX = 0;
  let dotVelocity = 0;
  let dotAlpha = 0;
  let raf = 0;
  let last = 0;
  let panelOpen = false;

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  function measure() {
    slots.forEach((slot, index) => {
      rects[index] = { left: slot.offsetLeft, width: slot.offsetWidth };
      const reach =
        Math.ceil(
          2 * Math.sqrt((slot.offsetWidth / 2) ** 2 + slot.offsetHeight ** 2),
        ) + 2;
      slot.style.setProperty("--pn-fill", `${reach}px`);
    });
  }

  function sync() {
    slots.forEach((slot, index) => {
      const isHovered = hoverIndex === index;
      const isOn = index === activeIndex;
      slot.toggleAttribute("data-hover", isHovered);
      slot.toggleAttribute("data-on", isOn);
      const link = slot.querySelector(".pill-nav__item");
      if (link) {
        if (isOn) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
    });
    root.toggleAttribute(
      "data-dot-lit",
      hoverIndex >= 0 && hoverIndex === activeIndex,
    );
  }

  function renderDot() {
    if (!dot) return;
    const pull = clamp(Math.abs(dotVelocity) / 700, 0, 2.2);
    dot.style.transform = `translate3d(${dotX}px, 0, 0) scaleX(${1 + pull})`;
    dot.style.opacity = String(dotAlpha);
  }

  function tick(now) {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    let busy = false;

    const target = rects[activeIndex];
    if (target && target.width > 0) {
      const center = target.left + target.width / 2;
      if (dotAlpha < 0.02) {
        dotX = center;
        dotVelocity = 0;
      }
      if (reduced) {
        dotX = center;
        dotVelocity = 0;
      } else {
        const k = 360;
        const steps = Math.ceil(dt / (1 / 240));
        const h = dt / steps;
        for (let i = 0; i < steps; i++) {
          dotVelocity +=
            (-k * (dotX - center) -
              2 * (1 - 0.5 * bounce) * Math.sqrt(k) * dotVelocity) *
            h;
          dotX += dotVelocity * h;
        }
      }
      dotAlpha += (1 - dotAlpha) * (reduced ? 1 : 1 - Math.exp(-dt / 0.1));
      if (
        Math.abs(dotX - center) > 0.05 ||
        Math.abs(dotVelocity) > 0.5 ||
        dotAlpha < 0.999
      ) {
        busy = true;
      }
    } else {
      dotAlpha += (0 - dotAlpha) * (reduced ? 1 : 1 - Math.exp(-dt / 0.1));
      if (dotAlpha > 0.002) busy = true;
      else dotAlpha = 0;
    }

    renderDot();
    if (busy) raf = requestAnimationFrame(tick);
  }

  function wake() {
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  }

  // Logo hover spin
  const logoLink = root.querySelector(".pill-nav__logo-link");
  if (logoLink && mark && !reduced) {
    logoLink.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch" || mark.getAnimations().length) return;
      mark.animate(
        [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
        {
          duration: 900,
          easing: "cubic-bezier(0.65, 0, 0.25, 1)",
        },
      );
    });
  }

  // Slot hover, focus, press, click
  slots.forEach((slot, index) => {
    slot.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      hoverIndex = index;
      focusVisible = false;
      sync();
      wake();
    });
    slot.addEventListener("pointerdown", (e) => {
      if (e.button > 0 || reduced) return;
      slot.animate([{ transform: "scale(1)" }, { transform: "scale(0.95)" }], {
        duration: 120,
        fill: "forwards",
      });
    });
    const releaseSlot = () => {
      if (reduced) return;
      slot.animate([{ transform: "scale(0.95)" }, { transform: "scale(1)" }], {
        duration: 220,
        easing: EASE_OUT,
        fill: "forwards",
      });
    };
    slot.addEventListener("pointerup", releaseSlot);
    slot.addEventListener("pointercancel", releaseSlot);
    slot.addEventListener("focusin", (e) => {
      if (e.target instanceof Element && e.target.matches(":focus-visible")) {
        focusVisible = true;
        hoverIndex = index;
        sync();
      }
    });
    slot.addEventListener("focusout", () => {
      if (!focusVisible) return;
      focusVisible = false;
      hoverIndex = -1;
      sync();
    });
    slot.addEventListener("click", () => {
      activeIndex = index;
      sync();
      wake();
    });
  });

  if (track) {
    track.addEventListener("pointerleave", () => {
      if (focusVisible) return;
      hoverIndex = -1;
      sync();
      wake();
    });
  }

  // Sync dot with page scroll sections
  window.addEventListener("pillnav:active", (e) => {
    const id = e.detail?.id;
    const idx = slots.findIndex((s) => s.dataset.target === id);
    if (idx >= 0 && idx !== activeIndex) {
      activeIndex = idx;
      sync();
      wake();
    }
  });

  // Intro reveal animation
  if (!reduced) {
    const pop = (el, delay) =>
      el?.animate(
        [
          { opacity: 0, transform: "scale(0.6)" },
          { opacity: 1, transform: "scale(1)" },
        ],
        {
          duration: 700,
          delay,
          easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          fill: "backwards",
        },
      );
    pop(logoWrap, 0);
    pop(actionsWrap, 120);
    if (bar && bar.offsetWidth > 0) {
      const w = bar.offsetWidth;
      const h = bar.offsetHeight;
      bar.animate(
        [
          {
            clipPath: `inset(0px ${Math.max(0, w - h)}px 0px 0px round ${h / 2}px)`,
          },
          { clipPath: `inset(0px 0px 0px 0px round ${h / 2}px)` },
        ],
        { duration: 760, delay: 90, easing: EASE_OUT, fill: "backwards" },
      );
      slots.forEach((slot, i) => {
        slot.animate(
          [
            { opacity: 0, transform: "translateX(-10px)" },
            { opacity: 1, transform: "translateX(0)" },
          ],
          {
            duration: 560,
            delay: 200 + i * 50,
            easing: EASE_OUT,
            fill: "backwards",
          },
        );
      });
    }
  }

  // Morphing mobile menu panel
  function setPanelOpen(next) {
    if (!panel || !toggleBtn || panelOpen === next) return;
    panelOpen = next;
    root.toggleAttribute("data-open", next);
    toggleBtn.setAttribute("aria-expanded", next ? "true" : "false");
    toggleBtn.setAttribute("aria-label", next ? "Close menu" : "Open menu");

    if (next) {
      panel.classList.remove("hidden");
      if (!reduced) {
        const w = panel.offsetWidth;
        const h = panel.offsetHeight;
        const header = toggleBtn.offsetHeight || 48;
        const start = `inset(0px 0px ${Math.max(0, h - header)}px ${Math.max(0, w - header)}px round ${header / 2}px)`;
        const end = "inset(0px 0px 0px 0px round 24px)";
        panel.animate([{ clipPath: start }, { clipPath: end }], {
          duration: 480,
          easing: EASE_OUT,
        });
        panel.querySelectorAll("li").forEach((row, i) => {
          row.animate(
            [
              { opacity: 0, transform: "translateY(-8px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 380,
              delay: 70 + i * 35,
              easing: EASE_OUT,
              fill: "backwards",
            },
          );
        });
      }
    } else {
      if (reduced) {
        panel.classList.add("hidden");
        return;
      }
      const w = panel.offsetWidth;
      const h = panel.offsetHeight;
      const header = toggleBtn.offsetHeight || 48;
      const start = `inset(0px 0px ${Math.max(0, h - header)}px ${Math.max(0, w - header)}px round ${header / 2}px)`;
      const end = "inset(0px 0px 0px 0px round 24px)";
      const morph = panel.animate([{ clipPath: end }, { clipPath: start }], {
        duration: 320,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
      });
      morph.onfinish = () => {
        if (!panelOpen) panel.classList.add("hidden");
      };
    }
  }

  if (toggleBtn && panel) {
    toggleBtn.addEventListener("click", () => setPanelOpen(!panelOpen));
    panel.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setPanelOpen(false));
    });
    document.addEventListener("pointerdown", (e) => {
      if (!panelOpen) return;
      if (e.target instanceof Node && root.contains(e.target)) return;
      setPanelOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panelOpen) {
        setPanelOpen(false);
        toggleBtn.focus();
      }
    });
  }

  if ("ResizeObserver" in window && track) {
    new ResizeObserver(() => {
      measure();
      wake();
    }).observe(track);
  }
  window.addEventListener("resize", () => {
    measure();
    wake();
    if (window.innerWidth > 960 && panelOpen) setPanelOpen(false);
  });
  document.fonts?.ready?.then(() => {
    measure();
    sync();
    wake();
  });

  measure();
  sync();
  wake();
}
