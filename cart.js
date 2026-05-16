// ============================================
// DRESSIFY – CART MANAGEMENT
// ============================================

let cart = JSON.parse(localStorage.getItem('dressify_cart') || '[]');

function saveCart() {
  localStorage.setItem('dressify_cart', JSON.stringify(cart));
}

function addToCart(productId, size) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const key = `${productId}-${size}`;
  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      size: size,
      price: product.actualPrice,
      image: product.images[0],
      qty: 1
    });
  }

  saveCart();
  renderCart();
  updateCartCount();
  showCartNotification(product.name, size);
}

function removeFromCart(key) {
  cart = cart.filter(item => item.key !== key);
  saveCart();
  renderCart();
  updateCartCount();
}

function updateQty(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(key);
  else {
    saveCart();
    renderCart();
    updateCartCount();
  }
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartCount() {
  const el = document.getElementById('cartCount');
  if (el) el.textContent = getCartCount();
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-cart">Your bag is empty 🛍️</p>';
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = 'block';
  if (totalEl) totalEl.textContent = getCartTotal().toLocaleString('en-IN');

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-size">Size: ${item.size}</p>
        <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
        <div class="qty-control">
          <button onclick="updateQty('${item.key}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty('${item.key}', 1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart('${item.key}')">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');
}

function showCartNotification(name, size) {
  const notif = document.createElement('div');
  notif.className = 'cart-notif';
  notif.innerHTML = `<i class="fas fa-check-circle"></i> <strong>${name}</strong> (${size}) added to bag!`;
  document.body.appendChild(notif);
  setTimeout(() => notif.classList.add('show'), 10);
  setTimeout(() => {
    notif.classList.remove('show');
    setTimeout(() => notif.remove(), 400);
  }, 2500);
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
}

function goToCheckout() {
  if (cart.length === 0) return;
  localStorage.setItem('dressify_cart', JSON.stringify(cart));
  window.location.href = 'checkout.html';
}

// Init
updateCartCount();
renderCart();
