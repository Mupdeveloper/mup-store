const express = require('express');
const router = express.Router();
const products = require('../data/products.json');

// GET /api/products — list all products
router.get('/', (req, res) => {
  res.json({ success: true, data: products });
});

// GET /api/products/:id — single product
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found' });
  }
  res.json({ success: true, data: product });
});

module.exports = router;
