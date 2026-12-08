const express = require('express');
const router = express.Router();

// Temporary in-memory orders store
let orders = [];
let orderIdCounter = 1000;

// Create new order (Cash on Delivery)
router.post('/', (req, res) => {
  const { userId, items, deliveryAddress, phone, notes } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  if (!deliveryAddress || !phone) {
    return res.status(400).json({ message: 'Delivery address and phone are required' });
  }

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 2.99;
  const total = subtotal + deliveryFee;

  const newOrder = {
    id: `SC${orderIdCounter++}`,
    userId: userId || 'guest',
    items,
    deliveryAddress,
    phone,
    notes: notes || '',
    subtotal,
    deliveryFee,
    total,
    paymentMethod: 'Cash on Delivery',
    status: 'pending',           // pending → confirmed → preparing → out_for_delivery → delivered
    paymentStatus: 'pending',    // pending → collected
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  orders.push(newOrder);

  // Emit real-time update (if socket is available)
  const io = req.app.get('io');
  if (io) {
    io.to(`order-${newOrder.id}`).emit('order-update', newOrder);
  }

  res.status(201).json({
    message: 'Order placed successfully. Pay on delivery.',
    order: newOrder
  });
});

// Get order by ID
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

// Update order status (used by admin / courier)
router.patch('/:id/status', (req, res) => {
  const { status, paymentStatus } = req.body;
  const order = orders.find(o => o.id === req.params.id);

  if (!order) return res.status(404).json({ message: 'Order not found' });

  if (status) order.status = status;
  if (paymentStatus) order.paymentStatus = paymentStatus;
  order.updatedAt = new Date().toISOString();

  // Notify client in real-time
  const io = req.app.get('io');
  if (io) {
    io.to(`order-${order.id}`).emit('order-update', order);
  }

  res.json({ message: 'Order updated', order });
});

// Get all orders (admin)
router.get('/', (req, res) => {
  res.json(orders);
});

module.exports = router;