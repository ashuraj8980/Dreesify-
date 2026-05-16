// ============================================
// DRESSIFY – CHECKOUT JS
// ============================================

let checkoutItems = [];
let paymentMode = 'cod';

function loadCheckoutItems() {
  const params = new URLSearchParams(window.location.search);
  const fromBuynow = params.get('from') === 'buynow';

  if (fromBuynow) {
    checkoutItems = JSON.parse(localStorage.getItem('dressify_checkout') || '[]');
  } else {
    checkoutItems = JSON.parse(localStorage.getItem('dressify_cart') || '[]');
  }

  if (checkoutItems.length === 0) {
    window.location.href = 'index.html';
    return;
  }

  renderSummary();
}

function getSubtotal() {
  return checkoutItems.reduce((s, i) => s + i.price * i.qty, 0);
}

function renderSummary() {
  const container = document.getElementById('summaryItems');
  container.innerHTML = checkoutItems.map(item => `
    <div class="summary-item">
      <img src="${item.image}" alt="${item.name}"/>
      <div class="summary-item-info">
        <p>${item.name}</p>
        <small>Size: ${item.size} | Qty: ${item.qty}</small>
      </div>
      <span>₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
    </div>
  `).join('');

  updateTotals();
}

function updatePayment() {
  paymentMode = document.querySelector('input[name="payment"]:checked').value;
  const onlineMethods = document.getElementById('onlineMethods');
  onlineMethods.style.display = paymentMode === 'online' ? 'block' : 'none';
  updateTotals();
}

function updateTotals() {
  const subtotal = getSubtotal();
  let discount = 0;
  let total = subtotal;

  document.getElementById('summarySubtotal').textContent = subtotal.toLocaleString('en-IN');

  if (paymentMode === 'online') {
    discount = Math.round(subtotal * 0.30);
    total = subtotal - discount;
    document.getElementById('discountLine').style.display = 'flex';
    document.getElementById('summaryDiscount').textContent = discount.toLocaleString('en-IN');
    document.getElementById('youSave').style.display = 'block';
    document.getElementById('saveAmount').textContent = discount.toLocaleString('en-IN');
  } else {
    document.getElementById('discountLine').style.display = 'none';
    document.getElementById('youSave').style.display = 'none';
  }

  const delivery = subtotal >= 999 ? 'FREE' : '₹49';
  if (delivery !== 'FREE') total += 49;

  document.getElementById('deliveryCharge').textContent = delivery;
  document.getElementById('summaryTotal').textContent = total.toLocaleString('en-IN');
}

function validateForm() {
  const fields = [
    { id: 'firstName', label: 'First Name' },
    { id: 'lastName', label: 'Last Name' },
    { id: 'phone', label: 'Phone Number' },
    { id: 'addr1', label: 'Address' },
    { id: 'city', label: 'City' },
    { id: 'state', label: 'State' },
    { id: 'pincode', label: 'PIN Code' }
  ];

  for (const f of fields) {
    const el = document.getElementById(f.id);
    if (!el.value.trim()) {
      el.classList.add('input-error');
      el.focus();
      showFormError(`Please fill in ${f.label}`);
      setTimeout(() => el.classList.remove('input-error'), 2000);
      return false;
    }
  }

  const phone = document.getElementById('phone').value.trim();
  if (!/^[6-9]\d{9}$/.test(phone.replace(/\s|\+91/g, ''))) {
    showFormError('Please enter a valid 10-digit mobile number');
    return false;
  }

  const pin = document.getElementById('pincode').value.trim();
  if (!/^\d{6}$/.test(pin)) {
    showFormError('Please enter a valid 6-digit PIN code');
    return false;
  }

  return true;
}

function showFormError(msg) {
  const existing = document.querySelector('.form-error-toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'form-error-toast';
  t.innerHTML = `<i class="fas fa-circle-exclamation"></i> ${msg}`;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3000);
}

function placeOrder() {
  if (!validateForm()) return;

  const btn = document.querySelector('.place-order-btn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
  btn.disabled = true;

  setTimeout(() => {
    showConfirmation();
    // Clear cart
    localStorage.removeItem('dressify_cart');
    localStorage.removeItem('dressify_checkout');
  }, 1500);
}

function showConfirmation() {
  const subtotal = getSubtotal();
  const isOnline = paymentMode === 'online';
  const discount = isOnline ? Math.round(subtotal * 0.30) : 0;
  const deliveryCharge = subtotal >= 999 ? 0 : 49;
  const total = subtotal - discount + deliveryCharge;

  const orderId = 'DRS' + Date.now().toString().slice(-8).toUpperCase();
  document.getElementById('orderId').textContent = orderId;

  const name = `${document.getElementById('firstName').value} ${document.getElementById('lastName').value}`;
  const addr = `${document.getElementById('addr1').value}, ${document.getElementById('addr2').value ? document.getElementById('addr2').value + ', ' : ''}${document.getElementById('city').value}, ${document.getElementById('state').value} - ${document.getElementById('pincode').value}`;

  document.getElementById('billDetails').innerHTML = `
    <div class="bill-row"><span>Customer</span><span>${name}</span></div>
    <div class="bill-row"><span>Delivery To</span><span>${addr}</span></div>
    <div class="bill-row"><span>Payment</span><span>${isOnline ? 'Online Payment' : 'Cash on Delivery'}</span></div>
    <div class="bill-row"><span>Items</span><span>${checkoutItems.map(i => `${i.name} (${i.size}) x${i.qty}`).join(', ')}</span></div>
    <div class="bill-row"><span>Subtotal</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
    ${discount > 0 ? `<div class="bill-row discount-row"><span>Online Discount (30%)</span><span>−₹${discount.toLocaleString('en-IN')}</span></div>` : ''}
    <div class="bill-row"><span>Delivery</span><span>${deliveryCharge === 0 ? 'FREE' : '₹49'}</span></div>
    <div class="bill-row total-row"><span>Total Paid</span><span>₹${total.toLocaleString('en-IN')}</span></div>
    <div class="bill-row"><span>Expected Delivery</span><span>5–7 Business Days</span></div>
  `;

  document.getElementById('confirmModal').classList.add('open');
}

function continueShopping() {
  window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', loadCheckoutItems);
