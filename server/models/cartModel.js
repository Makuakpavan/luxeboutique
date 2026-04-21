const { getDb } = require('../db/database');

async function getCartItems(userId) {
  const db = await getDb();
  return db.all(`
    SELECT c.id, c.product_id, c.quantity, p.name, p.price, p.image_url 
    FROM cart_items c
    JOIN products p ON c.product_id = p.id
    WHERE c.user_id = ?
  `, [userId]);
}

async function addItem(userId, productId, quantity = 1) {
  const db = await getDb();
  // Check if item already in cart
  const item = await db.get('SELECT quantity FROM cart_items WHERE user_id = ? AND product_id = ?', [userId, productId]);
  
  if (item) {
    const newQty = item.quantity + quantity;
    await db.run('UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?', [newQty, userId, productId]);
  } else {
    await db.run('INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)', [userId, productId, quantity]);
  }
}

async function updateItem(userId, productId, quantity) {
  const db = await getDb();
  if (quantity <= 0) {
    await removeItem(userId, productId);
  } else {
    await db.run('UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?', [quantity, userId, productId]);
  }
}

async function removeItem(userId, productId) {
  const db = await getDb();
  await db.run('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?', [userId, productId]);
}

async function emptyCart(userId) {
  const db = await getDb();
  await db.run('DELETE FROM cart_items WHERE user_id = ?', [userId]);
}

module.exports = { getCartItems, addItem, updateItem, removeItem, emptyCart };
