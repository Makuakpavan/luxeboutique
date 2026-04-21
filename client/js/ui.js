const ui = {
  container: document.getElementById('app-content'),

  async renderHome() {
    this.container.innerHTML = '<div class="text-center"><p>Loading products...</p></div>';
    try {
      const products = await api.getProducts();
      let html = '<h1 class="title">Latest Collection</h1><div class="products-grid">';
      
      products.forEach(p => {
        html += `
          <div class="product-card" data-route="product" data-id="${p.id}">
            <div class="product-image-container">
              <img src="${p.image_url}" alt="${p.name}">
            </div>
            <div class="product-info">
              <h3 class="product-title">${p.name}</h3>
              <p class="product-price">$${p.price.toFixed(2)}</p>
            </div>
          </div>
        `;
      });
      html += '</div>';
      this.container.innerHTML = html;
    } catch (e) {
      this.container.innerHTML = '<p class="text-center">Failed to load products. Please try again later.</p>';
    }
  },

  async renderProduct(id) {
    this.container.innerHTML = '<div class="text-center"><p>Loading...</p></div>';
    try {
      const p = await api.getProduct(id);
      this.container.innerHTML = `
        <div class="product-detail">
          <div class="detail-image">
            <img src="${p.image_url}" alt="${p.name}">
          </div>
          <div class="detail-info">
            <h1 class="title">${p.name}</h1>
            <p class="price">$${p.price.toFixed(2)}</p>
            <p class="desc">${p.description}</p>
            <button class="btn btn-primary" onclick="cart.add(${p.id})">Add to Cart</button>
          </div>
        </div>
      `;
    } catch (e) {
      this.container.innerHTML = '<p class="text-center">Product not found.</p>';
    }
  },

  renderCart() {
    if (!auth.isLoggedIn()) {
      app.navigate('login');
      return;
    }

    if (cart.items.length === 0) {
      this.container.innerHTML = `
        <div class="text-center" style="padding: 4rem 0;">
          <h2 class="title">Your Cart is Empty</h2>
          <p style="margin-bottom: 2rem; color: var(--text-muted);">Looks like you haven't added anything yet.</p>
          <button class="btn btn-primary" data-route="home">Continue Shopping</button>
        </div>
      `;
      return;
    }

    let itemsHtml = '';
    cart.items.forEach(c => {
      itemsHtml += `
        <div class="cart-item">
          <img src="${c.image_url}" alt="${c.name}" class="cart-item-img">
          <div class="cart-item-info">
            <h4>${c.name}</h4>
            <p>$${c.price.toFixed(2)}</p>
          </div>
          <div class="cart-actions">
            <input type="number" class="qty-input" value="${c.quantity}" min="1" onchange="cart.updateQuantity(${c.product_id}, parseInt(this.value))">
            <button class="remove-btn" onclick="cart.remove(${c.product_id})">Remove</button>
          </div>
        </div>
      `;
    });

    this.container.innerHTML = `
      <h1 class="title">Your Cart</h1>
      <div class="cart-layout">
        <div class="cart-items">
          ${itemsHtml}
        </div>
        <div class="cart-summary">
          <h3>Order Summary</h3>
          <div style="margin-top: 1.5rem;">
            <div class="summary-row">
              <span>Subtotal</span>
              <span>$${cart.getTotalPrice().toFixed(2)}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div class="summary-row summary-total">
              <span>Total</span>
              <span>$${cart.getTotalPrice().toFixed(2)}</span>
            </div>
            <button class="btn btn-primary" style="width: 100%; margin-top: 2rem;" data-route="checkout">Proceed to Checkout</button>
          </div>
        </div>
      </div>
    `;
  },

  renderLogin() {
    this.container.innerHTML = `
      <div class="auth-container">
        <h2 class="title" style="text-align: center; font-size: 2rem;">Welcome Back</h2>
        <form id="login-form">
          <div class="form-group">
            <label>Email</label>
            <input type="email" id="login-email" class="form-control" required>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" id="login-password" class="form-control" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Log In</button>
        </form>
        <p style="text-align: center; margin-top: 1.5rem; color: var(--text-muted);">
          Don't have an account? <a href="#" data-route="register" style="color: var(--primary-color); font-weight: 500;">Sign up</a>
        </p>
      </div>
    `;

    document.getElementById('login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const pwd = document.getElementById('login-password').value;
      const success = await auth.login(email, pwd);
      if (success) app.navigate('home');
    });
  },

  renderRegister() {
    this.container.innerHTML = `
      <div class="auth-container">
        <h2 class="title" style="text-align: center; font-size: 2rem;">Create Account</h2>
        <form id="register-form">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" id="reg-name" class="form-control" required>
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" id="reg-email" class="form-control" required>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" id="reg-password" class="form-control" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Sign Up</button>
        </form>
        <p style="text-align: center; margin-top: 1.5rem; color: var(--text-muted);">
          Already have an account? <a href="#" data-route="login" style="color: var(--primary-color); font-weight: 500;">Log in</a>
        </p>
      </div>
    `;

    document.getElementById('register-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value;
      const email = document.getElementById('reg-email').value;
      const pwd = document.getElementById('reg-password').value;
      const success = await auth.register(name, email, pwd);
      if (success) app.navigate('home');
    });
  },

  renderCheckout() {
    if (!auth.isLoggedIn() || cart.items.length === 0) {
      app.navigate('home');
      return;
    }

    this.container.innerHTML = `
      <div class="auth-container" style="max-width: 600px;">
        <h2 class="title">Secure Checkout</h2>
        <form id="checkout-form">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" class="form-control" value="${auth.getUser().name}" required>
          </div>
          <div class="form-group">
            <label>Shipping Address</label>
            <textarea id="checkout-address" class="form-control" rows="3" required></textarea>
          </div>
          <div class="form-group">
            <label>Payment Method (Placeholder)</label>
            <select class="form-control" disabled>
              <option>Credit Card (Mock)</option>
            </select>
          </div>
          <div class="summary-row summary-total" style="margin-bottom: 2rem;">
            <span>Total to Pay</span>
            <span>$${cart.getTotalPrice().toFixed(2)}</span>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Place Order</button>
        </form>
      </div>
    `;

    document.getElementById('checkout-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const address = document.getElementById('checkout-address').value;
      try {
        await api.placeOrder(address);
        await cart.fetchCart(); // This will empty the cart state as it matches DB
        alert('Order placed successfully!');
        app.navigate('orders');
      } catch (error) {
        alert(error.message);
      }
    });
  },

  async renderOrders() {
    if (!auth.isLoggedIn()) {
      app.navigate('login');
      return;
    }

    this.container.innerHTML = '<div class="text-center"><p>Loading orders...</p></div>';
    try {
      const orders = await api.getOrders();
      if (orders.length === 0) {
        this.container.innerHTML = `
          <div class="text-center" style="padding: 4rem 0;">
            <h2 class="title">No Orders Yet</h2>
            <button class="btn btn-primary" data-route="home">Start Shopping</button>
          </div>
        `;
        return;
      }

      let html = '<h1 class="title">Your Orders</h1>';
      orders.forEach(o => {
        const date = new Date(o.created_at).toLocaleDateString();
        html += `
          <div class="cart-items" style="margin-bottom: 2rem;">
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #eee; padding-bottom: 1rem; margin-bottom: 1rem;">
              <strong>Order #${o.id}</strong>
              <span style="color: var(--text-muted);">${date} - ${o.status.toUpperCase()}</span>
            </div>
        `;
        
        o.items.forEach(i => {
          html += `
            <div class="cart-item" style="padding: 0.5rem 0;">
              <img src="${i.image_url}" class="cart-item-img" style="width: 50px; height: 50px; border-radius: 4px;">
              <div class="cart-item-info">
                <span>${i.name}</span>
              </div>
              <div>${i.quantity} x $${i.price.toFixed(2)}</div>
            </div>
          `;
        });
        
        html += `
            <div class="summary-total" style="text-align: right; margin-top: 1rem;">
              Total: $${o.total_price.toFixed(2)}
            </div>
          </div>
        `;
      });
      
      this.container.innerHTML = html;
    } catch (e) {
      this.container.innerHTML = '<p class="text-center">Failed to load orders.</p>';
    }
  }
};
