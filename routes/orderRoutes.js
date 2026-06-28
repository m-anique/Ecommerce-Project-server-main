const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.post('/', async (req, res) => {
  try {
    console.log('Order received:', req.body);
    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (err) {
    console.error('Order error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

router.get('/myorders', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;