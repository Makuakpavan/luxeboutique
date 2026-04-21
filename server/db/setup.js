const { getDb } = require('./database');
const bcrypt = require('bcrypt');

async function setup() {
  try {
    const db = await getDb();
    
    console.log('Creating tables...');
    
    await db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        price REAL NOT NULL,
        image_url TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        total_price REAL NOT NULL,
        shipping_address TEXT NOT NULL,
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id)
      );

      CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        product_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        price REAL NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders (id),
        FOREIGN KEY (product_id) REFERENCES products (id)
      );

      CREATE TABLE IF NOT EXISTS cart_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        product_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL DEFAULT 1,
        FOREIGN KEY (user_id) REFERENCES users (id),
        FOREIGN KEY (product_id) REFERENCES products (id),
        UNIQUE(user_id, product_id)
      );
    `);

    console.log('Checking for existing products...');
    const productCount = await db.get('SELECT COUNT(*) as count FROM products');
    
    if (productCount.count === 0) {
      console.log('Seeding products...');
      const products = [
        {
          name: 'Classic White Sneakers',
          description: 'Timeless and comfortable white sneakers for any occasion.',
          price: 59.99,
          image_url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800'
        },
        {
          name: 'Leather Messenger Bag',
          description: 'Premium full-grain leather messenger bag with laptop compartment.',
          price: 129.50,
          image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800'
        },
        {
          name: 'Minimalist Watch',
          description: 'Sleek, minimalist design watch with genuine leather strap.',
          price: 89.00,
          image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'
        },
        {
          name: 'Noise Cancelling Headphones',
          description: 'Over-ear headphones with active noise cancellation and 30hr battery.',
          price: 199.99,
          image_url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800'
        },
        {
          name: 'Ceramic Coffee Mug',
          description: 'Handcrafted ceramic mug, perfect for your morning brew.',
          price: 18.50,
          image_url: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=800'
        },
        {
          name: 'Organic Cotton T-Shirt',
          description: 'Ultra-soft, ethically made organic cotton t-shirt.',
          price: 24.00,
          image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800'
        }
      ];

      for (const p of products) {
        await db.run(
          'INSERT INTO products (name, description, price, image_url) VALUES (?, ?, ?, ?)',
          [p.name, p.description, p.price, p.image_url]
        );
      }
      console.log('Seeded 6 products.');
    }

    const userCount = await db.get('SELECT COUNT(*) as count FROM users');
    if (userCount.count === 0) {
      console.log('Seeding test user...');
      const hp = await bcrypt.hash('password123', 10);
      await db.run(
        'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
        ['Test User', 'test@example.com', hp]
      );
      console.log('Seeded test user (test@example.com / password123).');
    }

    console.log('Database setup complete.');
    process.exit(0);
  } catch (error) {
    console.error('Error setting up database:', error);
    process.exit(1);
  }
}

setup();
