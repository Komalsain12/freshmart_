// Cart and Application State
let cart = [];
let isCartOpen = false;
let selectedCategory = null;

// Products Data
const featuredProducts = [
  // FRUITS
  {
    id: "1",
    name: "Organic Bananas",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop",
    price: 89,
    originalPrice: 109,
    rating: 4.5,
    reviewCount: 127,
    unit: "1 bunch (6-8 pieces)",
    discount: 18,
    isOrganic: true
  },
  {
    id: "2",
    name: "Fresh Apples",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop",
    price: 149,
    rating: 4.8,
    reviewCount: 89,
    unit: "1 kg",
    badge: "Best Seller"
  },
  {
    id: "3",
    name: "Sweet Mangoes",
    image: "https://images.unsplash.com/photo-1605027990121-cbae9ea5b4c8?w=400&h=400&fit=crop",
    price: 199,
    originalPrice: 249,
    rating: 4.6,
    reviewCount: 156,
    unit: "Per dozen",
    discount: 20
  },
  {
    id: "4",
    name: "Fresh Oranges",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=400&fit=crop",
    price: 129,
    rating: 4.4,
    reviewCount: 203,
    unit: "1 kg",
    isOrganic: true
  },
  {
    id: "5",
    name: "Ripe Avocados",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop",
    price: 59,
    originalPrice: 79,
    rating: 4.6,
    reviewCount: 156,
    unit: "Each",
    discount: 25
  },

  // VEGETABLES
  {
    id: "6",
    name: "Fresh Carrots",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400&h=400&fit=crop",
    price: 79,
    rating: 4.7,
    reviewCount: 78,
    unit: "Per 500g",
    badge: "Farm Fresh"
  },
  {
    id: "7",
    name: "Organic Baby Spinach",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop",
    price: 99,
    rating: 4.4,
    reviewCount: 203,
    unit: "250g bag",
    isOrganic: true
  },
  {
    id: "8",
    name: "Fresh Tomatoes",
    image: "https://images.unsplash.com/photo-1546470427-e4945e6f2ba6?w=400&h=400&fit=crop",
    price: 69,
    rating: 4.5,
    reviewCount: 167,
    unit: "Per 500g"
  },
  {
    id: "9",
    name: "Red Onions",
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400&h=400&fit=crop",
    price: 49,
    rating: 4.3,
    reviewCount: 142,
    unit: "Per kg"
  },
  {
    id: "10",
    name: "Fresh Potatoes",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop",
    price: 39,
    rating: 4.2,
    reviewCount: 198,
    unit: "Per kg"
  },

  // DAIRY & EGGS
  {
    id: "11",
    name: "Organic Whole Milk",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop",
    price: 119,
    originalPrice: 139,
    rating: 4.5,
    reviewCount: 234,
    unit: "1 litre",
    discount: 14,
    isOrganic: true
  },
  {
    id: "12",
    name: "Fresh Farm Eggs",
    image: "https://images.unsplash.com/photo-1569288052389-dac9b01ac398?w=400&h=400&fit=crop",
    price: 159,
    rating: 4.8,
    reviewCount: 189,
    unit: "12 pieces",
    badge: "Farm Fresh"
  },
  {
    id: "13",
    name: "Greek Yogurt",
    image: "https://images.unsplash.com/photo-1571212515416-ffcc84b5b316?w=400&h=400&fit=crop",
    price: 179,
    rating: 4.7,
    reviewCount: 156,
    unit: "500g cup"
  },
  {
    id: "14",
    name: "Cheddar Cheese",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=400&fit=crop",
    price: 299,
    rating: 4.6,
    reviewCount: 134,
    unit: "200g block"
  },
  {
    id: "15",
    name: "Fresh Butter",
    image: "https://images.unsplash.com/photo-1589881133595-d2ef8a5b2c2b?w=400&h=400&fit=crop",
    price: 189,
    rating: 4.4,
    reviewCount: 98,
    unit: "200g pack"
  },

  // BEVERAGES
  {
    id: "16",
    name: "Fresh Orange Juice",
    image: "https://images.unsplash.com/photo-1534353341328-fcdce19e6949?w=400&h=400&fit=crop",
    price: 149,
    rating: 4.9,
    reviewCount: 245,
    unit: "1 litre",
    badge: "Fresh Squeezed"
  },
  {
    id: "17",
    name: "Green Tea",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop",
    price: 299,
    rating: 4.7,
    reviewCount: 167,
    unit: "100 tea bags"
  },
  {
    id: "18",
    name: "Premium Coffee Beans",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
    price: 599,
    rating: 4.8,
    reviewCount: 189,
    unit: "500g pack"
  },
  {
    id: "19",
    name: "Natural Spring Water",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop",
    price: 89,
    rating: 4.5,
    reviewCount: 134,
    unit: "1 litre bottle"
  },
  {
    id: "20",
    name: "Coconut Water",
    image: "https://images.unsplash.com/photo-1504392022767-084ad8ee196c?w=400&h=400&fit=crop",
    price: 129,
    rating: 4.6,
    reviewCount: 176,
    unit: "500ml bottle",
    badge: "Natural"
  }
];

