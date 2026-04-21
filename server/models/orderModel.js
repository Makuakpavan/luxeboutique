const { getDb } = require('../db/database');

async function createOrder(userId, shippingAddress) {
  const db = await getDb();
  
  // Get cart items and calculate total
  const cartItems = await db.all(`
    SELECT c.product_id, c.quantity, p.price 
    FROM cart_items c
    JOIN products p ON c.product_id = p.id
    WHERE c.user_id = ?
  `, [userId]);

  if (cartItems.length === 0) throw new Error('Cart is empty');

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Insert order
  const result = await db.run(
    'INSERT INTO orders (user_id, total_price, shipping_address) VALUES (?, ?, ?)',
    [userId, totalPrice, shippingAddress]
  );
  
  const orderId = result.lastID;

  // Insert order items
  for (const item of cartItems) {
    await db.run(
      'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
      [orderId, item.product_id, item.quantity, item.price]
    );
  }

  // Clear cart
  await db.run('DELETE FROM cart_items WHERE user_id = ?', [userId]);

  return { orderId, totalPrice, status: 'pending' };
}

async function getOrdersByUser(userId) {
  const db = await getDb();
  const orders = await db.all('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [userId]);
  
  for (const order of orders) {
    order.items = await db.all(`
      SELECT o.quantity, o.price, p.name, p.image_url 
      FROM order_items o
      JOIN products p ON o.product_id = p.id
      WHERE o.order_id = ?
    `, [order.id]);
  }
  
  return orders;
}

module.exports = { createOrder, getOrdersByUser };
