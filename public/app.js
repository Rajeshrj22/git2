const STORE_KEY = 'kkg_store';
const USER_KEY = 'kkg_current_user';
const CART_KEY = 'kkg_cart';
const ORDER_KEY = 'kkg_orders';
const ADMIN_EMAIL = 'admin@kadhalkoodu.com';
const ADMIN_PASSWORD = 'admin123';

function seedData() {
  const current = localStorage.getItem(STORE_KEY);
  if (!current) {
    const defaultProducts = [
      {
        id: 1,
        name: 'Luxury Gift Box',
        description: 'Premium curated gift box for birthdays and anniversaries.',
        price: 1499,
        stock: 18,
        category: 'Luxury',
        image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
        available: true
      },
      {
        id: 2,
        name: 'Rose & Candle Combo',
        description: 'Romantic combo of fresh roses and scented candle.',
        price: 899,
        stock: 25,
        category: 'Romantic',
        image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=80',
        available: true
      },
      {
        id: 3,
        name: 'Personalized Name Mug',
        description: 'Custom mug with the recipient name and message.',
        price: 599,
        stock: 32,
        category: 'Personalized',
        image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80',
        available: true
      },
      {
        id: 4,
        name: 'Birthday Celebration Pack',
        description: 'A colorful surprise pack made for happy birthdays.',
        price: 1299,
        stock: 15,
        category: 'Birthday',
        image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80',
        available: true
      },
      {
        id: 5,
        name: 'Wedding Keepsake Set',
        description: 'Elegant keepsake set for weddings and milestones.',
        price: 1899,
        stock: 10,
        category: 'Wedding',
        image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
        available: true
      },
      {
        id: 6,
        name: 'Kids Surprise Gift',
        description: 'Playful gift box filled with little joys for kids.',
        price: 799,
        stock: 22,
        category: 'Kids',
        image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80',
        available: true
      }
    ];

    const allUsers = [
      {
        id: 1,
        name: 'Owner',
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: 'admin'
      }
    ];

    localStorage.setItem(STORE_KEY, JSON.stringify({ products: defaultProducts, users: allUsers, orders: [] }));
  }
}

function getStore() {
  seedData();
  return JSON.parse(localStorage.getItem(STORE_KEY));
}

function saveStore(store) {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(USER_KEY));
}

