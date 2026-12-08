const express = require('express');
const router = express.Router();

// Temporary in-memory products (replace with database later)
const products = [
  { id: 1, name: "Fresh Valley Olive Oil 500ml", price: 6.49, category: "grocery", stock: 50 },
  { id: 2, name: "SoundCore Space One Wireless", price: 59.99, category: "electronics", stock: 20 },
  { id: 3, name: "Urban Threads Denim Jacket", price: 49.99, category: "fashion", stock: 15 },
  { id: 4, name: "QuickBowl Chicken Teriyaki", price: 8.99, category: "food", stock: 30 },
  { id: 5, name: "Sony WH-1000XM5 Headphones", price: 349.99, category: "electronics", stock: 10 },
  { id: 6, name: "Nike Air Force 1 '07", price: 99.99, category: "fashion", stock: 25 }
];

// GET all products
router.get('/', (req, res) => {
  const { category, search } = req.query;
  let result = [...products];

  if (category) {
    result = result.filter(p => p.category === category);
  }
  if (search) {
    result = result.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(result);
});

// GET single product
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

module.exports = router;