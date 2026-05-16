// ============================================
// DRESSIFY – PRODUCT DETAIL PAGE JS
// ============================================

let currentProduct = null;
let currentSlideIndex = 0;
let selectedDetailSize = null;

function loadProduct() {
  const pid = parseInt(localStorage.getItem('dressify_buynow'));
  currentProduct = PRODUCTS.find(p => p.id === pid);
  if (!currentProduct) { window.location.href = 'index.html'; return; }

  const mrp = getMRPPrice(currentProduct.actualPrice, currentProduct.discountPercent);

  document.getElementById('breadProduct').textContent = currentProduct.name;
  document.getElementById('detailCategory').textContent = currentProduct.category;
  document.getElementById('detailName').textContent = currentProduct.name;
  document.getElementById('detailActual').textContent = currentProduct.actualPrice.toLocaleString('en-IN');
  document.getElementById('detailMrp').textContent = mrp.toLocaleString('en-IN');
  document.getElementById('detailOff').textContent = `${currentProduct.discountPercent}% OFF`;
  document.getElementById('detailDesc').textContent = currentProduct.description;
  document.getElementById('totalSlides').textContent = currentProduct.images.length;

  // Gallery
  setSlide(0);
  const thumbRow = document.getElementById('thumbRow');
  thumbRow.innerHTML = currentProduct.images.map((img, i) => `
    <img src="${img}" alt="thumb ${i+1}" class="thumb ${i === 0 ? 'active' : ''}" onclick="setSlide(${i})"/>
  `).join('');

  // Sizes
  const sizeGrid = document.getElementById('detailSizes');
  sizeGrid.innerHTML = currentProduct.sizes.map(s => `
    <button class="size-btn" onclick="selectDetailSize('${s}', this)">${s}</button>
  `).join('');
}

function setSlide(index) {
  currentSlideIndex = index;
  const mainImg = document.getElementById('mainImage');
  mainImg.classList.add('fade-out');
  setTimeout(() => {
    mainImg.src = currentProduct.images[index];
    mainImg.classList.remove('fade-out');
  }, 200);
  document.getElementById('currentSlide').textContent = index + 1;

  // Update thumbs
  document.querySelectorAll('.thumb').forEach((t, i) => {
    t.classList.toggle('active', i === index);
  });
}

function changeSlide(dir) {
  let next = currentSlideIndex + dir;
  if (next < 0) next = currentProduct.images.length - 1;
  if (next >= currentProduct.images.length) next = 0;
  setSlide(next);
}

function selectDetailSize(size, el) {
  selectedDetailSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function handleCartFromDetail() {
  if (!selectedDetailSize) { showSizeError(); return; }
  addToCart(currentProduct.id, selectedDetailSize);
  toggleCart();
}

function handleBuyFromDetail() {
  if (!selectedDetailSize) { showSizeError(); return; }
  // Save for checkout
  const checkoutItem = [{
    key: `${currentProduct.id}-${selectedDetailSize}`,
    id: currentProduct.id,
    name: currentProduct.name,
    size: selectedDetailSize,
    price: currentProduct.actualPrice,
    image: currentProduct.images[0],
    qty: 1
  }];
  localStorage.setItem('dressify_checkout', JSON.stringify(checkoutItem));
  window.location.href = 'checkout.html?from=buynow';
}

function showSizeError() {
  const sg = document.getElementById('detailSizes');
  sg.classList.add('shake');
  setTimeout(() => sg.classList.remove('shake'), 500);
  const msg = document.createElement('p');
  msg.className = 'size-error';
  msg.textContent = '⚠️ Please select a size';
  sg.parentNode.appendChild(msg);
  setTimeout(() => msg.remove(), 2000);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') changeSlide(-1);
  if (e.key === 'ArrowRight') changeSlide(1);
});

document.addEventListener('DOMContentLoaded', loadProduct);