// Categories Data
const categories = [
  {
    id: "fruits",
    title: "Fresh Fruits",
    description: "Farm fresh seasonal fruits",
    itemCount: 156,
    color: "bg-gradient-to-br from-orange-400 to-red-500"
  },
  {
    id: "vegetables",
    title: "Vegetables",
    description: "Organic & locally sourced",
    itemCount: 203,
    color: "bg-gradient-to-br from-green-400 to-emerald-600"
  },
  {
    id: "dairy",
    title: "Dairy & Eggs",
    description: "Fresh from local farms",
    itemCount: 89,
    color: "bg-gradient-to-br from-blue-400 to-indigo-600"
  },
  {
    id: "beverages",
    title: "Beverages",
    description: "Drinks for every taste",
    itemCount: 124,
    color: "bg-gradient-to-br from-purple-400 to-pink-600"
  }
];

// Utility Functions
function showNotification(title, message) {
  // Simple notification system
  const notification = document.createElement('div');
  notification.className = 'fixed top-4 right-4 bg-green-600 text-white p-4 rounded-lg shadow-lg z-50';
  notification.innerHTML = `<strong>${title}</strong><br>${message}`;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    document.body.removeChild(notification);
  }, 3000);
}

function updateCartUI() {
  const cartCount = document.getElementById('cart-badge');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  if (cartCount) {
    cartCount.textContent = totalItems;
    if (totalItems > 0) {
      cartCount.style.display = 'flex';
    } else {
      cartCount.style.display = 'none';
    }
  }
}

function addToCart(productId) {
  const product = featuredProducts.find(p => p.id === productId);
  if (!product) return;
  
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      unit: product.unit,
      quantity: 1
    });
  }
  
  updateCartUI();
  showNotification('Added to cart', `${product.name} has been added to your cart.`);
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
  renderCartItems();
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
    renderCartItems();
  }
}

function getTotalPrice() {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function openCart() {
  isCartOpen = true;
  const cartModal = document.getElementById('cart-modal');
  if (cartModal) {
    cartModal.style.display = 'flex';
    renderCartItems();
  }
}

function closeCart() {
  isCartOpen = false;
  const cartModal = document.getElementById('cart-modal');
  if (cartModal) {
    cartModal.style.display = 'none';
  }
}

function renderCartItems() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  const orderTotal = document.getElementById('order-total');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const cartTitle = document.getElementById('cart-title');
  if (cartTitle) {
    cartTitle.textContent = `Your Cart (${totalItems} items)`;
  }
  
  if (!cartItems) return;
  
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="text-center py-8">
        <p class="text-gray-600">Your cart is empty</p>
      </div>
    `;
    const checkoutSection = document.getElementById('checkout-section');
    if (checkoutSection) checkoutSection.style.display = 'none';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="flex items-center space-x-4 p-4 border rounded-lg mb-4">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-md">
        <div class="flex-1 space-y-1">
          <h3 class="font-medium text-sm">${item.name}</h3>
          <p class="text-xs text-gray-600">${item.unit}</p>
          <p class="font-semibold">₹${item.price}</p>
        </div>
        <div class="flex items-center space-x-2">
          <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})" 
                  class="w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-100">
            -
          </button>
          <span class="w-8 text-center text-sm">${item.quantity}</span>
          <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})" 
                  class="w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-100">
            +
          </button>
          <button onclick="removeFromCart('${item.id}')" 
                  class="w-8 h-8 border rounded flex items-center justify-center hover:bg-red-100 text-red-600">
            🗑
          </button>
        </div>
      </div>
    `).join('');
    
    const total = getTotalPrice();
    if (cartTotal) cartTotal.textContent = `₹${total}`;
    if (orderTotal) orderTotal.textContent = `₹${total}`;
    
    const checkoutSection = document.getElementById('checkout-section');
    if (checkoutSection) checkoutSection.style.display = 'block';
  }
}

