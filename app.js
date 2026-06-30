/* global localStorage */
'use strict';

// ============================================================
// Product catalogue
// ============================================================
const PRODUCTS = [
  {
    id: 1,
    name: 'Echo Dot (5ª Geração)',
    category: 'eletronicos',
    price: 349.90,
    emoji: '🔊',
    rating: 4.8,
    aiRecommended: true,
  },
  {
    id: 2,
    name: 'Kindle Paperwhite',
    category: 'eletronicos',
    price: 599.90,
    emoji: '📖',
    rating: 4.9,
    aiRecommended: true,
  },
  {
    id: 3,
    name: 'Fire TV Stick 4K',
    category: 'eletronicos',
    price: 449.90,
    emoji: '📺',
    rating: 4.7,
    aiRecommended: false,
  },
  {
    id: 4,
    name: 'O Guia do Mochileiro das Galáxias',
    category: 'livros',
    price: 49.90,
    emoji: '🌌',
    rating: 4.9,
    aiRecommended: true,
  },
  {
    id: 5,
    name: 'Clean Code',
    category: 'livros',
    price: 89.90,
    emoji: '💻',
    rating: 4.8,
    aiRecommended: false,
  },
  {
    id: 6,
    name: 'Tapete de Yoga Antiderrapante',
    category: 'esportes',
    price: 119.90,
    emoji: '🧘',
    rating: 4.6,
    aiRecommended: false,
  },
  {
    id: 7,
    name: 'Garrafa Térmica 1L',
    category: 'casa',
    price: 79.90,
    emoji: '🍶',
    rating: 4.5,
    aiRecommended: true,
  },
  {
    id: 8,
    name: 'Fone de Ouvido Bluetooth',
    category: 'eletronicos',
    price: 249.90,
    emoji: '🎧',
    rating: 4.7,
    aiRecommended: false,
  },
  {
    id: 9,
    name: 'Luminária LED de Mesa',
    category: 'casa',
    price: 139.90,
    emoji: '💡',
    rating: 4.4,
    aiRecommended: false,
  },
  {
    id: 10,
    name: 'Bicicleta Ergométrica',
    category: 'esportes',
    price: 1299.90,
    emoji: '🚴',
    rating: 4.6,
    aiRecommended: true,
  },
];

const SHIPPING_THRESHOLD = 200;
const SHIPPING_COST = 19.90;
const STORAGE_KEY = 'amazon_ai_compras_orders';

// ============================================================
// State
// ============================================================
let cart = []; // [{ product, qty }]

// ============================================================
// Helpers
// ============================================================
function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function generateOrderId() {
  return 'PED-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
}

function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveOrder(order) {
  const orders = loadOrders();
  orders.unshift(order);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? '½' : '';
  return '★'.repeat(full) + half + ` (${rating})`;
}

// ============================================================
// Cart logic
// ============================================================
function cartSubtotal() {
  return cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
}

function cartShipping() {
  if (cart.length === 0) return 0;
  return cartSubtotal() >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
}

function cartTotal() {
  return cartSubtotal() + cartShipping();
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.product.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ product, qty: 1 });
  }
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.product.id !== productId);
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.product.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  updateCartUI();
}

// ============================================================
// Render helpers
// ============================================================
function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  if (!products.length) {
    grid.innerHTML = '<p class="no-results">Nenhum produto encontrado.</p>';
    return;
  }
  grid.innerHTML = products.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-image">${p.emoji}</div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">${stars(p.rating)}</div>
        ${p.aiRecommended ? '<span class="ai-badge">✨ Recomendado pela IA</span>' : ''}
        <div class="product-price">${formatBRL(p.price)}</div>
      </div>
      <button class="btn-add-cart" data-id="${p.id}">Adicionar ao Carrinho</button>
    </article>
  `).join('');
}

function renderCart() {
  const container = document.getElementById('cartItems');

  if (!cart.length) {
    container.innerHTML = '<p class="empty-msg">Seu carrinho está vazio.</p>';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.product.id}">
      <div class="cart-item-emoji">${item.product.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.product.name}</div>
        <div class="cart-item-price">${formatBRL(item.product.price)}</div>
      </div>
      <div class="qty-control">
        <button class="qty-btn" data-action="dec" data-id="${item.product.id}" aria-label="Diminuir quantidade">−</button>
        <span class="qty-value">${item.qty}</span>
        <button class="qty-btn" data-action="inc" data-id="${item.product.id}" aria-label="Aumentar quantidade">+</button>
      </div>
      <button class="btn-remove" data-id="${item.product.id}" aria-label="Remover item">🗑</button>
    </div>
  `).join('');
}

