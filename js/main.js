// ===== Lizelle - Main JavaScript =====

// Product Data with demo images from picsum.photos (jewelry-themed seeds)
const products = [
  // Necklaces
  { id: 1, name: "Golden Serpent Chain", category: "necklaces", price: 89.99, badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop" },
  { id: 2, name: "Pearl Drop Pendant", category: "necklaces", price: 65.00, badge: "",
    img: "https://images.unsplash.com/photo-1515562141589-67f0d569b6fc?w=400&h=500&fit=crop" },
  { id: 3, name: "Layered Bar Necklace", category: "necklaces", price: 49.99, badge: "New",
    img: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&h=500&fit=crop" },
  { id: 4, name: "Onyx Statement Collar", category: "necklaces", price: 120.00, badge: "",
    img: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=400&h=500&fit=crop" },

  // Earrings
  { id: 5, name: "Crystal Hoop Earrings", category: "earrings", price: 42.00, badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop" },
  { id: 6, name: "Gold Stud Set", category: "earrings", price: 35.00, badge: "",
    img: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=400&h=500&fit=crop" },
  { id: 7, name: "Dangle Pearl Drops", category: "earrings", price: 55.00, badge: "New",
    img: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=400&h=500&fit=crop" },
  { id: 8, name: "Minimalist Cuff Earrings", category: "earrings", price: 28.00, badge: "",
    img: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400&h=500&fit=crop" },

  // Bracelets
  { id: 9, name: "Gold Chain Bracelet", category: "bracelets", price: 58.00, badge: "",
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=500&fit=crop" },
  { id: 10, name: "Bangle Stack Set", category: "bracelets", price: 75.00, badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=500&fit=crop" },
  { id: 11, name: "Charm Link Bracelet", category: "bracelets", price: 45.00, badge: "",
    img: "https://images.unsplash.com/photo-1602752250015-52934bc45613?w=400&h=500&fit=crop" },
  { id: 12, name: "Tennis Bracelet", category: "bracelets", price: 95.00, badge: "New",
    img: "https://images.unsplash.com/photo-1600721391776-b5cd0e0048f9?w=400&h=500&fit=crop" },

  // Rings
  { id: 13, name: "Signet Ring", category: "rings", price: 52.00, badge: "",
    img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=500&fit=crop" },
  { id: 14, name: "Stacking Ring Set", category: "rings", price: 39.99, badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&h=500&fit=crop" },
  { id: 15, name: "Bold Dome Ring", category: "rings", price: 48.00, badge: "",
    img: "https://images.unsplash.com/photo-1589674781759-c21c37956a44?w=400&h=500&fit=crop" },
  { id: 16, name: "Twisted Band Ring", category: "rings", price: 32.00, badge: "New",
    img: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=400&h=500&fit=crop" },

  // Kids
  { id: 17, name: "Rainbow Charm Bracelet", category: "kids", price: 18.99, badge: "Kids",
    img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=400&h=500&fit=crop" },
  { id: 18, name: "Butterfly Stud Earrings", category: "kids", price: 15.00, badge: "Kids",
    img: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=400&h=500&fit=crop" },
  { id: 19, name: "Star Pendant Necklace", category: "kids", price: 22.00, badge: "Kids",
    img: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=500&fit=crop" },
  { id: 20, name: "Heart Locket", category: "kids", price: 25.00, badge: "Kids",
    img: "https://images.unsplash.com/photo-1576022162028-1f4f3b9e47c1?w=400&h=500&fit=crop" },
  { id: 21, name: "Daisy Chain Anklet", category: "kids", price: 14.99, badge: "Kids",
    img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=400&h=500&fit=crop" },
  { id: 22, name: "Unicorn Ring", category: "kids", price: 12.00, badge: "Kids",
    img: "https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=400&h=500&fit=crop" },
  { id: 23, name: "Beaded Friendship Set", category: "kids", price: 19.99, badge: "Kids",
    img: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&h=500&fit=crop&q=80" },
  { id: 24, name: "Mini Crown Tiara", category: "kids", price: 28.00, badge: "Kids",
    img: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&h=500&fit=crop" },
];

// Category background images
const categoryImages = {
  necklaces: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=400&fit=crop",
  earrings: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=400&fit=crop",
  bracelets: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=400&fit=crop",
  rings: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=400&fit=crop",
};

// Cart State
let cart = JSON.parse(localStorage.getItem('lizelle_cart')) || [];

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initMobileMenu();
  initSparkles();

  // Page-specific init
  const page = document.body.dataset.page;
  if (page === 'home') {
    renderFeaturedProducts();
    initCategoryImages();
  }
  if (page === 'shop') renderShopProducts();
  if (page === 'kids') renderKidsProducts();
  if (page === 'cart') renderCart();
});

// ===== Mobile Menu =====
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  }
}

// ===== Sparkle Particle System =====
function initSparkles() {
  const canvas = document.getElementById('sparkle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const parent = canvas.parentElement;

  function resize() {
    canvas.width = parent.offsetWidth;
    canvas.height = parent.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const maxParticles = 50;

  class Sparkle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedY = -Math.random() * 0.5 - 0.1;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.opacity = 0;
      this.maxOpacity = Math.random() * 0.8 + 0.2;
      this.fadeIn = true;
      this.life = Math.random() * 200 + 100;
      this.age = 0;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.05;
      // Gold color variations
      const colors = [
        [201, 168, 76],
        [245, 230, 163],
        [232, 212, 139],
        [255, 255, 255],
        [168, 136, 46],
      ];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotSpeed;
      this.age++;

      if (this.fadeIn && this.opacity < this.maxOpacity) {
        this.opacity += 0.02;
      }
      if (this.age > this.life * 0.7) {
        this.opacity -= 0.015;
        this.fadeIn = false;
      }
      if (this.opacity <= 0 || this.age > this.life) {
        this.reset();
      }
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = Math.max(0, this.opacity);

      // Draw 4-point star
      const s = this.size;
      ctx.beginPath();
      ctx.moveTo(0, -s * 2);
      ctx.lineTo(s * 0.4, -s * 0.4);
      ctx.lineTo(s * 2, 0);
      ctx.lineTo(s * 0.4, s * 0.4);
      ctx.lineTo(0, s * 2);
      ctx.lineTo(-s * 0.4, s * 0.4);
      ctx.lineTo(-s * 2, 0);
      ctx.lineTo(-s * 0.4, -s * 0.4);
      ctx.closePath();

      const [r, g, b] = this.color;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.shadowBlur = s * 4;
      ctx.shadowColor = `rgba(${r},${g},${b},0.8)`;
      ctx.fill();

      ctx.restore();
    }
  }

  for (let i = 0; i < maxParticles; i++) {
    const p = new Sparkle();
    p.age = Math.random() * 100;
    particles.push(p);
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// ===== Category Images =====
function initCategoryImages() {
  document.querySelectorAll('.category-card').forEach(card => {
    const cat = card.dataset.category;
    if (cat && categoryImages[cat]) {
      const bg = card.querySelector('.cat-bg');
      if (bg) bg.style.backgroundImage = `url('${categoryImages[cat]}')`;
    }
  });
}

// ===== Cart Functions =====
function saveCart() {
  localStorage.setItem('lizelle_cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const counts = document.querySelectorAll('.cart-count');
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  counts.forEach(el => el.textContent = total);
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1, img: product.img });
  }
  saveCart();
  showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  renderCart();
}

// ===== Toast =====
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== Render Product Card =====
function createProductCard(product) {
  return `
    <div class="product-card" data-category="${product.category}">
      <div class="product-img">
        <img src="${product.img}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <p class="category">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="price">$${product.price.toFixed(2)}</p>
        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `;
}

// ===== Home Page - Featured =====
function renderFeaturedProducts() {
  const grid = document.getElementById('featured-products');
  if (!grid) return;
  const featured = products.filter(p => p.badge === 'Bestseller' || p.badge === 'New').slice(0, 8);
  grid.innerHTML = featured.map(createProductCard).join('');
}

// ===== Shop Page =====
function renderShopProducts(filter = 'all') {
  const grid = document.getElementById('shop-products');
  if (!grid) return;
  const filtered = filter === 'all' ? products.filter(p => p.category !== 'kids') : products.filter(p => p.category === filter);
  grid.innerHTML = filtered.map(createProductCard).join('');

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

// ===== Kids Page =====
function renderKidsProducts() {
  const grid = document.getElementById('kids-products');
  if (!grid) return;
  const kidsItems = products.filter(p => p.category === 'kids');
  grid.innerHTML = kidsItems.map(createProductCard).join('');
}

// ===== Cart Page =====
function renderCart() {
  const cartContent = document.getElementById('cart-content');
  if (!cartContent) return;

  if (cart.length === 0) {
    cartContent.innerHTML = `
      <div class="empty-cart">
        <p>Your cart is empty</p>
        <a href="shop.html" class="btn btn-gold">Continue Shopping</a>
      </div>
    `;
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 75 ? 0 : 5.99;
  const total = subtotal + shipping;

  cartContent.innerHTML = `
    <table class="cart-table">
      <thead>
        <tr>
          <th>Product</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Total</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${cart.map(item => `
          <tr>
            <td>
              <div class="cart-item-info">
                <div class="cart-item-thumb">
                  <img src="${item.img}" alt="${item.name}">
                </div>
                <span>${item.name}</span>
              </div>
            </td>
            <td>$${item.price.toFixed(2)}</td>
            <td>
              <div class="qty-control">
                <button onclick="updateQty(${item.id}, -1)">&minus;</button>
                <span>${item.qty}</span>
                <button onclick="updateQty(${item.id}, 1)">+</button>
              </div>
            </td>
            <td>$${(item.price * item.qty).toFixed(2)}</td>
            <td><button class="remove-btn" onclick="removeFromCart(${item.id})">&times;</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span></div>
      <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
      <button class="btn btn-gold" style="width:100%;margin-top:20px;" onclick="openCheckout()">Proceed to Checkout</button>
      <a href="shop.html" style="display:block;text-align:center;margin-top:15px;color:#888;font-size:0.85rem;">Continue Shopping</a>
    </div>
  `;
}

// ===== Checkout =====
function openCheckout() {
  if (cart.length === 0) return;
  const overlay = document.getElementById('checkout-modal');
  if (overlay) overlay.classList.add('show');
}

function closeCheckout() {
  const overlay = document.getElementById('checkout-modal');
  if (overlay) overlay.classList.remove('show');
}

function placeOrder(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('#checkout-name').value;
  const email = form.querySelector('#checkout-email').value;

  if (!name || !email) {
    showToast('Please fill in all required fields');
    return;
  }

  cart = [];
  saveCart();

  const modal = document.querySelector('.modal');
  modal.innerHTML = `
    <div class="order-success">
      <h2>Order Placed!</h2>
      <p>Thank you, ${name}! Your order has been placed successfully.</p>
      <p>A confirmation email will be sent to ${email}.</p>
      <a href="index.html" class="btn btn-gold">Back to Home</a>
    </div>
  `;
}

// ===== Contact Form =====
function handleContactForm(e) {
  e.preventDefault();
  showToast('Thank you! Your message has been sent.');
  e.target.reset();
}

// ===== Newsletter =====
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  if (input.value) {
    showToast('Welcome to the Lizelle family!');
    input.value = '';
  }
}