function placeOrder() {
  if (cart.length === 0) {
    showNotification('Cart is empty', 'Please add items to your cart before placing an order.');
    return;
  }
  
  cart = [];
  updateCartUI();
  closeCart();
  
  showNotification('Order placed successfully! 🎉', 'Thank you for your purchase. Your order will be delivered in New Delhi within 30 minutes.');
  
  // Show order confirmation modal
  showOrderConfirmation();
}

function showOrderConfirmation() {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
  modal.innerHTML = `
    <div class="bg-white p-8 rounded-lg max-w-md w-full mx-4 text-center">
      <div class="text-6xl mb-4">🎉</div>
      <h2 class="text-2xl font-bold mb-4">Order Placed!</h2>
      <p class="text-gray-600 mb-6">
        Thank you for your purchase. Your order will be delivered in New Delhi within 30 minutes.
      </p>
      <div class="text-4xl mb-6">🚚</div>
      <button onclick="closeOrderConfirmation(); showOrderTracking();" 
              class="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 mr-2">
        Track Order
      </button>
      <button onclick="closeOrderConfirmation()" 
              class="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700">
        Close
      </button>
    </div>
  `;
  document.body.appendChild(modal);
  modal.setAttribute('id', 'order-confirmation-modal');
}

function closeOrderConfirmation() {
  const modal = document.getElementById('order-confirmation-modal');
  if (modal) {
    document.body.removeChild(modal);
  }
}

function showOrderTracking() {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
  modal.innerHTML = `
    <div class="bg-white p-8 rounded-lg max-w-md w-full mx-4">
      <h2 class="text-2xl font-bold mb-6 text-center">Track Your Order</h2>
      
      <div class="space-y-4 mb-6">
        <div class="flex items-center space-x-3 p-3 bg-green-100 rounded-lg">
          <div class="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white">✓</div>
          <div>
            <p class="font-medium">Order Confirmed</p>
            <p class="text-sm text-gray-600">Your order has been received</p>
          </div>
        </div>
        
        <div class="flex items-center space-x-3 p-3 bg-blue-100 rounded-lg">
          <div class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white">📦</div>
          <div>
            <p class="font-medium">Preparing Order</p>
            <p class="text-sm text-gray-600">Your items are being packed</p>
          </div>
        </div>
        
        <div class="flex items-center space-x-3 p-3 bg-gray-100 rounded-lg">
          <div class="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white">🚚</div>
          <div>
            <p class="font-medium text-gray-600">Out for Delivery</p>
            <p class="text-sm text-gray-500">Estimated in 25 minutes</p>
          </div>
        </div>
      </div>
      
      <div class="bg-yellow-50 p-4 rounded-lg mb-4">
        <p class="font-medium">🚴‍♂️ Delivery Partner: Raj Kumar</p>
        <p class="text-sm text-gray-600">📱 Contact: +91-98765-43210</p>
        <p class="text-sm text-gray-600">📍 Currently: 2.3 km away from your location</p>
      </div>
      
      <button onclick="closeOrderTracking()" 
              class="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
        Close
      </button>
    </div>
  `;
  document.body.appendChild(modal);
  modal.setAttribute('id', 'order-tracking-modal');
}

function closeOrderTracking() {
  const modal = document.getElementById('order-tracking-modal');
  if (modal) {
    document.body.removeChild(modal);
  }
}

function scrollToProducts() {
  document.getElementById('featured-products').scrollIntoView({ behavior: 'smooth' });
}

function scrollToCategories() {
  document.getElementById('categories').scrollIntoView({ behavior: 'smooth' });
}

function filterByCategory(categoryId) {
  selectedCategory = categoryId;
  scrollToProducts();
  renderProducts();
}

