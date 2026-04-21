const orderModel = require('../models/orderModel');

async function placeOrder(req, res) {
  try {
    const { shippingAddress } = req.body;
    if (!shippingAddress) return res.status(400).json({ error: 'Shipping address is required' });

    const order = await orderModel.createOrder(req.user.id, shippingAddress);
    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (error) {
    if (error.message === 'Cart is empty') {
      return res.status(400).json({ error: 'Cart is empty' });
    }
    res.status(500).json({ error: 'Failed to place order' });
  }
}

async function getOrders(req, res) {
  try {
    const orders = await orderModel.getOrdersByUser(req.user.id);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
}

module.exports = { placeOrder, getOrders };
