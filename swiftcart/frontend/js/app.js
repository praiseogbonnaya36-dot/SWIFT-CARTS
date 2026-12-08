// ===== SwiftCart Main App JS =====

// Sample product data (in real app this comes from the backend API)
const products = [
  {
    id: 1,
    name: "Fresh Valley Olive Oil 500ml",
    price: 6.49,
    category: "grocery",
    image: "🫒"
  },
  {
    id: 2,
    name: "SoundCore Space One Wireless",
    price: 59.99,
    category: "electronics",
    image: "🎧"
  },
  {
    id: 3,
    name: "Urban Threads Denim Jacket",
    price: 49.99,
    category: "fashion",
    image: "🧥"
  },
  {
    id: 4,
    name: "QuickBowl Chicken Teriyaki",
    price: 8.99,
    category: "food",
    image: "🍜"
  },
  {
    id: 5,
    name: "Sony WH-1000XM5 Headphones",
    price: 349.99,
    category: "electronics",
    image: "🎧"
  },
  {
    id: 6,
    name: "Nike Air Force 1 '07",
    price: 99.99,
    category: "fashion",
    image: "👟"
  },
  {
    id: 7,
    name: "Urban Explorer Backpack",
    price: 59.99,
    category: "fashion",
    image: "🎒"
  },
  {
    id: 8,
    name: "Fresh Organic Bananas (1kg)",
    price: 2.49,
    category: "grocery",
    image: "🍌"
  }
];

// Render products on homepage
function renderProducts(productList = products) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = productList.map(product => `
    <div class="product-card">
      <div class="product-image">${product.image}</div>
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <button class="btn btn-primary" onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

// Simple search
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(term)
      );
      renderProducts(filtered);
    });
  }

  // Category filter
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const category = card.dataset.category;
      const filtered = products.filter(p => p.category === category);
      renderProducts(filtered);
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
  });
});