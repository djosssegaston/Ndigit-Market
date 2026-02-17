/* ==============================================
   NDMARK - Digital Products Marketplace
   JavaScript - Main Application Logic
   ============================================== */

// ========== DONNÉES GLOBALES ==========

// Produits simulées
const PRODUCTS = [
  {
    id: 1,
    title: "Thème WordPress Premium",
    category: "wordpress",
    price: 5000,
    description: "Thème WordPress complet et responsive",
    icon: "<i class='fab fa-wordpress'></i>",
    rating: 4.8,
    downloads: 342,
  },
  {
    id: 2,
    title: "Template HTML5 Business",
    category: "html",
    price: 3000,
    description: "Template HTML5 professionnel pour sites d'entreprise",
    icon: "<i class='fas fa-code'></i>",
    rating: 4.6,
    downloads: 256,
  },
  {
    id: 3,
    title: "Fichiers PSD Complets",
    category: "psd",
    price: 8000,
    description: "Pack complet de fichiers PSD haute résolution",
    icon: "<i class='fas fa-image'></i>",
    rating: 4.9,
    downloads: 189,
  },
  {
    id: 4,
    title: "Template React Dashboard",
    category: "react",
    price: 12000,
    description: "Dashboard React avec composants réutilisables",
    icon: "<i class='fab fa-react'></i>",
    rating: 4.7,
    downloads: 421,
  },
  {
    id: 5,
    title: "Plugin WordPress Ecommerce",
    category: "plugins",
    price: 6000,
    description: "Plugin complet de gestion e-commerce",
    icon: "<i class='fas fa-shopping-cart'></i>",
    rating: 4.8,
    downloads: 512,
  },
  {
    id: 6,
    title: "Template PowerPoint Pro",
    category: "powerpoint",
    price: 2500,
    description: "30 slides PowerPoint prêtes à l'emploi",
    icon: "<i class='fas fa-chart-bar'></i>",
    rating: 4.5,
    downloads: 298,
  },
  {
    id: 7,
    title: "Pack Icons & Graphics",
    category: "graphics",
    price: 4500,
    description: "2500+ icônes et ressources graphiques",
    icon: "<i class='fas fa-palette'></i>",
    rating: 4.9,
    downloads: 634,
  },
  {
    id: 8,
    title: "Thème WordPress Shop",
    category: "wordpress",
    price: 7000,
    description: "Thème WordPress spécialisé pour boutiques",
    icon: "<i class='fas fa-store'></i>",
    rating: 4.6,
    downloads: 178,
  },
  {
    id: 9,
    title: "Template HTML Porfolio",
    category: "html",
    price: 2000,
    description: "Template portfolio créatif",
    icon: "<i class='fas fa-film'></i>",
    rating: 4.7,
    downloads: 445,
  },
  {
    id: 10,
    title: "Plugin WordPress SEO",
    category: "plugins",
    price: 4000,
    description: "Plugin SEO complet pour WordPress",
    icon: "<i class='fas fa-search'></i>",
    rating: 4.8,
    downloads: 756,
  },
  {
    id: 11,
    title: "Template React Landing",
    category: "react",
    price: 8000,
    description: "Landing page React avec animations",
    icon: "<i class='fas fa-rocket'></i>",
    rating: 4.9,
    downloads: 567,
  },
  {
    id: 12,
    title: "Pack de Fonts Premium",
    category: "graphics",
    price: 3500,
    description: "50 polices professionnelles",
    icon: "<i class='fas fa-type'></i>",
    rating: 4.6,
    downloads: 389,
  },
];

// Plans d'abonnement
const SUBSCRIPTION_PLANS = [
  {
    name: "Basic",
    price: 800,
    period: "mois",
    description: "Parfait pour commencer",
    features: [
      "5 téléchargements/mois",
      "Accès au support email",
      "Mises à jour gratuites",
      "Licence personnelle",
    ],
  },
  {
    name: "Pro",
    price: 5000,
    period: "mois",
    description: "Pour les professionnels",
    features: [
      "Téléchargements illimités",
      "Support prioritaire 24/7",
      "Accès priorité aux nouveautés",
      "Licence commerciale",
      "Consultations privées",
    ],
    featured: true,
  },
  {
    name: "Premium",
    price: 20000,
    period: "mois",
    description: "L'expérience complète",
    features: [
      "Tout du plan Pro +",
      "Personnalisations exclusives",
      "Manager account dédié",
      "Réseau de freelances",
      "Accès API",
      "Support direct",
    ],
  },
];

