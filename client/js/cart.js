const cart = {
  items: [],

  async init() {
    if (auth.isLoggedIn()) {
      await this.fetchCart();
    } else {
      this.items = [];
      this.updateBadge();
    }

    document.addEventListener('auth:login', () => this.fetchCart());
    document.addEventListener('auth:logout', () => {
      this.items = [];
      this.updateBadge();
    });
  },

  async fetchCart() {
    try {
      this.items = await api.getCart();
      this.updateBadge();
    } catch (error) {
      console.error('Failed to fetch cart', error);
    }
  },

  async add(productId) {
    if (!auth.isLoggedIn()) {
      app.navigate('login');
      return;
    }
    
    try {
      await api.addToCart(productId, 1);
      await this.fetchCart();
      alert('Product added to cart!');
    } catch (error) {
      alert(error.message);
    }
  },

  async updateQuantity(productId, quantity) {
    try {
      if (quantity <= 0) {
        await api.removeFromCart(productId);
      } else {
        await api.updateCartItem(productId, quantity);
      }
      await this.fetchCart();
      
      // If currently on cart page, re-render
      if (app.currentRoute === 'cart') {
        app.navigate('cart'); 
      }
    } catch (error) {
      alert(error.message);
    }
  },

  async remove(productId) {
    try {
      await api.removeFromCart(productId);
      await this.fetchCart();
      
      if (app.currentRoute === 'cart') {
        app.navigate('cart'); 
      }
    } catch (error) {
      alert(error.message);
    }
  },

  updateBadge() {
    const badge = document.getElementById('cart-badge');
    const totalCount = this.items.reduce((sum, item) => sum + item.quantity, 0);
    
    badge.textContent = totalCount;
    if (totalCount > 0) {
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  },

  getTotalPrice() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }
};
