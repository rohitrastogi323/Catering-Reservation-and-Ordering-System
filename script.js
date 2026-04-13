// Shared Script for CaterDelight - Advanced Frontend Logic
// Handles cart, forms, modals, navigation, animations, localStorage

class CaterDelightApp {
  constructor() {
    this.cartKey = 'caterdelight-cart';
    this.init();
  }

  init() {
    this.loadCart();
    this.initNavigation();
    this.initModals();
    this.initForms();
    this.initCartFunctions();
    this.initSmoothScroll();
    this.initAnimations();
    this.initServiceWorker();
    this.handleDarkModePersistence();
  }

  // Cart Management
  loadCart() {
    this.cart = JSON.parse(localStorage.getItem(this.cartKey) || '[]');
    this.updateCartUI();
  }

  saveCart() {
    localStorage.setItem(this.cartKey, JSON.stringify(this.cart));
    this.updateCartUI();
  }

  addToCart(item) {
    const existing = this.cart.find(cartItem => cartItem.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({ ...item, quantity: 1 });
    }
    this.saveCart();
    this.showNotification('Item added to cart!', 'success');
  }

  removeFromCart(id) {
    this.cart = this.cart.filter(item => item.id !== id);
    this.saveCart();
  }

  updateQuantity(id, quantity) {
    const item = this.cart.find(item => item.id === id);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart();
    }
  }

  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  updateCartUI() {
    document.querySelectorAll('[data-cart-count]').forEach(el => {
      el.textContent = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    });
  }

  // Navigation
  initNavigation() {
    // Mobile menu handled by Alpine.js
    // Desktop nav smooth transitions already in CSS
  }

  // Modals
  initModals() {
    document.addEventListener('click', (e) => {
      if (e.target.dataset.modalOpen) {
        this.openModal(e.target.dataset.modalOpen);
      }
      if (e.target.dataset.modalClose) {
        this.closeModal(e.target.dataset.modalClose);
      }
    });
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('show');
      document.body.style.overflow = '';
    }
  }

  // Forms
  initForms() {
    document.querySelectorAll('form').forEach(form => {
      form.addEventListener('submit', (e) => this.handleFormSubmit(e));
    });
  }

  handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    if (this.validateForm(form, data)) {
      this.showNotification('Form submitted successfully!', 'success');
      form.reset();
      // Simulate API call
      setTimeout(() => {
        this.showNotification('Your reservation/order is confirmed!', 'success');
      }, 1000);
    }
  }

  validateForm(form, data) {
    let isValid = true;
    form.querySelectorAll('.form-input').forEach(input => {
      if (!input.value.trim()) {
        input.classList.add('border-red-500');
        input.classList.remove('border-green-500');
        isValid = false;
      } else {
        input.classList.add('border-green-500');
        input.classList.remove('border-red-500');
      }
    });

    // Email validation
    const email = data.email;
    if (email && !/^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$/.test(email)) {
      isValid = false;
      document.querySelector(`[name="email"]`).classList.add('border-red-500');
    }

    return isValid;
  }

  // Cart Functions
  initCartFunctions() {
    // Quick add buttons
    document.addEventListener('click', (e) => {
      if (e.target.dataset.addToCart) {
        const item = JSON.parse(e.target.dataset.addToCart);
        this.addToCart(item);
      }
    });
  }

  // Smooth Scroll
  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // Animations
  initAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-fade-in-up, [class*="animate-"]').forEach(el => {
      observer.observe(el);
    });
  }

  // Service Worker
  initServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js')
        .then(reg => console.log('SW registered', reg))
        .catch(err => console.log('SW registration failed', err));
    }
  }

  // Dark Mode Persistence
  handleDarkModePersistence() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  }

  // Notifications
  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-6 z-50 p-6 rounded-3xl shadow-2xl text-white transform translate-x-full transition-transform duration-500 animate-slide-in-right ${type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-indigo-500'}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);
    
    setTimeout(() => {
      notification.remove();
    }, 4000);
  }
}

// Menu Items Data (for demo)
window.menuItems = [
{ id: 1, name: 'Grilled Salmon', price: 45.99, category: 'mains' },
{ id: 2, name: 'Beef Wellington', price: 89.99, category: 'mains' },
{ id: 3, name: 'Classic Tiramisu', price: 12.99, category: 'desserts' },
  { id: 4, name: 'Caesar Salad', price: 18.99, category: 'appetizers', image: 'https://images.unsplash.com/photo-1515549821416-cf8d374ed914?w=400' },
  { id: 5, name: 'Truffle Pasta', price: 38.99, category: 'mains', image: 'https://images.unsplash.com/photo-1621996346565-e3adc808ec38?w=400' },
  { id: 6, name: 'Chocolate Lava Cake', price: 15.99, category: 'desserts', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' },
  // Add more items as needed
];

// Initialize app when DOM loaded
document.addEventListener('DOMContentLoaded', () => {
  window.app = new CaterDelightApp();
});

// Export for page-specific use
window.CaterDelightApp = CaterDelightApp;