// Catégories
const CATEGORIES = [
  { name: "WordPress", icon: "<i class='fab fa-wordpress'></i>", count: 3 },
  { name: "HTML/CSS", icon: "<i class='fas fa-code'></i>", count: 3 },
  { name: "PSD", icon: "<i class='fas fa-paintbrush'></i>", count: 1 },
  { name: "React", icon: "<i class='fab fa-react'></i>", count: 2 },
  { name: "Plugins", icon: "<i class='fas fa-puzzle-piece'></i>", count: 2 },
  { name: "PowerPoint", icon: "<i class='fas fa-chart-bar'></i>", count: 1 },
  { name: "Graphics", icon: "<i class='fas fa-palette'></i>", count: 2 },
];

// ========== GESTION DU PANIER ==========

class ShoppingCart {
  constructor() {
    this.loadCart();
  }

  loadCart() {
    const cart = localStorage.getItem("cart");
    this.items = cart ? JSON.parse(cart) : [];
  }

  saveCart() {
    localStorage.setItem("cart", JSON.stringify(this.items));
  }

  addItem(product) {
    const existingItem = this.items.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }

    this.saveCart();
    this.showNotification(`${product.title} ajouté au panier!`);
  }

  removeItem(productId) {
    this.items = this.items.filter((item) => item.id !== productId);
    this.saveCart();
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  clear() {
    this.items = [];
    this.saveCart();
  }

  showNotification(message) {
    const notification = document.createElement("div");
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background-color: #10b981;
      color: white;
      padding: 15px 20px;
      border-radius: 8px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
      z-index: 3000;
      animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = "slideOutRight 0.3s ease";
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
}

// ========== GESTION UTILISATEUR ==========

class UserManager {
  constructor() {
    this.loadUser();
  }

  loadUser() {
    const user = localStorage.getItem("currentUser");
    this.currentUser = user ? JSON.parse(user) : null;
  }

  saveUser(user) {
    this.currentUser = user;
    localStorage.setItem("currentUser", JSON.stringify(user));
  }

  register(email, password, username) {
    const users = this.getAllUsers();

    if (users.some((u) => u.email === email)) {
      return { success: false, message: "Cet email existe déjà" };
    }

    const newUser = {
      id: Date.now(),
      email,
      password,
      username,
      createdAt: new Date().toISOString(),
      downloads: [],
      subscription: null,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    this.saveUser(newUser);
    return { success: true, message: "Inscription réussie!" };
  }

  login(email, password) {
    const users = this.getAllUsers();
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      return { success: false, message: "Email ou mot de passe incorrect" };
    }

    this.saveUser(user);
    return { success: true, message: "Connexion réussie!" };
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem("currentUser");
  }

  getAllUsers() {
    const users = localStorage.getItem("users");
    return users ? JSON.parse(users) : [];
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }

  addDownload(productId) {
    if (!this.currentUser) return;

    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    if (!this.currentUser.downloads) {
      this.currentUser.downloads = [];
    }

    this.currentUser.downloads.push({
      productId,
      productTitle: product.title,
      downloadedAt: new Date().toISOString(),
    });

    this.saveUser(this.currentUser);

    // Mettre à jour les données du localStorage
    const users = this.getAllUsers();
    const userIndex = users.findIndex((u) => u.id === this.currentUser.id);
    if (userIndex !== -1) {
      users[userIndex] = this.currentUser;
      localStorage.setItem("users", JSON.stringify(users));
    }
  }
}

// ========== INITIALISATION GLOBALE ==========

let cart = new ShoppingCart();
let userManager = new UserManager();

// ========== FONCTION NOTIFICATION GLOBALE ==========

function showNotification(message, type = "success") {
  const notificationDiv = document.createElement("div");
  notificationDiv.className = "notification";
  notificationDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 16px 24px;
    background: ${type === "success" ? "var(--success-color)" : type === "error" ? "var(--danger-color)" : "#5e72e4"};
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    animation: slideInRight 0.3s ease;
    font-weight: 500;
  `;
  
  const icon = type === "success" ? "✓" : type === "error" ? "✕" : "ℹ";
  notificationDiv.textContent = `${icon} ${message}`;
  
  document.body.appendChild(notificationDiv);
  
  setTimeout(() => {
    notificationDiv.style.animation = "slideOutRight 0.3s ease";
    setTimeout(() => notificationDiv.remove(), 300);
  }, 3000);
}

// ========== GESTION NAVIGATION ==========

function initNavigation() {
  const navToggle = document.querySelector(".navbar-toggle");
  const navMenu = document.querySelector(".navbar-menu");
  const userAvatar = document.querySelector(".user-avatar");
  const dropdownMenu = document.querySelector(".dropdown-menu");

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      navMenu?.classList.toggle("active");
    });
  }

  if (userAvatar) {
    userAvatar.addEventListener("click", () => {
      dropdownMenu?.classList.toggle("active");
    });
  }

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".user-menu") && dropdownMenu) {
      dropdownMenu.classList.remove("active");
    }
    if (!e.target.closest(".navbar-toggle") && !e.target.closest(".navbar-menu")) {
      navMenu?.classList.remove("active");
    }
  });

  updateAuthUI();
}

function updateAuthUI() {
  const authContainer = document.querySelector(".navbar-auth");
  if (!authContainer) return;

  const logoutBtn = authContainer.querySelector(".btn-logout");
  const loginBtn = authContainer.querySelector(".btn-login");
  const userMenu = authContainer.querySelector(".user-menu");

  if (userManager.isLoggedIn()) {
    if (loginBtn) loginBtn.style.display = "none";
    if (userMenu) {
      userMenu.style.display = "flex";
      const avatar = userMenu.querySelector(".user-avatar");
      if (avatar) {
        avatar.textContent = userManager.currentUser.username
          .charAt(0)
          .toUpperCase();
      }
    }
  } else {
    if (loginBtn) loginBtn.style.display = "block";
    if (userMenu) userMenu.style.display = "none";
  }
}

// ========== AFFICHAGE DES PRODUITS ==========

function renderProducts(products = PRODUCTS) {
  const container = document.querySelector(".products-grid");
  if (!container) return;

  container.innerHTML = products
    .map(
      (product) => `
    <div class="product-card">
      <div class="product-image">
        ${product.icon}
        <span class="product-badge">Populaire</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">${product.title}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-rating">
          <span class="stars">★★★★★</span>
          <span>${product.rating} | ${product.downloads} téléchargements</span>
        </div>
        <div class="product-footer">
          <span class="product-price">${product.price} <span class="product-price-currency">CFA</span></span>
          <div class="product-actions">
            <button class="btn-buy" onclick="addToCart(${product.id})">Acheter</button>
            <button class="btn-wishlist" onclick="toggleWishlist(${product.id})"><i class="far fa-heart"></i></button>
          </div>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

// ========== FILTRAGE DES PRODUITS ==========

function initProductFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.category;
      let filtered = PRODUCTS;

      if (category !== "all") {
        filtered = PRODUCTS.filter(
          (p) => p.category.toLowerCase() === category.toLowerCase()
        );
      }

      renderProducts(filtered);
    });
  });
}

