const express = require('express');
const router = express.Router();
const products = require('../data/products.json');

// In-memory store (replace with a real DB like MongoDB/Postgres in production)
const orders = [];
let nextId = 1000;

function generateOrderId() {
  return `MUP-${Date.now()}-${nextId++}`;
}

// POST /api/orders — place a new order
router.post('/', (req, res) => {
  const { productId, color, storage, quantity, customer } = req.body;

  // ── Validation ────────────────────────────────────────────────────────────
  const errors = [];

  if (!productId) errors.push('productId is required');
  if (!color)     errors.push('color is required');
  if (!storage)   errors.push('storage is required');
  if (!quantity || quantity < 1 || quantity > 10) errors.push('quantity must be between 1 and 10');

  if (!customer)               errors.push('customer object is required');
  if (customer && !customer.name)  errors.push('customer.name is required');
  if (customer && !customer.email) errors.push('customer.email is required');
  if (customer && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    errors.push('customer.email is invalid');
  }

  if (errors.length) {
    return res.status(400).json({ success: false, errors });
  }

  // ── Check product exists ──────────────────────────────────────────────────
  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found' });
  }

  const validColor   = product.colors.find(c => c.name === color);
  const validStorage = product.storage.includes(storage);

  if (!validColor)   return res.status(400).json({ success: false, error: 'Invalid color for this product' });
  if (!validStorage) return res.status(400).json({ success: false, error: 'Invalid storage option for this product' });

  // ── Build order ───────────────────────────────────────────────────────────
  const order = {
    id:         generateOrderId(),
    productId,
    productName: product.name,
    color,
    storage,
    quantity:   parseInt(quantity),
    unitPrice:  product.price,
    total:      product.price * parseInt(quantity),
    customer,
    status:     'confirmed',
    createdAt:  new Date().toISOString()
  };

  orders.push(order);

  console.log(`✅ New order: ${order.id} — ${order.productName} (${color}, ${storage}) x${quantity} for ${customer.email}`);

  res.status(201).json({
    success: true,
    message: 'Order placed successfully!',
    data: {
      orderId:    order.id,
      total:      order.total,
      status:     order.status,
      createdAt:  order.createdAt
    }
  });
});

// GET /api/orders/:id — look up an order by ID
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }
  res.json({ success: true, data: order });
});

module.exports = router;
