const { getDb } = require('../db/database');

async function getAllProducts() {
  const db = await getDb();
  return db.all('SELECT * FROM products ORDER BY created_at DESC');
}

async function getProductById(id) {
  const db = await getDb();
  return db.get('SELECT * FROM products WHERE id = ?', [id]);
}

module.exports = { getAllProducts, getProductById };
