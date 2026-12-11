/**
 * ============================================================================
 * js/store.js — Manajemen State, LocalStorage & Fungsi Utilitas
 * Menyimpan data Keranjang Belanja, Wishlist, dan Riwayat Pesanan di LocalStorage
 * ============================================================================
 */

const STORAGE_KEYS = {
  CART: 'velora_bags_cart',
  WISHLIST: 'velora_bags_wishlist',
  ORDERS: 'velora_bags_orders'
};

/**
 * Format angka menjadi format mata uang Rupiah Indonesia (contoh: Rp485.000)
 */
function formatRupiah(amount) {
  return 'Rp' + Number(amount || 0).toLocaleString('id-ID');
}

/**
 * Format tanggal ke format Indonesia yang mudah dibaca
 */
function formatTanggalID(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Mencari objek produk berdasarkan ID menggunakan metode array
 */
function getProductById(productId) {
  return BAG_PRODUCTS.find(function (item) {
    return item.id === productId;
  });
}

/**
 * Mendapatkan path gambar sesuai varian warna yang dipilih
 */
function getProductColorImage(product, colorName) {
  if (!product) return '';
  if (product.colors && product.colors.length) {
    const matched = product.colors.find(function (c) {
      return c.name === colorName;
    });
    if (matched && matched.image) {
      return matched.image;
    }
  }
  return product.image;
}

/* --------------------------------------------------------------------------
   MANAJEMEN KERANJANG BELANJA (CART)
   -------------------------------------------------------------------------- */
function getCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  updateNavbarBadges();
}

/**
 * Menambahkan produk tas beserta varian warna ke keranjang
 */
function addToCart(productId, colorName, qty) {
  const product = getProductById(productId);
  if (!product) return false;

  const selectedColor = colorName || product.colors[0].name;
  const quantity = Math.max(1, parseInt(qty, 10) || 1);
  const cart = getCart();

  // Cek apakah produk dengan warna yang sama sudah ada di keranjang
  const existingIndex = cart.findIndex(function (item) {
    return item.productId === productId && item.color === selectedColor;
  });

  if (existingIndex > -1) {
    const newQty = cart[existingIndex].qty + quantity;
    cart[existingIndex].qty = Math.min(newQty, product.stock);
  } else {
    cart.push({
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: getProductColorImage(product, selectedColor),
      color: selectedColor,
      qty: Math.min(quantity, product.stock),
      maxStock: product.stock
    });
  }

  saveCart(cart);
  return true;
}

function updateCartItemQty(productId, color, delta) {
  const cart = getCart();
  const index = cart.findIndex(function (item) {
    return item.productId === productId && item.color === color;
  });

  if (index === -1) return;

  const nextQty = cart[index].qty + delta;
  if (nextQty <= 0) {
    cart.splice(index, 1);
  } else if (nextQty <= cart[index].maxStock) {
    cart[index].qty = nextQty;
  }

  saveCart(cart);
}

function removeFromCart(productId, color) {
  const cart = getCart().filter(function (item) {
    return !(item.productId === productId && item.color === color);
  });
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function getCartTotalItems() {
  const cart = getCart();
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].qty;
  }
  return total;
}

function getCartSubtotal() {
  const cart = getCart();
  return cart.reduce(function (sum, item) {
    return sum + item.price * item.qty;
  }, 0);
}

/* --------------------------------------------------------------------------
   MANAJEMEN WISHLIST (TAS FAVORIT)
   -------------------------------------------------------------------------- */
function getWishlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WISHLIST);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function isWishlisted(productId) {
  return getWishlist().indexOf(productId) !== -1;
}

function toggleWishlist(productId) {
  const wishlist = getWishlist();
  const idx = wishlist.indexOf(productId);
  let added = false;

  if (idx > -1) {
    wishlist.splice(idx, 1);
  } else {
    wishlist.push(productId);
    added = true;
  }

  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  return added;
}

/* --------------------------------------------------------------------------
   MANAJEMEN RIWAYAT PESANAN (ORDER MANAGEMENT)
   -------------------------------------------------------------------------- */
function getOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  updateNavbarBadges();
}

/**
 * Membuat pesanan baru dan menyimpannya ke urutan paling atas di LocalStorage
 */
function createOrder(orderPayload) {
  const orders = getOrders();
  const timestamp = Date.now();
  const randomDigits = Math.floor(100 + Math.random() * 900);
  const orderId = 'VLR-' + String(timestamp).slice(-5) + randomDigits;

  const newOrder = {
    orderId: orderId,
    createdAt: new Date().toISOString(),
    status: 'Diproses',
    customer: orderPayload.customer,
    shipping: orderPayload.shipping,
    paymentMethod: orderPayload.paymentMethod,
    promoCode: orderPayload.promoCode || null,
    items: orderPayload.items,
    subtotal: orderPayload.subtotal,
    discount: orderPayload.discount,
    shippingCost: orderPayload.shippingCost,
    grandTotal: orderPayload.grandTotal
  };

  orders.unshift(newOrder);
  saveOrders(orders);
  return newOrder;
}

function updateOrderStatus(orderId, newStatus) {
  const orders = getOrders();
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].orderId === orderId) {
      orders[i].status = newStatus;
      break;
    }
  }
  saveOrders(orders);
}

/**
 * Memperbarui angka badge keranjang & pesanan pada header di semua halaman
 */
function updateNavbarBadges() {
  const cartBadge = document.getElementById('navCartCount');
  const orderBadge = document.getElementById('navOrderCount');

  if (cartBadge) {
    cartBadge.textContent = getCartTotalItems();
  }
  if (orderBadge) {
    orderBadge.textContent = getOrders().length;
  }
}
