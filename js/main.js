// ===== Lizelle - Main JavaScript =====

// Product data loaded from API
let products = [];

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
document.addEventListener('DOMContentLoaded', async () => {
  updateCartCount();
  initMobileMenu();
  initSparkles();

  // Load products from API
  try {
    const res = await fetch('/api/products.php');
    products = await res.json();
  } catch (e) {
    console.error('Failed to load products from API:', e);
  }

  // Page-specific init
  const page = document.body.dataset.page;
  if (page === 'home') {
    renderFeaturedProducts();
    initCategoryImages();
  }
  if (page === 'shop') {
    await loadShopCategories();
    renderShopProducts();
  }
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
      // Emerald & Gold color variations
      const colors = [
        [212, 175, 55],
        [226, 204, 110],
        [11, 91, 59],
        [255, 255, 255],
        [195, 191, 42],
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

// ===== HTML Escape Helper =====
function esc(str) {
  const div = document.createElement('div');
  div.textContent = String(str);
  return div.innerHTML;
}

// ===== Render Product Card =====
function createProductCard(product) {
  return `
    <div class="product-card" data-category="${esc(product.category)}">
      <div class="product-img">
        <img src="${esc(product.img)}" alt="${esc(product.name)}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${esc(product.badge)}</span>` : ''}
      </div>
      <div class="product-info">
        <p class="category">${esc(product.category)}</p>
        <h3>${esc(product.name)}</h3>
        <p class="price">PKR ${product.price.toFixed(0)}</p>
        <button class="add-to-cart" data-product-id="${product.id}">Add to Cart</button>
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

// ===== Load Shop Categories =====
async function loadShopCategories() {
  try {
    const res = await fetch('/api/categories.php');
    const cats = await res.json();
    const filterBar = document.getElementById('shopFilterBar');
    if (filterBar && cats.length) {
      const buttons = cats
        .filter(c => c.slug !== 'kids')
        .map(c => `<button class="filter-btn" data-filter="${esc(c.slug)}">${esc(c.name)}</button>`)
        .join('');
      filterBar.innerHTML = '<button class="filter-btn active" data-filter="all">All</button>' + buttons;
    }
  } catch (e) {
    console.error('Failed to load categories:', e);
  }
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
  const shipping = subtotal > 5000 ? 0 : 250;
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
                  <img src="${esc(item.img)}" alt="${esc(item.name)}">
                </div>
                <span>${esc(item.name)}</span>
              </div>
            </td>
            <td>PKR ${item.price.toFixed(0)}</td>
            <td>
              <div class="qty-control">
                <button data-qty-id="${item.id}" data-qty-delta="-1">&minus;</button>
                <span>${item.qty}</span>
                <button data-qty-id="${item.id}" data-qty-delta="1">+</button>
              </div>
            </td>
            <td>PKR ${(item.price * item.qty).toFixed(0)}</td>
            <td><button class="remove-btn" data-remove-id="${item.id}">&times;</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>PKR ${subtotal.toFixed(0)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : 'PKR ' + shipping.toFixed(0)}</span></div>
      <div class="summary-row total"><span>Total</span><span>PKR ${total.toFixed(0)}</span></div>
      <button class="btn btn-gold" style="width:100%;margin-top:20px;" id="proceedCheckoutBtn">Proceed to Checkout</button>
      <a href="shop.html" style="display:block;text-align:center;margin-top:15px;color:#888;font-size:0.85rem;">Continue Shopping</a>
    </div>
  `;
}

// ===== Pakistan Cities =====
const pakistanCities = [
  'Abbottabad','Ahmadpur East','Arifwala','Attock','Bahawalnagar','Bahawalpur','Bannu',
  'Batagram','Bhakkar','Bhalwal','Bhimber','Burewala','Chakwal','Chaman','Charsadda',
  'Chiniot','Chishtian','Dadu','Dera Ghazi Khan','Dera Ismail Khan','Dina','Dinga',
  'Faisalabad','Fateh Jang','Ghotki','Gilgit','Gojra','Gujranwala','Gujrat',
  'Hafizabad','Haripur','Haroonabad','Hasilpur','Hyderabad','Islamabad','Jacobabad',
  'Jalalpur Jattan','Jampur','Jatoi','Jauharabad','Jhang','Jhelum','Kamalia','Kamoke',
  'Kandhkot','Karachi','Kasur','Khairpur','Khanewal','Khanpur','Kharian','Khushab',
  'Kohat','Kot Addu','Kotli','Kotri','Lahore','Lala Musa','Larkana','Layyah','Liaqatpur',
  'Lodhran','Malakand','Mandi Bahauddin','Mansehra','Mardan','Mian Channu','Mianwali',
  'Mingora','Mirpur','Mirpur Khas','Multan','Muridke','Murree','Muzaffarabad',
  'Muzaffargarh','Nawabshah','Nowshera','Okara','Pakpattan','Pano Aqil','Pasrur',
  'Peshawar','Quetta','Rahim Yar Khan','Rajanpur','Rawalpindi','Renala Khurd',
  'Sadiqabad','Sahiwal','Samundri','Sargodha','Shahdadkot','Shahdadpur','Shahkot',
  'Shangla','Sheikhupura','Shikarpur','Sialkot','Sibi','Skardu','Sukkur','Swabi',
  'Swat','Tando Adam','Tando Allahyar','Tando Muhammad Khan','Tank','Taxila',
  'Toba Tek Singh','Turbat','Vehari','Wah Cantt','Wazirabad','Zhob','Ziarat'
];

// ===== Checkout =====
function openCheckout() {
  if (cart.length === 0) return;
  const overlay = document.getElementById('checkout-modal');
  if (overlay) overlay.classList.add('show');
  initCityDropdown();
  renderCheckoutSummary();
}

function closeCheckout() {
  const overlay = document.getElementById('checkout-modal');
  if (overlay) overlay.classList.remove('show');
}

function initCityDropdown() {
  const searchInput = document.getElementById('checkout-city-search');
  const dropdown = document.getElementById('city-dropdown');
  if (!searchInput || !dropdown) return;

  function showCities(filter = '') {
    const filtered = filter
      ? pakistanCities.filter(c => c.toLowerCase().includes(filter.toLowerCase()))
      : pakistanCities;
    if (filtered.length === 0) {
      dropdown.innerHTML = '<div style="padding:10px;color:#888;font-size:0.85rem;">No cities found</div>';
    } else {
      dropdown.innerHTML = filtered.map(c =>
        `<div class="city-option" style="padding:10px 14px;cursor:pointer;font-size:0.9rem;border-bottom:1px solid #f0f0f0;" data-city="${c}">${c}</div>`
      ).join('');
    }
    dropdown.style.display = 'block';
  }

  searchInput.addEventListener('focus', () => showCities(searchInput.value));
  searchInput.addEventListener('input', () => showCities(searchInput.value));

  dropdown.addEventListener('click', (e) => {
    const option = e.target.closest('[data-city]');
    if (option) {
      searchInput.value = option.dataset.city;
      dropdown.style.display = 'none';
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#checkout-city-search') && !e.target.closest('#city-dropdown')) {
      dropdown.style.display = 'none';
    }
  });

  // Hover effect
  dropdown.addEventListener('mouseover', (e) => {
    const option = e.target.closest('.city-option');
    if (option) option.style.background = '#f5f5f5';
  });
  dropdown.addEventListener('mouseout', (e) => {
    const option = e.target.closest('.city-option');
    if (option) option.style.background = '';
  });
}

function renderCheckoutSummary() {
  const el = document.getElementById('checkout-order-summary');
  if (!el) return;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 5000 ? 0 : 250;
  const total = subtotal + shipping;
  el.innerHTML = `
    <p style="font-size:0.85rem;margin:0 0 8px;"><strong>Order Summary</strong></p>
    ${cart.map(item => `<p style="font-size:0.8rem;margin:2px 0;color:#555;">${esc(item.name)} x${item.qty} — PKR ${(item.price * item.qty).toLocaleString()}</p>`).join('')}
    <hr style="margin:8px 0;border:none;border-top:1px solid #ddd;">
    <p style="font-size:0.8rem;margin:2px 0;">Subtotal: PKR ${subtotal.toLocaleString()}</p>
    <p style="font-size:0.8rem;margin:2px 0;">Shipping: ${shipping === 0 ? 'FREE' : 'PKR ' + shipping.toLocaleString()}</p>
    <p style="font-size:0.9rem;margin:6px 0 0;"><strong>Total: PKR ${total.toLocaleString()}</strong></p>
  `;
}

async function placeOrder(e) {
  e.preventDefault();

  const name = document.getElementById('checkout-name').value.trim();
  const phone = document.getElementById('checkout-phone').value.trim();
  const email = document.getElementById('checkout-email').value.trim();
  const address = document.getElementById('checkout-address').value.trim();
  const city = document.getElementById('checkout-city-search').value.trim();

  if (!name || !phone || !address || !city) {
    showToast('Please fill in all required fields');
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 5000 ? 0 : 250;
  const total = subtotal + shipping;

  const orderData = {
    customer_name: name,
    customer_phone: phone,
    customer_email: email,
    address: address,
    city: city,
    items: cart,
    subtotal: subtotal,
    shipping: shipping,
    total: total,
  };

  try {
    const res = await fetch('/api/orders.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    const data = await res.json();

    if (data.success) {
      cart = [];
      saveCart();

      const modal = document.querySelector('#checkout-modal .modal');
      modal.innerHTML = `
        <div class="order-success" style="text-align:center;padding:40px 20px;">
          <h2 style="color:var(--gold);margin-bottom:12px;">Order Placed!</h2>
          <p style="font-size:1.1rem;">Thank you, ${esc(name)}!</p>
          <p style="margin:10px 0;font-size:0.95rem;">Your order number is <strong>${esc(data.order_number)}</strong></p>
          <p style="color:#666;font-size:0.85rem;">Payment: Cash on Delivery</p>
          <p style="color:#666;font-size:0.85rem;">We will contact you at ${esc(phone)} to confirm.</p>
          <a href="index.html" class="btn btn-gold" style="margin-top:20px;">Back to Home</a>
        </div>
      `;
    } else {
      showToast(data.error || 'Failed to place order');
    }
  } catch (err) {
    showToast('Connection error. Please try again.');
  }
}

// Init checkout form listener and event delegation
document.addEventListener('DOMContentLoaded', () => {
  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', placeOrder);
  }
  const closeBtn = document.getElementById('closeCheckoutBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeCheckout);
  }

  // Event delegation for dynamic buttons
  document.addEventListener('click', (e) => {
    // Add to cart buttons
    const addBtn = e.target.closest('[data-product-id]');
    if (addBtn) {
      addToCart(parseInt(addBtn.dataset.productId));
      return;
    }
    // Qty buttons
    const qtyBtn = e.target.closest('[data-qty-id]');
    if (qtyBtn) {
      updateQty(parseInt(qtyBtn.dataset.qtyId), parseInt(qtyBtn.dataset.qtyDelta));
      return;
    }
    // Remove buttons
    const removeBtn = e.target.closest('[data-remove-id]');
    if (removeBtn) {
      removeFromCart(parseInt(removeBtn.dataset.removeId));
      return;
    }
    // Proceed to checkout
    if (e.target.closest('#proceedCheckoutBtn')) {
      openCheckout();
      return;
    }
  });

  // Contact form
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactForm);
  }

  // Newsletter form
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', handleNewsletter);
  }

  // Shop filter buttons
  const filterBar = document.querySelector('.filter-bar');
  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (btn) renderShopProducts(btn.dataset.filter);
    });
  }
});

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
