// ============================================
// DRESSIFY – MAIN JS (Homepage)
// ============================================

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map(product => {
    const mrp = getMRPPrice(product.actualPrice, product.discountPercent);
    return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-img-wrap" onclick="openBuyNow(${product.id})">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy"/>
        <span class="product-badge">${product.badge}</span>
        <span class="discount-tag">${product.discountPercent}% OFF</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">
          <span class="actual-price">₹${product.actualPrice.toLocaleString('en-IN')}</span>
          <span class="mrp-price">₹${mrp.toLocaleString('en-IN')}</span>
        </div>
        <div class="size-quick-pick" id="sizes-${product.id}">
          <p>Pick Size:</p>
          <div class="size-chips">
            ${product.sizes.map(s => `<span class="size-chip" onclick="selectSize(${product.id}, '${s}', this)">${s}</span>`).join('')}
          </div>
        </div>
        <div class="product-actions">
          <button class="btn-cart" onclick="handleAddToCart(${product.id})">
            <i class="fas fa-bag-shopping"></i> Add to Bag
          </button>
          <button class="btn-buy" onclick="openBuyNow(${product.id})">
            Buy Now
          </button>
        </div>
      </div>
    </div>
    `;
  }).join('');
}

let selectedSizes = {};

function selectSize(productId, size, el) {
  selectedSizes[productId] = size;
  const chips = document.querySelectorAll(`#sizes-${productId} .size-chip`);
  chips.forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

function handleAddToCart(productId) {
  const size = selectedSizes[productId];
  if (!size) {
    // Shake the size picker
    const sizePicker = document.getElementById(`sizes-${productId}`);
    sizePicker.classList.add('shake');
    setTimeout(() => sizePicker.classList.remove('shake'), 500);
    showToast('Please select a size first!');
    return;
  }
  addToCart(productId, size);
  toggleCart();
}

function openBuyNow(productId) {
  localStorage.setItem('dressify_buynow', productId);
  window.location.href = 'product.html';
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast-msg';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2200);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();

  // Smooth scroll for hero CTA
  document.querySelector('.hero-cta')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  });
});