function showAllProducts() {
  selectedCategory = null;
  renderProducts();
}

function getFilteredProducts() {
  if (!selectedCategory) return featuredProducts;
  
  const categoryMap = {
    'fruits': ['banana', 'apple', 'mango', 'orange', 'avocado'],
    'vegetables': ['carrot', 'spinach', 'tomato', 'onion', 'potato'],
    'dairy': ['milk', 'egg', 'yogurt', 'cheese', 'butter'],
    'beverages': ['juice', 'tea', 'coffee', 'water', 'coconut']
  };
  
  const categoryKeywords = categoryMap[selectedCategory] || [];
  return featuredProducts.filter(product => 
    categoryKeywords.some(keyword => 
      product.name.toLowerCase().includes(keyword)
    )
  );
}

function renderProducts() {
  const productsContainer = document.getElementById('products-grid');
  const productsTitle = document.getElementById('products-title');
  const productsDescription = document.getElementById('products-description');
  const showAllButton = document.getElementById('show-all-btn');
  
  if (!productsContainer) return;
  
  const filteredProducts = getFilteredProducts();
  
  if (selectedCategory) {
    const category = categories.find(c => c.id === selectedCategory);
    if (productsTitle) productsTitle.textContent = category ? category.title : 'Products';
    if (productsDescription) productsDescription.textContent = category ? `Browse our ${category.title.toLowerCase()} selection` : '';
    if (showAllButton) showAllButton.style.display = 'inline-flex';
  } else {
    if (productsTitle) productsTitle.textContent = 'Featured Products';
    if (productsDescription) productsDescription.textContent = 'Hand-picked favorites and best-selling items';
    if (showAllButton) showAllButton.style.display = 'none';
  }
  
  productsContainer.innerHTML = filteredProducts.map(product => `
    <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      ${product.badge ? `<div class="bg-green-600 text-white text-xs px-2 py-1 absolute z-10 m-2 rounded">${product.badge}</div>` : ''}
      ${product.discount ? `<div class="bg-red-600 text-white text-xs px-2 py-1 absolute z-10 m-2 rounded">${product.discount}% OFF</div>` : ''}
      
      <div class="relative">
        <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
      </div>
      
      <div class="p-4">
        <h3 class="font-semibold text-gray-900 mb-2">${product.name}</h3>
        <p class="text-sm text-gray-600 mb-3">${product.unit}</p>
        
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center space-x-2">
            <span class="font-bold text-lg text-gray-900">₹${product.price}</span>
            ${product.originalPrice ? `<span class="text-sm text-gray-500 line-through">₹${product.originalPrice}</span>` : ''}
          </div>
          <div class="flex items-center text-sm text-gray-600">
            <span class="text-yellow-400">⭐</span>
            <span class="ml-1">${product.rating} (${product.reviewCount})</span>
          </div>
        </div>
        
        <button onclick="addToCart('${product.id}')" 
                class="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

function toggleCart() {
  if (isCartOpen) {
    closeCart();
  } else {
    openCart();
  }
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
  updateCartUI();
  renderProducts();
  
  // Render categories with click handlers
  const categoriesContainer = document.getElementById('categories-grid');
  if (categoriesContainer) {
    categoriesContainer.innerHTML = categories.map(category => `
      <div onclick="filterByCategory('${category.id}')" 
           class="group cursor-pointer">
        <div class="relative overflow-hidden rounded-xl p-6 ${category.color} transition-all duration-300 hover:scale-105 hover:shadow-lg">
          <div class="flex items-center justify-between">
            <div class="space-y-2 text-white">
              <h3 class="font-semibold text-lg">${category.title}</h3>
              <p class="text-white/90 text-sm">${category.description}</p>
              <p class="text-white/80 text-xs">${category.itemCount} items</p>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }
  
  // Add click handlers for hero buttons
  const shopNowBtn = document.getElementById('shop-now-btn');
  const browseCategoriesBtn = document.getElementById('browse-categories-btn');
  const cartBtn = document.getElementById('cart-btn');
  
  if (shopNowBtn) shopNowBtn.addEventListener('click', scrollToProducts);
  if (browseCategoriesBtn) browseCategoriesBtn.addEventListener('click', scrollToCategories);
  if (cartBtn) cartBtn.addEventListener('click', toggleCart);
});