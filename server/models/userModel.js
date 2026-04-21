const { getDb } = require('../db/database');

async function createUser(name, email, passwordHash) {
  const db = await getDb();
  const result = await db.run(
    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
    [name, email, passwordHash]
  );
  return { id: result.lastID, name, email };
}

async function getUserByEmail(email) {
  const db = await getDb();
  return db.get('SELECT * FROM users WHERE email = ?', [email]);
}

module.exports = { createUser, getUserByEmail };
