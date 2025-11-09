// State Management
let cart = [];
let wishlist = [
  {
    id: "1",
    name: "Fresh Strawberries",
    price: 180,
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6",
    unit: "250g",
    discount: 15
  },
  {
    id: "2",
    name: "Organic Tomatoes",
    price: 60,
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337",
    unit: "500g"
  }
];
let selectedCategory = null;
let currentOrderId = "";
let trackingProgress = 0;
let trackingInterval = null;

// Mock Orders
const mockOrders = [
  { id: "ORD-001", date: "2025-01-15", items: 5, total: 1250, status: "delivered" },
  { id: "ORD-002", date: "2025-01-18", items: 3, total: 850, status: "in-transit" },
  { id: "ORD-003", date: "2025-01-20", items: 7, total: 2100, status: "processing" }
];

// Products Data
const products = [
  // FRUITS
  { id: "1", name: "Organic Bananas", category: "fruits", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e", price: 89, originalPrice: 109, rating: 4.5, reviewCount: 127, unit: "1 bunch (6-8 pieces)", discount: 18, isOrganic: true },
  { id: "2", name: "Fresh Apples", category: "fruits", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6", price: 149, rating: 4.8, reviewCount: 89, unit: "1 kg", badge: "Best Seller" },
  { id: "3", name: "Sweet Mangoes", category: "fruits", image: "https://images.unsplash.com/photo-1605027990121-cbae9ea5b4c8", price: 199, originalPrice: 249, rating: 4.6, reviewCount: 156, unit: "Per dozen", discount: 20 },
  { id: "4", name: "Fresh Oranges", category: "fruits", image: "https://images.unsplash.com/photo-1547514701-42782101795e", price: 129, rating: 4.4, reviewCount: 203, unit: "1 kg", isOrganic: true },
  { id: "5", name: "Ripe Avocados", category: "fruits", image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578", price: 59, originalPrice: 79, rating: 4.6, reviewCount: 156, unit: "Each", discount: 25 },
  
  // VEGETABLES
  { id: "6", name: "Fresh Carrots", category: "vegetables", image: "https://images.unsplash.com/photo-1445282768818-728615cc910a", price: 79, rating: 4.7, reviewCount: 78, unit: "Per 500g", badge: "Farm Fresh" },
  { id: "7", name: "Organic Baby Spinach", category: "vegetables", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb", price: 99, rating: 4.4, reviewCount: 203, unit: "250g bag", isOrganic: true },
  { id: "8", name: "Fresh Tomatoes", category: "vegetables", image: "https://images.unsplash.com/photo-1546470427-e4945e6f2ba6", price: 69, rating: 4.5, reviewCount: 167, unit: "Per 500g" },
  { id: "9", name: "Red Onions", category: "vegetables", image: "https://images.unsplash.com/photo-1508747703725-719777637510", price: 49, rating: 4.3, reviewCount: 142, unit: "Per kg" },
  { id: "10", name: "Fresh Broccoli", category: "vegetables", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a", price: 89, rating: 4.6, reviewCount: 98, unit: "Per 500g", isOrganic: true },
  
  // DAIRY
  { id: "11", name: "Fresh Milk", category: "dairy", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b", price: 45, rating: 4.7, reviewCount: 234, unit: "1 liter", badge: "Farm Fresh" },
  { id: "12", name: "Greek Yogurt", category: "dairy", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777", price: 89, rating: 4.5, reviewCount: 156, unit: "500g", isOrganic: true },
  { id: "13", name: "Cheddar Cheese", category: "dairy", image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d", price: 249, rating: 4.8, reviewCount: 189, unit: "200g block" },
  { id: "14", name: "Fresh Eggs", category: "dairy", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f", price: 65, rating: 4.6, reviewCount: 278, unit: "6 pieces" },
  { id: "15", name: "Butter", category: "dairy", image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d", price: 139, rating: 4.4, reviewCount: 145, unit: "250g" },
  
  // BEVERAGES
  { id: "16", name: "Orange Juice", category: "beverages", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba", price: 89, rating: 4.5, reviewCount: 167, unit: "1 liter" },
  { id: "17", name: "Green Tea", category: "beverages", image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9", price: 199, rating: 4.7, reviewCount: 234, unit: "100g pack", isOrganic: true },
  { id: "18", name: "Coconut Water", category: "beverages", image: "https://images.unsplash.com/photo-1585788191183-3c38c3ae6218", price: 45, rating: 4.6, reviewCount: 189, unit: "500ml" },
  { id: "19", name: "Almond Milk", category: "beverages", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150", price: 159, rating: 4.4, reviewCount: 123, unit: "1 liter" },
  { id: "20", name: "Cold Pressed Juice", category: "beverages", image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c", price: 129, originalPrice: 159, rating: 4.8, reviewCount: 198, unit: "500ml", discount: 19 }
];

// Categories
const categories = [
  { id: "fruits", title: "Fresh Fruits", description: "Farm-fresh seasonal fruits", icon: "🍎", color: "category-fruits", itemCount: 5 },
  { id: "vegetables", title: "Vegetables", description: "Organic & locally sourced", icon: "🥕", color: "category-vegetables", itemCount: 5 },
  { id: "dairy", title: "Dairy & Eggs", description: "Fresh dairy products daily", icon: "🥛", color: "category-dairy", itemCount: 5 },
  { id: "beverages", title: "Beverages", description: "Refreshing healthy drinks", icon: "🥤", color: "category-beverages", itemCount: 5 }
];

// UI Functions
function renderProducts() {
  const grid = document.getElementById('products-grid');
  const filteredProducts = selectedCategory ? products.filter(p => p.category === selectedCategory) : products;
  
  grid.innerHTML = filteredProducts.map(product => `
    <div class="product-card">
      ${product.discount ? `<div class="badge badge-discount">${product.discount}% OFF</div>` : ''}
      ${product.isOrganic ? `<div class="badge badge-organic">Organic</div>` : ''}
      ${product.badge ? `<div class="badge badge-bestseller">${product.badge}</div>` : ''}
      
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
        <button class="wishlist-heart ${wishlist.some(w => w.id === product.id) ? 'active' : ''}" onclick="toggleWishlistItem('${product.id}')">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
          <span>(${product.reviewCount})</span>
        </div>
        <p class="product-unit">${product.unit}</p>
        <div class="product-footer">
          <div class="product-price">
            <span class="price">₹${product.price}</span>
            ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
          </div>
          <button class="btn btn-add-cart" onclick="addToCart('${product.id}')">
            <i class="fas fa-shopping-cart"></i> Add
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function updateCartUI() {
  const badge = document.getElementById('cart-badge');
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  if (count > 0) {
    badge.style.display = 'flex';
    badge.textContent = count;
  } else {
    badge.style.display = 'none';
  }
  
  document.getElementById('cart-count').textContent = count;
  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById('cart-items');
  const footer = document.getElementById('cart-footer');
  
  if (cart.length === 0) {
    container.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
    footer.innerHTML = '';
    return;
  }
  
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>${item.unit}</p>
        <p class="cart-item-price">₹${item.price}</p>
      </div>
      <div class="cart-item-actions">
        <button class="qty-btn" onclick="updateQuantity('${item.id}', ${item.quantity - 1})">
          <i class="fas fa-minus"></i>
        </button>
        <span>${item.quantity}</span>
        <button class="qty-btn" onclick="updateQuantity('${item.id}', ${item.quantity + 1})">
          <i class="fas fa-plus"></i>
        </button>
        <button class="remove-btn" onclick="removeFromCart('${item.id}')">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  `).join('');
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  footer.innerHTML = `
    <div class="cart-summary">
      <div class="cart-address">
        <i class="fas fa-map-marker-alt"></i>
        <div>
          <p><strong>Delivery Address</strong></p>
          <p>New Delhi, India</p>
        </div>
      </div>
      <div class="cart-payment">
        <i class="fas fa-credit-card"></i>
        <div>
          <p><strong>Payment Method</strong></p>
          <p>Cash on Delivery</p>
        </div>
      </div>
      <div class="cart-total">
        <span>Total Amount:</span>
        <span class="total-price">₹${total.toFixed(2)}</span>
      </div>
      <button class="btn btn-primary full-width" onclick="placeOrder()">
        Place Order - ₹${total.toFixed(2)}
      </button>
    </div>
  `;
}

function renderWishlist() {
  const container = document.getElementById('wishlist-items');
  
  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-heart" style="font-size: 4rem; color: #e5e7eb;"></i>
        <p>Your wishlist is empty</p>
        <p class="empty-subtitle">Add items you love to save them for later</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = wishlist.map(item => `
    <div class="wishlist-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="wishlist-item-info">
        <h3>${item.name}</h3>
        <p>${item.unit}</p>
        <div class="wishlist-item-price">
          <span class="price">₹${item.price}</span>
          ${item.discount ? `<span class="discount-badge">${item.discount}% OFF</span>` : ''}
        </div>
      </div>
      <div class="wishlist-item-actions">
        <button class="btn btn-primary" onclick="moveToCart('${item.id}')">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
        <button class="btn btn-icon" onclick="removeFromWishlist('${item.id}')">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  `).join('');
}

function renderOrders() {
  const container = document.getElementById('orders-list');
  
  container.innerHTML = mockOrders.map(order => `
    <div class="order-card">
      <div class="order-header">
        <div><i class="fas fa-box"></i> ${order.id}</div>
        <span class="status-badge status-${order.status}">${getStatusText(order.status)}</span>
      </div>
      <div class="order-details">
        <div><span>Date:</span><span>${order.date}</span></div>
        <div><span>Items:</span><span>${order.items} items</span></div>
        <div><span>Total:</span><span>₹${order.total.toFixed(2)}</span></div>
      </div>
      ${order.status === 'in-transit' ? '<button class="btn btn-outline">Track Order</button>' : ''}
    </div>
  `).join('');
}

function getStatusText(status) {
  const statusMap = {
    'delivered': 'Delivered',
    'in-transit': 'In Transit',
    'processing': 'Processing'
  };
  return statusMap[status] || status;
}

// Cart Functions
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  updateCartUI();
  openCart();
}

function updateQuantity(productId, newQuantity) {
  if (newQuantity <= 0) {
    removeFromCart(productId);
    return;
  }
  
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = newQuantity;
    updateCartUI();
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function placeOrder() {
  if (cart.length === 0) return;
  
  currentOrderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  cart = [];
  updateCartUI();
  closeCart();
  
  document.getElementById('order-id-display').textContent = currentOrderId;
  document.getElementById('order-success-modal').classList.add('active');
}

// Wishlist Functions
function toggleWishlistItem(productId) {
  const product = products.find(p => p.id === productId);
  const index = wishlist.findIndex(w => w.id === productId);
  
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(product);
  }
  
  renderProducts();
  renderWishlist();
}

function removeFromWishlist(productId) {
  wishlist = wishlist.filter(item => item.id !== productId);
  renderWishlist();
  renderProducts();
}

function moveToCart(productId) {
  const item = wishlist.find(w => w.id === productId);
  if (item) {
    addToCart(productId);
    removeFromWishlist(productId);
  }
}

// Filter Functions
function filterByCategory(categoryId) {
  selectedCategory = categoryId;
  renderProducts();
  document.getElementById('reset-filter-btn').style.display = 'block';
  scrollToProducts();
}

function resetFilter() {
  selectedCategory = null;
  renderProducts();
  document.getElementById('reset-filter-btn').style.display = 'none';
}

// Modal Functions
function openCart() {
  document.getElementById('cart-modal').classList.add('active');
}

function closeCart() {
  document.getElementById('cart-modal').classList.remove('active');
}

function closeOrderSuccess() {
  document.getElementById('order-success-modal').classList.remove('active');
}

function openOrderTracking() {
  closeOrderSuccess();
  document.getElementById('tracking-order-id').textContent = currentOrderId;
  document.getElementById('tracking-modal').classList.add('active');
  startTracking();
}

function closeTracking() {
  document.getElementById('tracking-modal').classList.remove('active');
  if (trackingInterval) {
    clearInterval(trackingInterval);
    trackingInterval = null;
  }
  trackingProgress = 0;
}

function openProfile() {
  document.getElementById('profile-modal').classList.add('active');
  renderOrders();
}

function closeProfile() {
  document.getElementById('profile-modal').classList.remove('active');
}

function openWishlist() {
  document.getElementById('wishlist-modal').classList.add('active');
  renderWishlist();
}

function closeWishlist() {
  document.getElementById('wishlist-modal').classList.remove('active');
}

// Tab Functions
function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  
  event.target.classList.add('active');
  document.getElementById(`${tabName}-tab`).classList.add('active');
}

// Order Tracking
function startTracking() {
  trackingProgress = 0;
  let currentStep = 0;
  let estimatedTime = 25;
  
  const steps = [
    { icon: 'fa-box', title: 'Order Placed', description: 'Your order has been confirmed', time: '2:30 PM' },
    { icon: 'fa-check-circle', title: 'Preparing', description: 'Items are being packed', time: '2:35 PM' },
    { icon: 'fa-truck', title: 'Out for Delivery', description: 'Your order is on the way', time: '2:45 PM' },
    { icon: 'fa-home', title: 'Delivered', description: 'Enjoy your fresh groceries!', time: '3:00 PM' }
  ];
  
  function updateTracking() {
    trackingProgress = Math.min(trackingProgress + 25, 100);
    document.getElementById('progress-fill').style.width = trackingProgress + '%';
    document.getElementById('progress-percent').textContent = trackingProgress + '%';
    
    estimatedTime = Math.max(estimatedTime - 8, 0);
    document.getElementById('estimated-time').textContent = estimatedTime + ' mins';
    
    const timelineSteps = document.getElementById('timeline-steps');
    timelineSteps.innerHTML = steps.map((step, index) => {
      const isCompleted = index < currentStep + 1;
      const isLast = index === steps.length - 1;
      
      return `
        <div class="timeline-step ${isCompleted ? 'completed' : ''}">
          <div class="timeline-icon">
            <i class="fas ${step.icon}"></i>
          </div>
          ${!isLast ? '<div class="timeline-line"></div>' : ''}
          <div class="timeline-content">
            <div class="timeline-header">
              <p class="timeline-title">${step.title}</p>
              <p class="timeline-time">${step.time}</p>
            </div>
            <p class="timeline-description">${step.description}</p>
          </div>
        </div>
      `;
    }).join('');
    
    if (currentStep >= 2 && currentStep < 3) {
      document.getElementById('delivery-partner').style.display = 'block';
      document.getElementById('distance').textContent = estimatedTime > 10 ? '5.2 km away' : '0.8 km away';
    }
    
    if (currentStep >= 3) {
      document.getElementById('tracking-actions').style.display = 'none';
      document.getElementById('delivery-complete').style.display = 'block';
      document.getElementById('delivery-partner').style.display = 'none';
      clearInterval(trackingInterval);
    }
    
    currentStep++;
  }
  
  updateTracking();
  trackingInterval = setInterval(updateTracking, 3000);
}

// Scroll Functions
function scrollToProducts() {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function scrollToCategories() {
  document.getElementById('categories').scrollIntoView({ behavior: 'smooth' });
}

// Search Function
function handleSearch() {
  const searchTerm = document.getElementById('search-input').value.toLowerCase();
  const grid = document.getElementById('products-grid');
  
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm) || 
    p.category.toLowerCase().includes(searchTerm)
  );
  
  grid.innerHTML = filteredProducts.map(product => `
    <div class="product-card">
      ${product.discount ? `<div class="badge badge-discount">${product.discount}% OFF</div>` : ''}
      ${product.isOrganic ? `<div class="badge badge-organic">Organic</div>` : ''}
      ${product.badge ? `<div class="badge badge-bestseller">${product.badge}</div>` : ''}
      
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
        <button class="wishlist-heart ${wishlist.some(w => w.id === product.id) ? 'active' : ''}" onclick="toggleWishlistItem('${product.id}')">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
          <span>(${product.reviewCount})</span>
        </div>
        <p class="product-unit">${product.unit}</p>
        <div class="product-footer">
          <div class="product-price">
            <span class="price">₹${product.price}</span>
            ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
          </div>
          <button class="btn btn-add-cart" onclick="addToCart('${product.id}')">
            <i class="fas fa-shopping-cart"></i> Add
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  
  // Render categories
  const categoriesGrid = document.getElementById('categories-grid');
  categoriesGrid.innerHTML = categories.map(category => `
    <div class="category-card ${category.color}" onclick="filterByCategory('${category.id}')">
      <div class="category-icon">${category.icon}</div>
      <h3>${category.title}</h3>
      <p>${category.description}</p>
      <p class="category-count">${category.itemCount} items</p>
    </div>
  `).join('');
  
  // Event listeners
  document.getElementById('cart-btn').addEventListener('click', openCart);
  document.getElementById('shop-now-btn').addEventListener('click', scrollToProducts);
  document.getElementById('browse-categories-btn').addEventListener('click', scrollToCategories);
  document.getElementById('reset-filter-btn').addEventListener('click', resetFilter);
  document.getElementById('account-btn').addEventListener('click', openProfile);
  document.getElementById('wishlist-btn').addEventListener('click', openWishlist);
  document.getElementById('search-input').addEventListener('input', handleSearch);
  
  // Close modals on outside click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });
});
