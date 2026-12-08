// ===== SwiftCart Cart Logic =====

// Get cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem('swiftcart_cart')) || [];
}

// Save cart
function saveCart(cart) {
  localStorage.setItem('swiftcart_cart', JSON.stringify(cart));
  updateCartCount();
}

// Update cart count in header
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById('cartCount');
  if (badge) badge.textContent = count;
}

// Add product to cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  let cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart(cart);
  alert(`${product.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(productId) {
  let cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
  renderCartPage();
}

// Update quantity
function updateQuantity(productId, change) {
  let cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  saveCart(cart);
  renderCartPage();
}

// Calculate totals
function getCartTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 2.99 : 0;
  const total = subtotal + deliveryFee;

  return { subtotal, deliveryFee, total, itemCount: cart.reduce((s, i) => s + i.quantity, 0) };
}

// Render cart page
function renderCartPage() {
  const container = document.getElementById('cartItems');
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:60px 20px;">
        <i class="fas fa-shopping-bag" style="font-size:3rem; color:#94a3b8; margin-bottom:15px;"></i>
        <h3>Your cart is empty</h3>
        <p style="color:#64748b; margin:10px 0 25px;">Start adding some products!</p>
        <a href="../index.html" class="btn btn-primary">Continue Shopping</a>
      </div>
    `;
    document.getElementById('cartSummary')?.remove();
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">${item.image}</div>
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p style="color:var(--orange); font-weight:600;">$${item.price.toFixed(2)}</p>
        <div style="display:flex; align-items:center; gap:12px; margin-top:8px;">
          <button onclick="updateQuantity(${item.id}, -1)" style="width:30px; height:30px; border:1px solid #e2e8f0; border-radius:6px; background:white; cursor:pointer;">−</button>
          <span>${item.quantity}</span>
          <button onclick="updateQuantity(${item.id}, 1)" style="width:30px; height:30px; border:1px solid #e2e8f0; border-radius:6px; background:white; cursor:pointer;">+</button>
        </div>
      </div>
      <button onclick="removeFromCart(${item.id})" style="background:none; border:none; color:#ef4444; cursor:pointer; font-size:1.1rem;">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');

  // Update summary
  const totals = getCartTotals();
  const summaryEl = document.getElementById('cartSummary');
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="summary-row">
        <span>Subtotal (${totals.itemCount} items)</span>
        <span>$${totals.subtotal.toFixed(2)}</span>
      </div>
      <div class="summary-row">
        <span>Delivery Fee</span>
        <span>$${totals.deliveryFee.toFixed(2)}</span>
      </div>
      <div class="summary-row summary-total">
        <span>Total</span>
        <span>$${totals.total.toFixed(2)}</span>
      </div>
      <p style="font-size:0.9rem; color:#64748b; margin:15px 0;">
        <i class="fas fa-money-bill-wave"></i> Payment on Delivery
      </p>
      <button class="btn btn-primary" style="width:100%; margin-top:10px;" onclick="placeOrder()">
        Place Order (Pay on Delivery)
      </button>
    `;
  }
}

// Place order (COD)
function placeOrder() {
  const cart = getCart();
  if (cart.length === 0) return;

  const totals = getCartTotals();
  const order = {
    id: 'SC' + Date.now(),
    items: cart,
    totals,
    status: 'pending',
    paymentMethod: 'Cash on Delivery',
    createdAt: new Date().toISOString()
  };

  // Save order locally (in real app → send to backend)
  localStorage.setItem('swiftcart_last_order', JSON.stringify(order));
  localStorage.removeItem('swiftcart_cart');
  updateCartCount();

  alert(`Order ${order.id} placed successfully!\n\nPayment: Cash on Delivery\nTotal: $${totals.total.toFixed(2)}\n\nYou will receive a confirmation shortly.`);
  window.location.href = 'tracking.html';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCartPage();
});