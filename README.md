# Luxe: Premium E-commerce Store

A full-stack, aesthetically pleasing, responsive simple e-commerce application built with Vanilla JS, Express.js, and SQLite.

## Features

- **Storefront**: Browse products with a clean, premium user interface (Glassmorphism, animations).
- **Product Details**: View individual product pages before adding to cart.
- **Cart Management**: Add, update quantity, and remove items with real-time summary.
- **Authentication**: JWT-based login and registration (password securely hashed with bcrypt).
- **Checkout**: Secure checkout flow and persistent order history for logged-in users.
- **Backend API**: RESTful architecture utilizing an MVC pattern wrapper around SQLite queries.

## Tech Stack

- **Frontend**: HTML5, Vanilla CSS, Vanilla JavaScript (ES6+ Mobile-Responsive SPA layout pattern)
- **Backend**: Node.js, Express.js, CORS, Morgan
- **Database**: SQLite (via `sqlite` and `sqlite3` driver)
- **Authentication**: `jsonwebtoken`, `bcrypt` for password hashing

## Project Layout

```
.
├── client/              # Frontend Assets & Logic
│   ├── css/style.css    # Premium CSS design
│   ├── js/
│   │   ├── api.js       # Wrapper around fetch()
│   │   ├── app.js       # SPA router
│   │   ├── auth.js      # Auth state manager
│   │   ├── cart.js      # Cart state manager
│   │   └── ui.js        # Dynamic HTML rendering methods
│   └── index.html       # Base Layout
├── server/              # Backend Express App
│   ├── db/
│   │   ├── database.js  # SQLite connection factory
│   │   └── setup.js     # Script to initialize schema & seed
│   ├── models/          # Data Access layer (SQL Queries)
│   ├── controllers/     # Business logic & Route handlers
│   ├── routes/          # Express Routers
│   ├── middleware/      # JWT Authentication checking
│   └── server.js        # Express Node entry point
├── package.json
├── .env.example
└── README.md
```

## Setup Instructions

1. **Prerequisites**
   Ensure you have Node.js and npm installed.

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   Duplicate `.env.example` to `.env` and verify the settings.

4. **Initialize Database**
   This will create the SQLite database `database.sqlite` in `server/db` and seed it with 6 initial products and a test user (`test@example.com` / `password123`).
   ```bash
   npm run seed
   ```

5. **Run the Application**
   ```bash
   npm start
   # Or for development: npm run dev
   ```

6. **View the Store**
   Open your browser and navigate to `http://localhost:3000`.

## Testing the Flow
- Browse the storefront without logging in.
- Click "Log In" and login using `test@example.com` / `password123`.
- Add an item to your cart and navigate to the cart section.
- Proceed to checkout and enter a dummy shipping address.
- Visit "My Orders" to see your completed transaction.