// ========== GESTION DU PANIER ==========

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (product) {
    cart.addItem(product);
    updateCartUI();
  }
}

function toggleWishlist(productId) {
  const btn = event.target.closest(".btn-wishlist");
  if (!btn) return;
  
  let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
  
  if (favorites.includes(productId)) {
    favorites = favorites.filter(id => id !== productId);
    btn.innerHTML = '<i class="far fa-heart"></i>';
    btn.style.opacity = "0.6";
  } else {
    favorites.push(productId);
    btn.innerHTML = '<i class="fas fa-heart" style="color: #ef4444;"></i>';
    btn.style.opacity = "1";
  }
  
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

function updateCartUI() {
  const cartCount = document.querySelector(".cart-count");
  const cartItemsList = document.querySelector(".cart-items-list");
  const cartEmpty = document.querySelector(".cart-empty");
  const cartTotal = document.querySelector(".cart-total-price");
  const cartTotalContainer = document.querySelector(".cart-total");
  const modalFooter = document.querySelector(".modal-footer");

  if (cartCount) {
    cartCount.textContent = cart.getItemCount();
  }

  if (cart.items.length === 0) {
    if (cartItemsList) {
      cartItemsList.innerHTML = "";
      cartItemsList.style.display = "none";
    }
    if (cartEmpty) cartEmpty.style.display = "block";
    if (cartTotalContainer) cartTotalContainer.style.display = "none";
    if (modalFooter) modalFooter.style.display = "none";
  } else {
    if (cartEmpty) cartEmpty.style.display = "none";

    if (cartItemsList) {
      cartItemsList.style.display = "block";
      cartItemsList.innerHTML = cart.items
        .map(
          (item) => `
        <li class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.title}</div>
            <div class="cart-item-price">${item.price} CFA</div>
          </div>
          <span class="cart-item-quantity">x${item.quantity}</span>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
        </li>
      `
        )
        .join("");
    }

    if (cartTotal) {
      cartTotal.textContent = cart.getTotal().toLocaleString() + " CFA";
    }

    if (cartTotalContainer) cartTotalContainer.style.display = "flex";
    if (modalFooter) modalFooter.style.display = "flex";
  }
}

function removeFromCart(productId) {
  cart.removeItem(productId);
  updateCartUI();
}

// ========== MODAL PANIER ==========

function initCartModal() {
  const cartBtn = document.querySelector(".btn-cart");
  const cartBtnMobile = document.querySelector(".btn-cart-mobile");
  const cartModal = document.querySelector(".cart-modal");
  const closeBtn = cartModal?.querySelector(".modal-close");
  const checkoutBtn = cartModal?.querySelector(".btn-checkout");

  if (cartBtn) {
    cartBtn.addEventListener("click", () => {
      cartModal?.classList.add("active");
      updateCartUI();
    });
  }

  if (cartBtnMobile) {
    cartBtnMobile.addEventListener("click", () => {
      cartModal?.classList.add("active");
      updateCartUI();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      cartModal?.classList.remove("active");
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.items.length === 0) {
        alert("Votre panier est vide!");
        return;
      }

      if (!userManager.isLoggedIn()) {
        alert("Veuillez vous connecter pour acheter");
        showAuthModal("login");
        return;
      }

      // Simuler un achat réussi
      const total = cart.getTotal();
      alert(`Achat de ${total} CFA réussi! Vos téléchargements sont prêts.`);

      // Ajouter les produits aux téléchargements de l'utilisateur
      cart.items.forEach((item) => {
        userManager.addDownload(item.id);
      });

      cart.clear();
      updateCartUI();
      cartModal?.classList.remove("active");
    });
  }

  // Fermer le modal en cliquant en dehors
  document.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      cartModal?.classList.remove("active");
    }
  });
}

