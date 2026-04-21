const cartModel = require('../models/cartModel');

async function getCart(req, res) {
  try {
    const items = await cartModel.getCartItems(req.user.id);
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
}

async function addToCart(req, res) {
  try {
    const { productId, quantity } = req.body;
    if (!productId) return res.status(400).json({ error: 'Product ID is required' });
    
    await cartModel.addItem(req.user.id, productId, quantity || 1);
    res.status(201).json({ message: 'Item added to cart' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
}

async function updateCartItem(req, res) {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;
    await cartModel.updateItem(req.user.id, productId, quantity);
    res.json({ message: 'Cart updated' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update cart' });
  }
}

async function removeFromCart(req, res) {
  try {
    const { productId } = req.params;
    await cartModel.removeItem(req.user.id, productId);
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove item' });
  }
}

module.exports = { getCart, addToCart, updateCartItem, removeFromCart };