function setCurrentUser(user) {
  if (!user) {
    localStorage.removeItem(USER_KEY);
    return;
  }
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getOrders() {
  return getStore().orders || [];
}

function showFlash(message, type = 'success') {
  const flash = document.getElementById('flash');
  if (!flash) return;
  flash.textContent = message;
  flash.className = `flash ${type}`;
  flash.classList.remove('hidden');

  clearTimeout(showFlash.timeoutId);
  showFlash.timeoutId = setTimeout(() => {
    flash.classList.add('hidden');
  }, 3000);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function updateHeader() {
  const currentUser = getCurrentUser();
  const welcomeText = document.getElementById('welcomeText');
  const logoutBtn = document.getElementById('logoutBtn');
  const loginLink = document.getElementById('loginLink');
  const registerLink = document.getElementById('registerLink');
  const adminLink = document.getElementById('adminLink');
  const manageProductsBtn = document.getElementById('manageProductsBtn');
  const cartLink = document.getElementById('cartLink');
  const cartCount = document.getElementById('cartCount');

  if (cartCount) cartCount.textContent = getCartCount();

  if (welcomeText) {
    if (currentUser) {
      welcomeText.hidden = false;
      welcomeText.textContent = `Hi, ${currentUser.name}`;
    } else {
      welcomeText.hidden = true;
    }
  }

  if (logoutBtn) {
    logoutBtn.hidden = !currentUser;
  }

  if (loginLink) {
    loginLink.hidden = !!currentUser;
  }

  if (registerLink) {
    registerLink.hidden = !!currentUser;
  }

  if (adminLink) {
    adminLink.hidden = !(currentUser && currentUser.role === 'admin');
  }

  if (manageProductsBtn) {
    manageProductsBtn.hidden = !(currentUser && currentUser.role === 'admin');
  }

  if (cartLink) {
    cartLink.hidden = !currentUser || currentUser.role !== 'user';
  }

  if (logoutBtn) {
    logoutBtn.onclick = () => {
      setCurrentUser(null);
      window.location.href = '/';
    };
  }
}

function renderHomePage() {
  const store = getStore();
  const productGrid = document.getElementById('productGrid');
  if (!productGrid) return;

  const products = store.products.filter((product) => product.available);
  productGrid.innerHTML = products.map((product) => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-body">
        <div class="tag-row">
          <span class="tag">${product.category}</span>
          ${product.stock <= 10 ? '<span class="stock-tag low">Low stock</span>' : ''}
        </div>
        <h4>${product.name}</h4>
        <p>${product.description}</p>
        <div class="product-meta">
          <strong>₹${product.price}</strong>
          <span>${product.stock} left</span>
        </div>
        <div class="product-actions">
          ${getCurrentUser() && getCurrentUser().role === 'user'
            ? `<button class="btn dark" type="button" data-add-cart="${product.id}">Add to cart</button>`
            : `<a class="btn dark" href="/login.html">Login to buy</a>`}
        </div>
      </div>
    </article>
  `).join('');

  document.querySelectorAll('[data-add-cart]').forEach((button) => {
    button.addEventListener('click', () => addToCart(Number(button.dataset.addCart)));
  });

  const cartDrawer = document.getElementById('cartDrawer');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const checkoutBtn = document.getElementById('checkoutBtn');

  if (cartDrawer) {
    const cartItems = document.getElementById('cartItems');
    const cart = getCart();
    if (!cart.length) {
      cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    } else {
      const items = cart.map((item) => {
        const product = store.products.find((p) => p.id === item.productId);
        if (!product) return '';
        return `
          <div class="cart-item-row">
            <div>
              <strong>${product.name}</strong>
              <span>₹${product.price} each</span>
            </div>
            <div class="cart-controls">
              <button type="button" data-qty-change="${product.id}" data-action="decrease">-</button>
              <span>${item.quantity}</span>
              <button type="button" data-qty-change="${product.id}" data-action="increase">+</button>
            </div>
          </div>
        `;
      }).join('');
      cartItems.innerHTML = items;
    }

    const total = getCart().reduce((sum, item) => {
      const product = store.products.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);

    const cartTotal = document.getElementById('cartTotal');
    if (cartTotal) cartTotal.textContent = `₹${total}`;

    document.querySelectorAll('[data-qty-change]').forEach((button) => {
      button.addEventListener('click', () => changeCartQuantity(Number(button.dataset.qtyChange), button.dataset.action));
    });
  }

  const cartLink = document.getElementById('cartLink');
  if (cartLink) {
    cartLink.onclick = (event) => {
      event.preventDefault();
      if (cartDrawer) cartDrawer.classList.toggle('hidden');
    };
  }

  if (closeCartBtn) {
    closeCartBtn.onclick = () => cartDrawer.classList.add('hidden');
  }

  if (checkoutBtn) {
    checkoutBtn.onclick = () => {
      const currentUser = getCurrentUser();
      if (!currentUser || currentUser.role !== 'user') {
        window.location.href = '/login.html';
        return;
      }

      if (!getCart().length) {
        showFlash('Your cart is empty.', 'error');
        return;
      }

      openCheckout();
    };
  }
}

function addToCart(productId) {
  const currentUser = getCurrentUser();
  if (!currentUser || currentUser.role !== 'user') {
    window.location.href = '/login.html';
    return;
  }

  const store = getStore();
  const product = store.products.find((p) => p.id === productId);
  if (!product || !product.available || product.stock <= 0) {
    showFlash('This product is sold out or unavailable.', 'error');
    return;
  }

  const cart = getCart();
  const itemIndex = cart.findIndex((item) => item.productId === productId);
  if (itemIndex >= 0) {
    cart[itemIndex].quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }

  saveCart(cart);
  updateHeader();
  renderHomePage();
  showFlash(`${product.name} added to cart.`);
}

function changeCartQuantity(productId, action) {
  const cart = getCart();
  const item = cart.find((entry) => entry.productId === productId);
  if (!item) return;

  if (action === 'increase') {
    item.quantity += 1;
  } else {
    item.quantity -= 1;
  }

  const filtered = cart.filter((entry) => entry.quantity > 0);
  saveCart(filtered);
  updateHeader();
  renderHomePage();
}

function openCheckout() {
  const store = getStore();
  const cart = getCart();
  const total = cart.reduce((sum, item) => {
    const product = store.products.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const ownerPhone = '9876543210';
  const ownerLink = `https://wa.me/${ownerPhone}?text=Hello%20Kadhal%20Koodu%20Gifts%2C%20I%20want%20to%20confirm%20my%20gift%20order.`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(ownerLink)}`;

  const overlay = document.createElement('div');
  overlay.className = 'checkout-modal';
  overlay.innerHTML = `
    <div class="checkout-panel">
      <div class="cart-header">
        <h3>Checkout</h3>
        <button type="button" class="icon-btn close-checkout">×</button>
      </div>
      <div class="checkout-content">
        <div>
          <div class="checkout-items">
            ${cart.map((item) => {
              const product = store.products.find((p) => p.id === item.productId);
              return `<div class="checkout-line"><span>${product.name} × ${item.quantity}</span><strong>₹${product.price * item.quantity}</strong></div>`;
            }).join('')}
          </div>
          <div class="summary-row total-row"><span>Total</span><strong>₹${total}</strong></div>
          <button id="confirmOrderBtn" class="btn dark full" type="button">Confirm purchase</button>
        </div>
        <div class="qr-panel">
          <h3>Owner QR code</h3>
          <img class="owner-qr" src="${qrUrl}" alt="Owner QR code" />
          <p>Owner phone: <strong>${ownerPhone}</strong></p>
          <a class="btn light full" href="${ownerLink}" target="_blank" rel="noreferrer">Message owner on WhatsApp</a>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector('.close-checkout').onclick = () => overlay.remove();
  overlay.querySelector('#confirmOrderBtn').onclick = () => {
    confirmPurchase();
    overlay.remove();
  };
}

function confirmPurchase() {
  const currentUser = getCurrentUser();
  const store = getStore();
  const cart = getCart();

  if (!currentUser || currentUser.role !== 'user' || !cart.length) {
    showFlash('You need to add items to your cart first.', 'error');
    return;
  }

  const order = {
    id: Date.now(),
    userName: currentUser.name,
    total: cart.reduce((sum, item) => {
      const product = store.products.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0),
    createdAt: new Date().toISOString(),
    items: cart.map((item) => {
      const product = store.products.find((p) => p.id === item.productId);
      return {
        name: product.name,
        quantity: item.quantity,
        price: product.price
      };
    })
  };

  store.orders.unshift(order);
  cart.forEach((item) => {
    const product = store.products.find((p) => p.id === item.productId);
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity);
    }
  });

  saveStore(store);
  saveCart([]);
  updateHeader();
  renderHomePage();
  renderAdminPage();

  const message = `Order #${order.id} placed successfully.`;
  showFlash(message, 'success');
  window.location.href = '/';
}

function renderAdminPage() {
  const currentUser = getCurrentUser();
  if (!currentUser || currentUser.role !== 'admin') {
    window.location.href = '/login.html?role=admin';
    return;
  }

  const store = getStore();
  const totalSales = store.orders.reduce((sum, order) => sum + order.total, 0);
  const lowStockProducts = store.products.filter((product) => product.stock <= 10);

  const totalSalesEl = document.getElementById('totalSales');
  const totalOrdersEl = document.getElementById('totalOrders');
  const lowStockCountEl = document.getElementById('lowStockCount');

  if (totalSalesEl) totalSalesEl.textContent = `₹${totalSales}`;
  if (totalOrdersEl) totalOrdersEl.textContent = String(store.orders.length);
  if (lowStockCountEl) lowStockCountEl.textContent = String(lowStockProducts.length);

  const adminProductList = document.getElementById('adminProductList');
  if (adminProductList) {
    adminProductList.innerHTML = store.products.map((product) => `
      <div class="catalog-card">
        <img src="${product.image}" alt="${product.name}" />
        <div>
          <h4>${product.name}</h4>
          <p>₹${product.price} • ${product.stock} in stock</p>
          <div class="catalog-actions">
            <span class="tag ${product.available ? 'available' : 'offline'}">${product.available ? 'Available' : 'Unavailable'}</span>
            <div class="mini-actions">
              <button type="button" class="btn light" data-toggle-product="${product.id}">${product.available ? 'Mark unavailable' : 'Mark available'}</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('[data-toggle-product]').forEach((button) => {
      button.addEventListener('click', () => toggleProduct(Number(button.dataset.toggleProduct)));
    });
  }

  const notificationList = document.getElementById('notificationList');
  if (notificationList) {
    notificationList.innerHTML = store.orders.length
      ? store.orders.slice(0, 5).map((order) => `
        <li>
          <strong>${order.userName}</strong>
          <span>${order.userName} placed a new order for ${order.items.length} item(s).</span>
          <small>${new Date(order.createdAt).toLocaleString()}</small>
        </li>
      `).join('')
      : '<li><span>No notifications yet.</span></li>';
  }

  const orderList = document.getElementById('orderList');
  if (orderList) {
    orderList.innerHTML = store.orders.length
      ? store.orders.slice(0, 8).map((order) => `
        <li>
          <span>#${order.id} • ${order.userName}</span>
          <strong>₹${order.total}</strong>
          <small>${new Date(order.createdAt).toLocaleString()}</small>
        </li>
      `).join('')
      : '<li><span>No orders yet.</span></li>';
  }
}

function toggleProduct(productId) {
  const store = getStore();
  const product = store.products.find((item) => item.id === productId);
  if (!product) return;

  product.available = !product.available;
  saveStore(store);
  renderAdminPage();
  showFlash('Product availability updated.', 'success');
}

function addProduct(event) {
  event.preventDefault();
  const store = getStore();
  const name = document.getElementById('productName').value.trim();
  const description = document.getElementById('productDescription').value.trim();
  const price = Number(document.getElementById('productPrice').value);
  const stock = Number(document.getElementById('productStock').value);
  const category = document.getElementById('productCategory').value.trim();
  const image = document.getElementById('productImage').value || 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80';

  if (!name || !description || !category || !price) {
    showFlash('Please complete the product form.', 'error');
    return;
  }

  store.products.unshift({
    id: Date.now(),
    name,
    description,
    price,
    stock,
    category,
    image,
    available: true
  });

  saveStore(store);
  document.getElementById('productForm').reset();
  renderAdminPage();
  showFlash('Gift added to the catalog.', 'success');
}

function handleLoginSubmit(event) {
  event.preventDefault();
  const role = document.querySelector('.tab.active')?.dataset.role || 'user';
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;
  const store = getStore();
  const user = store.users.find((entry) => entry.email.toLowerCase() === email && entry.role === role);

  if (!user || user.password !== password) {
    showFlash('Invalid email or password.', 'error');
    return;
  }

  setCurrentUser({ id: user.id, name: user.name, email: user.email, role: user.role });
  window.location.href = user.role === 'admin' ? '/admin.html' : '/';
}

function handleRegisterSubmit(event) {
  event.preventDefault();
  const store = getStore();
  const name = document.getElementById('registerName').value.trim();
  const email = document.getElementById('registerEmail').value.trim().toLowerCase();
  const password = document.getElementById('registerPassword').value;

  if (!name || !email || !password) {
    showFlash('Please fill all required details.', 'error');
    return;
  }

  if (store.users.some((user) => user.email.toLowerCase() === email)) {
    showFlash('This email is already registered.', 'error');
    return;
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
    role: 'user'
  };

  store.users.push(newUser);
  saveStore(store);
  setCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email, role: 'user' });
  window.location.href = '/';
}

function initLoginPage() {
  const role = new URLSearchParams(window.location.search).get('role');
  const tabs = document.querySelectorAll('.tab');
  const loginRole = role === 'admin' ? 'admin' : 'user';

  tabs.forEach((tab) => {
    const isActive = tab.dataset.role === loginRole;
    tab.classList.toggle('active', isActive);
    tab.onclick = () => {
      tabs.forEach((item) => item.classList.toggle('active', item === tab));
      const target = tab.dataset.role === 'admin' ? '/login.html?role=admin' : '/login.html';
      window.location.href = target;
    };
  });

  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  if (loginForm) loginForm.addEventListener('submit', handleLoginSubmit);
  if (registerForm) registerForm.addEventListener('submit', handleRegisterSubmit);
}

function initAdminPage() {
  updateHeader();
  renderAdminPage();
  const productForm = document.getElementById('productForm');
  if (productForm) productForm.addEventListener('submit', addProduct);
}

function initHomePage() {
  updateHeader();
  renderHomePage();
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  if (page === 'home') initHomePage();
  if (page === 'login') initLoginPage();
  if (page === 'admin') initAdminPage();

  const currentUser = getCurrentUser();
  if (currentUser && currentUser.role === 'admin' && window.location.pathname === '/login.html') {
    window.location.href = '/admin.html';
  }
});