// ========== AUTHENTIFICATION ==========

function showAuthModal(mode = "login") {
  const modal = document.querySelector(".auth-modal");
  if (!modal) return;

  const form = modal.querySelector(".auth-form");
  const title = modal.querySelector(".modal-title");
  const submitBtn = modal.querySelector("button[type='submit']");
  const toggleLink = modal.querySelector(".auth-toggle a");

  if (mode === "login") {
    title.textContent = "Se connecter";
    submitBtn.textContent = "Connexion";
    form.innerHTML = `
      <div class="form-group">
        <label>Email</label>
        <input type="email" id="login-email" required>
      </div>
      <div class="form-group">
        <label>Mot de passe</label>
        <input type="password" id="login-password" required>
      </div>
      <button type="submit" class="btn-primary" style="width: 100%;">Connexion</button>
      <div class="auth-toggle">
        Pas encore inscrit? <a onclick="showAuthModal('register')">S'inscrire maintenant</a>
      </div>
    `;

    form.querySelector("button").addEventListener("click", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value;
      const password = document.getElementById("login-password").value;

      const result = userManager.login(email, password);
      if (result.success) {
        alert(result.message);
        modal.classList.remove("active");
        updateAuthUI();
      } else {
        alert(result.message);
      }
    });
  } else {
    title.textContent = "S'inscrire";
    submitBtn.textContent = "S'inscrire";
    form.innerHTML = `
      <div class="form-group">
        <label>Nom d'utilisateur</label>
        <input type="text" id="register-username" required>
      </div>
      <div class="form-group">
        <label>Email</label>
        <input type="email" id="register-email" required>
      </div>
      <div class="form-group">
        <label>Mot de passe</label>
        <input type="password" id="register-password" required>
      </div>
      <button type="submit" class="btn-primary" style="width: 100%;">S'inscrire</button>
      <div class="auth-toggle">
        Déjà inscrit? <a onclick="showAuthModal('login')">Se connecter</a>
      </div>
    `;

    form.querySelector("button").addEventListener("click", (e) => {
      e.preventDefault();
      const username = document.getElementById("register-username").value;
      const email = document.getElementById("register-email").value;
      const password = document.getElementById("register-password").value;

      const result = userManager.register(email, password, username);
      if (result.success) {
        alert(result.message);
        modal.classList.remove("active");
        updateAuthUI();
      } else {
        alert(result.message);
      }
    });
  }

  modal.classList.add("active");
}

