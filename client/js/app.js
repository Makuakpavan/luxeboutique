const app = {
  currentRoute: 'home',

  init() {
    auth.init();
    cart.init();
    
    // Setup generic click listener for routing
    document.body.addEventListener('click', (e) => {
      // Find closest element with data-route attr
      const routeEl = e.target.closest('[data-route]');
      if (routeEl) {
        e.preventDefault();
        const route = routeEl.getAttribute('data-route');
        const id = routeEl.getAttribute('data-id');
        this.navigate(route, id);
      }
    });

    document.getElementById('year').textContent = new Date().getFullYear();

    // Initial navigation
    this.navigate('home');
  },

  navigate(route, id = null) {
    this.currentRoute = route;
    
    // Scroll to top
    window.scrollTo(0, 0);

    switch (route) {
      case 'home':
        ui.renderHome();
        break;
      case 'product':
        if (id) ui.renderProduct(id);
        break;
      case 'cart':
        ui.renderCart();
        break;
      case 'checkout':
        ui.renderCheckout();
        break;
      case 'login':
        ui.renderLogin();
        break;
      case 'register':
        ui.renderRegister();
        break;
      case 'orders':
        ui.renderOrders();
        break;
      default:
        ui.renderHome();
    }
  }
};

// Start the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
