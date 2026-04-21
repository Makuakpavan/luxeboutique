let currentUser = null;

const auth = {
  init() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        currentUser = JSON.parse(userStr);
      } catch (e) {
        this.logout();
      }
    }
    this.updateNav();
  },

  async login(email, password) {
    try {
      const data = await api.login(email, password);
      this.setSession(data);
      return true;
    } catch (error) {
      alert(error.message);
      return false;
    }
  },

  async register(name, email, password) {
    try {
      const data = await api.register(name, email, password);
      this.setSession(data);
      return true;
    } catch (error) {
      alert(error.message);
      return false;
    }
  },

  setSession(data) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    currentUser = data.user;
    this.updateNav();
    // Dispatch event to refresh cart
    document.dispatchEvent(new CustomEvent('auth:login'));
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    currentUser = null;
    this.updateNav();
    document.dispatchEvent(new CustomEvent('auth:logout'));
    app.navigate('home');
  },

  isLoggedIn() {
    return !!currentUser;
  },

  getUser() {
    return currentUser;
  },

  updateNav() {
    const navLogin = document.getElementById('nav-login');
    const navLogout = document.getElementById('nav-logout');
    const navOrders = document.getElementById('nav-orders');
    
    if (this.isLoggedIn()) {
      navLogin.classList.add('hidden');
      navLogout.classList.remove('hidden');
      if (navOrders) navOrders.classList.remove('hidden');
    } else {
      navLogin.classList.remove('hidden');
      navLogout.classList.add('hidden');
      if (navOrders) navOrders.classList.add('hidden');
    }
  }
};

document.getElementById('logout-btn').addEventListener('click', (e) => {
  e.preventDefault();
  auth.logout();
});