function initAuthModal() {
  const modal = document.querySelector(".auth-modal");
  const closeBtn = modal?.querySelector(".modal-close");
  const loginBtn = document.querySelector(".btn-login");

  if (loginBtn) {
    loginBtn.addEventListener("click", () => showAuthModal("login"));
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal?.classList.remove("active");
    });
  }

  document.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal?.classList.remove("active");
    }
  });

  // Bouton logout
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-logout")) {
      userManager.logout();
      updateAuthUI();
      // Modal close after logout
      const modal = document.querySelector(".dropdown-menu");
      if (modal) modal.classList.remove("active");
      // Message de succès
      cart.showNotification("Déconnexion réussie!", "success");
      // Redirection après 1 seconde
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    }
  });
}

// ========== DASHBOARD ==========

function initDashboard() {
  const sidebarLinks = document.querySelectorAll(".sidebar-menu a");
  const sections = document.querySelectorAll(".dashboard-section");

  sidebarLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      sidebarLinks.forEach((l) => l.classList.remove("active"));
      sections.forEach((s) => s.classList.remove("active"));

      link.classList.add("active");
      const targetSection = document.querySelector(link.dataset.section);
      targetSection?.classList.add("active");

      if (link.dataset.section === "#downloads") {
        updateDownloadsSection();
      }
    });
  });

  // Rendre l'onglet des profils actif par défaut
  if (sidebarLinks.length > 0) {
    sidebarLinks[0].click();
  }
}

function updateDownloadsSection() {
  if (!userManager.isLoggedIn()) {
    alert("Veuillez vous connecter");
    return;
  }

  const downloadsList = document.querySelector(".downloads-list");
  if (!downloadsList) return;

  const downloads = userManager.currentUser.downloads || [];

  if (downloads.length === 0) {
    downloadsList.innerHTML = '<p style="text-align: center; color: #999;">Aucun téléchargement</p>';
    return;
  }

  downloadsList.innerHTML = downloads
    .map(
      (download) => `
    <li class="download-item">
      <div class="download-info">
        <div class="download-name">${download.productTitle}</div>
        <div class="download-date">
          Téléchargé le ${new Date(download.downloadedAt).toLocaleDateString("fr-FR")}
        </div>
      </div>
      <button class="download-btn" onclick="simulateDownload('${download.productTitle}')">
        Télécharger
      </button>
    </li>
  `
    )
    .join("");
}

function simulateDownload(productTitle) {
  alert(`Téléchargement de "${productTitle}" simulé avec succès!`);
  // Dans une vraie application, cela créerait un lien de téléchargement réel
}

// ========== AFFICHAGE DES PLANS D'ABONNEMENT ==========

function renderPricingCards() {
  const container = document.querySelector(".pricing-cards");
  if (!container) return;

  container.innerHTML = SUBSCRIPTION_PLANS.map(
    (plan, index) => `
    <div class="pricing-card ${plan.featured ? "featured" : ""}">
      ${plan.featured ? '<div class="pricing-badge">Populaire</div>' : ""}
      <h3 class="pricing-name">${plan.name}</h3>
      <div class="pricing-price">${plan.price}</div>
      <div class="pricing-period">CFA/${plan.period}</div>
      <p style="color: #666; margin-bottom: 20px; font-size: 14px;">${plan.description}</p>
      <ul class="pricing-features">
        ${plan.features.map((feature) => `<li>${feature}</li>`).join("")}
      </ul>
      <button class="btn-primary pricing-btn" onclick="handleSubscription('${plan.name}', ${plan.price})">
        S'abonner maintenant
      </button>
    </div>
  `
  ).join("");
}

function handleSubscription(planName, price) {
  if (!userManager.isLoggedIn()) {
    alert("Veuillez vous connecter pour vous abonner");
    showAuthModal("login");
    return;
  }

  alert(
    `Abonnement au plan ${planName} pour ${price} CFA/mois simulé avec succès!`
  );
  userManager.currentUser.subscription = { plan: planName, price, startDate: new Date().toISOString() };
  userManager.saveUser(userManager.currentUser);
}

// ========== ANIMATIONS CSS ==========

function injectAnimations() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    @keyframes slideOutRight {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);
}

// ========== INITIALISATION PAGE ==========

document.addEventListener("DOMContentLoaded", () => {
  // Animations
  injectAnimations();

  // Navigation
  initNavigation();

  // Produits
  renderProducts();
  initProductFilters();

  // Panier
  initCartModal();
  updateCartUI();

  // Authentification
  initAuthModal();

  // Plans d'abonnement
  renderPricingCards();

  // Dashboard
  initDashboard();

  // Observer pour les animations au scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeIn 0.6s ease";
      }
    });
  });

  document.querySelectorAll(".section").forEach((section) => {
    observer.observe(section);
  });
});