function renderSummary() {
  const subtotal = cartSubtotal();
  const shipping = cartShipping();
  const total = cartTotal();

  document.getElementById('summarySubtotal').textContent = formatBRL(subtotal);
  document.getElementById('summaryShipping').textContent =
    cart.length > 0 && shipping === 0
      ? 'Grátis 🎉'
      : formatBRL(shipping);
  document.getElementById('summaryTotal').textContent = formatBRL(total);
  document.getElementById('checkoutBtn').disabled = cart.length === 0;
}

function renderOrderHistory() {
  const container = document.getElementById('orderHistory');
  const orders = loadOrders();

  if (!orders.length) {
    container.innerHTML = '<p class="empty-msg">Nenhuma compra realizada ainda.</p>';
    return;
  }

  container.innerHTML = orders.map(order => `
    <div class="order-card">
      <div class="order-card-header">
        <span class="order-card-id">${order.id}</span>
        <span class="order-badge">✅ Confirmado</span>
      </div>
      <div class="order-card-date">${new Date(order.date).toLocaleString('pt-BR')}</div>
      <div class="order-items-list">
        ${order.items.map(i => `${i.product.emoji} ${i.product.name} × ${i.qty}`).join('<br>')}
      </div>
      <div class="order-total">Total: ${formatBRL(order.total)}</div>
    </div>
  `).join('');
}

// ============================================================
// Update all cart-related UI at once
// ============================================================
function updateCartUI() {
  renderCart();
  renderSummary();

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = count;
}

// ============================================================
// Checkout
// ============================================================
function checkout() {
  if (!cart.length) return;

  const order = {
    id: generateOrderId(),
    date: new Date().toISOString(),
    items: cart.map(i => ({ product: i.product, qty: i.qty })),
    total: cartTotal(),
  };

  saveOrder(order);

  // Clear cart
  cart = [];
  updateCartUI();

  // Show confirmation modal
  document.getElementById('modalOrderId').textContent = `Pedido: ${order.id}`;
  document.getElementById('modalMsg').textContent =
    `Seu pedido foi confirmado com sucesso. Total: ${formatBRL(order.total)}`;
  document.getElementById('modalOverlay').classList.add('open');
}

// ============================================================
// Navigation
// ============================================================
function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const section = document.getElementById(name);
  if (section) section.classList.add('active');

  document.querySelectorAll(`.nav-link[data-section="${name}"]`).forEach(l =>
    l.classList.add('active')
  );

  if (name === 'historico') renderOrderHistory();
}

// ============================================================
// Filtering / Search
// ============================================================
function getFilteredProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  const category = document.getElementById('categoryFilter').value;

  return PRODUCTS.filter(p => {
    const matchesSearch = !query || p.name.toLowerCase().includes(query);
    const matchesCategory = !category || p.category === category;
    return matchesSearch && matchesCategory;
  });
}

// ============================================================
// Event delegation & listeners
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Initial render
  renderProducts(PRODUCTS);
  updateCartUI();

  // Nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      showSection(link.dataset.section);
    });
  });

  // Cart button → go to compras section
  document.getElementById('cartBtn').addEventListener('click', () => {
    showSection('compras');
  });

  // Add to cart (event delegation on grid)
  document.getElementById('productsGrid').addEventListener('click', e => {
    const btn = e.target.closest('.btn-add-cart');
    if (btn) addToCart(Number(btn.dataset.id));
  });

  // Cart interactions (event delegation)
  document.getElementById('cartItems').addEventListener('click', e => {
    const removeBtn = e.target.closest('.btn-remove');
    const qtyBtn = e.target.closest('.qty-btn');

    if (removeBtn) {
      removeFromCart(Number(removeBtn.dataset.id));
    } else if (qtyBtn) {
      const delta = qtyBtn.dataset.action === 'inc' ? 1 : -1;
      changeQty(Number(qtyBtn.dataset.id), delta);
    }
  });

  // Checkout button
  document.getElementById('checkoutBtn').addEventListener('click', checkout);

  // Modal close → go to history
  document.getElementById('modalCloseBtn').addEventListener('click', () => {
    document.getElementById('modalOverlay').classList.remove('open');
    showSection('historico');
    // Add history nav link click effect
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  });

  // Close modal on overlay click
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) {
      e.currentTarget.classList.remove('open');
      showSection('historico');
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    }
  });

  // Search & filter
  document.getElementById('searchInput').addEventListener('input', () =>
    renderProducts(getFilteredProducts())
  );
  document.getElementById('categoryFilter').addEventListener('change', () =>
    renderProducts(getFilteredProducts())
  );
});
