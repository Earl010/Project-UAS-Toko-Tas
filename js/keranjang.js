/**
 * ============================================================================
 * js/keranjang.js — Logika Keranjang Belanja, Promo & Validasi Form Checkout
 * Implementasi: DOM Manipulation, EventListener, Selection, Looping & Validasi
 * ============================================================================
 */

let activePromo = null;

/**
 * Menghitung ringkasan biaya (Subtotal, Diskon Promo, Ongkir, dan Grand Total)
 */
function calculateTotals() {
  const subtotal = getCartSubtotal();
  const courierEl = document.getElementById('courierSelect');
  const courierKey = courierEl ? courierEl.value : 'reguler';
  const shippingObj = SHIPPING_OPTIONS[courierKey] || SHIPPING_OPTIONS.reguler;
  const shippingCost = subtotal > 0 ? shippingObj.cost : 0;

  let discount = 0;

  // Selection (if/else & switch) untuk menghitung potongan promo
  if (activePromo && subtotal >= activePromo.minSubtotal) {
    switch (activePromo.type) {
      case 'percent':
        discount = Math.round((subtotal * activePromo.value) / 100);
        break;
      case 'fixed':
        discount = activePromo.value;
        break;
      case 'shipping':
        discount = Math.min(shippingCost, activePromo.value);
        break;
      default:
        discount = 0;
    }
  } else if (activePromo && subtotal < activePromo.minSubtotal) {
    // Jika subtotal turun di bawah minimum, nonaktifkan promo
    activePromo = null;
    const feedback = document.getElementById('promoFeedback');
    if (feedback) {
      feedback.textContent = 'Promo dibatalkan karena subtotal di bawah syarat minimum.';
      feedback.className = 'promo-feedback error';
    }
  }

  const grandTotal = Math.max(0, subtotal + shippingCost - discount);

  return {
    subtotal: subtotal,
    shippingCost: shippingCost,
    shippingLabel: shippingObj.label,
    discount: discount,
    grandTotal: grandTotal
  };
}

/**
 * Merender daftar item keranjang dan memperbarui ringkasan pembayaran
 */
function renderCartPage() {
  const cart = getCart();
  const cartListEl = document.getElementById('cartItemsContainer');
  const checkoutSection = document.getElementById('checkoutFormPanel');
  const clearBtn = document.getElementById('clearCartBtn');

  if (!cartListEl) return;

  if (cart.length === 0) {
    cartListEl.innerHTML =
      '<div class="empty-state">' +
        '<div class="empty-state-icon">🛒</div>' +
        '<h3>Keranjang Belanja Masih Kosong</h3>' +
        '<p>Jelajahi koleksi tas modern kami dan tambahkan tas pilihan Anda ke keranjang.</p>' +
        '<a href="katalog.html" class="btn btn-primary">Lihat Katalog Tas</a>' +
      '</div>';

    if (checkoutSection) checkoutSection.style.display = 'none';
    if (clearBtn) clearBtn.style.display = 'none';
  } else {
    let html = '';
    for (let i = 0; i < cart.length; i++) {
      const item = cart[i];
      const itemTotal = item.price * item.qty;

      html +=
        '<div class="cart-item" data-id="' + item.productId + '" data-color="' + item.color + '">' +
          '<img class="cart-item-img" src="' + item.image + '" alt="' + item.name + '">' +
          '<div class="cart-item-info">' +
            '<h3>' + item.name + '</h3>' +
            '<div class="cart-item-meta">Kategori: ' + item.category + ' • Warna: <strong>' + item.color + '</strong></div>' +
            '<div class="cart-item-price">' + formatRupiah(item.price) + ' / pcs</div>' +
          '</div>' +
          '<div class="cart-item-controls">' +
            '<div class="qty-control">' +
              '<button type="button" class="qty-btn" data-cart-action="dec" aria-label="Kurangi jumlah">−</button>' +
              '<span class="qty-value">' + item.qty + '</span>' +
              '<button type="button" class="qty-btn" data-cart-action="inc" aria-label="Tambah jumlah">+</button>' +
            '</div>' +
            '<strong style="font-size:0.95rem;">' + formatRupiah(itemTotal) + '</strong>' +
            '<button type="button" class="remove-btn" data-cart-action="remove">Hapus</button>' +
          '</div>' +
        '</div>';
    }

    cartListEl.innerHTML = html;
    if (checkoutSection) checkoutSection.style.display = 'block';
    if (clearBtn) clearBtn.style.display = 'inline-flex';
  }

  updateSummaryUI();
}

function updateSummaryUI() {
  const totals = calculateTotals();

  document.getElementById('summarySubtotal').textContent = formatRupiah(totals.subtotal);
  document.getElementById('summaryShipping').textContent = formatRupiah(totals.shippingCost);
  document.getElementById('summaryDiscount').textContent =
    totals.discount > 0 ? '− ' + formatRupiah(totals.discount) : 'Rp0';
  document.getElementById('summaryGrandTotal').textContent = formatRupiah(totals.grandTotal);

  const submitBtn = document.getElementById('submitOrderBtn');
  if (submitBtn) {
    submitBtn.disabled = getCart().length === 0;
  }
}

/* --------------------------------------------------------------------------
   VALIDASI FORM PEMESANAN (CHECKOUT)
   -------------------------------------------------------------------------- */
function setFieldStatus(inputEl, errorEl, isValid, message) {
  if (isValid) {
    inputEl.classList.remove('is-invalid');
    inputEl.classList.add('is-valid');
    errorEl.textContent = '';
  } else {
    inputEl.classList.remove('is-valid');
    inputEl.classList.add('is-invalid');
    errorEl.textContent = message;
  }
}

function validateCheckoutForm() {
  let valid = true;

  const nameInput = document.getElementById('customerName');
  const emailInput = document.getElementById('customerEmail');
  const phoneInput = document.getElementById('customerPhone');
  const cityInput = document.getElementById('customerCity');
  const addressInput = document.getElementById('customerAddress');

  const nameErr = document.getElementById('errName');
  const emailErr = document.getElementById('errEmail');
  const phoneErr = document.getElementById('errPhone');
  const cityErr = document.getElementById('errCity');
  const addressErr = document.getElementById('errAddress');
  const paymentErr = document.getElementById('errPayment');

  // 1. Validasi Nama Lengkap
  if (nameInput.value.trim().length < 3) {
    setFieldStatus(nameInput, nameErr, false, 'Nama lengkap minimal 3 karakter.');
    valid = false;
  } else {
    setFieldStatus(nameInput, nameErr, true, '');
  }

  // 2. Validasi Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    setFieldStatus(emailInput, emailErr, false, 'Format email tidak valid (contoh: budi@mail.com).');
    valid = false;
  } else {
    setFieldStatus(emailInput, emailErr, true, '');
  }

  // 3. Validasi Nomor HP Indonesia (08... atau 628..., 10-14 digit)
  const phoneClean = phoneInput.value.trim().replace(/[\s-]/g, '');
  const phoneRegex = /^(08|628)[0-9]{8,12}$/;
  if (!phoneRegex.test(phoneClean)) {
    setFieldStatus(
      phoneInput,
      phoneErr,
      false,
      'Masukkan nomor HP Indonesia yang valid (contoh: 081234567890).'
    );
    valid = false;
  } else {
    setFieldStatus(phoneInput, phoneErr, true, '');
  }

  // 4. Validasi Kota / Kabupaten
  if (cityInput.value.trim().length < 3) {
    setFieldStatus(cityInput, cityErr, false, 'Masukkan nama kota atau kabupaten tujuan.');
    valid = false;
  } else {
    setFieldStatus(cityInput, cityErr, true, '');
  }

  // 5. Validasi Alamat Lengkap
  if (addressInput.value.trim().length < 12) {
    setFieldStatus(
      addressInput,
      addressErr,
      false,
      'Alamat pengiriman minimal 12 karakter (sertakan nama jalan & nomor rumah).'
    );
    valid = false;
  } else {
    setFieldStatus(addressInput, addressErr, true, '');
  }

  // 6. Validasi Metode Pembayaran
  const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked');
  if (!selectedPayment) {
    paymentErr.textContent = 'Pilih salah satu metode pembayaran.';
    valid = false;
  } else {
    paymentErr.textContent = '';
  }

  return valid;
}

/* --------------------------------------------------------------------------
   EVENT LISTENERS HALAMAN KERANJANG & CHECKOUT
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  renderCartPage();

  // Event Delegation untuk tombol +, -, dan Hapus di daftar keranjang
  const cartContainer = document.getElementById('cartItemsContainer');
  if (cartContainer) {
    cartContainer.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-cart-action]');
      if (!btn) return;

      const row = btn.closest('.cart-item');
      const productId = row.getAttribute('data-id');
      const color = row.getAttribute('data-color');
      const action = btn.getAttribute('data-cart-action');

      if (action === 'inc') {
        updateCartItemQty(productId, color, 1);
      } else if (action === 'dec') {
        updateCartItemQty(productId, color, -1);
      } else if (action === 'remove') {
        removeFromCart(productId, color);
        showToast('Produk dihapus dari keranjang.', 'success');
      }

      renderCartPage();
    });
  }

  // Tombol Kosongkan Keranjang
  const clearCartBtn = document.getElementById('clearCartBtn');
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', function () {
      if (confirm('Yakin ingin mengosongkan seluruh isi keranjang belanja?')) {
        clearCart();
        activePromo = null;
        renderCartPage();
        showToast('Keranjang belanja telah dikosongkan.', 'success');
      }
    });
  }

  // Terapkan Kode Promo
  const applyPromoBtn = document.getElementById('applyPromoBtn');
  if (applyPromoBtn) {
    applyPromoBtn.addEventListener('click', function () {
      const input = document.getElementById('promoInput');
      const feedback = document.getElementById('promoFeedback');
      const code = input.value.trim().toUpperCase();
      const subtotal = getCartSubtotal();

      if (subtotal === 0) {
        feedback.textContent = 'Tambahkan produk terlebih dahulu sebelum memakai promo.';
        feedback.className = 'promo-feedback error';
        return;
      }

      const promo = PROMO_CODES[code];
      if (!promo) {
        activePromo = null;
        feedback.textContent = 'Kode promo tidak ditemukan. Coba VELORA10 atau TASBARU50.';
        feedback.className = 'promo-feedback error';
      } else if (subtotal < promo.minSubtotal) {
        activePromo = null;
        feedback.textContent =
          'Minimal belanja ' + formatRupiah(promo.minSubtotal) + ' untuk kode ' + promo.code + '.';
        feedback.className = 'promo-feedback error';
      } else {
        activePromo = promo;
        feedback.textContent = 'Kode ' + promo.code + ' berhasil diterapkan: ' + promo.description;
        feedback.className = 'promo-feedback success';
        showToast('Kode promo ' + promo.code + ' aktif!', 'success');
      }

      updateSummaryUI();
    });
  }

  // Ubah kurir -> hitung ulang ongkir & total
  const courierSelect = document.getElementById('courierSelect');
  if (courierSelect) {
    courierSelect.addEventListener('change', updateSummaryUI);
  }

  // Submit Form Pemesanan (Checkout)
  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (getCart().length === 0) {
        showToast('Keranjang masih kosong!', 'error');
        return;
      }

      if (!validateCheckoutForm()) {
        showToast('Mohon periksa kembali data pemesanan Anda.', 'error');
        return;
      }

      const totals = calculateTotals();
      const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked').value;

      const order = createOrder({
        customer: {
          name: document.getElementById('customerName').value.trim(),
          email: document.getElementById('customerEmail').value.trim(),
          phone: document.getElementById('customerPhone').value.trim(),
          city: document.getElementById('customerCity').value.trim(),
          address: document.getElementById('customerAddress').value.trim(),
          notes: document.getElementById('customerNotes').value.trim()
        },
        shipping: totals.shippingLabel,
        paymentMethod: selectedPayment,
        promoCode: activePromo ? activePromo.code : null,
        items: getCart(),
        subtotal: totals.subtotal,
        discount: totals.discount,
        shippingCost: totals.shippingCost,
        grandTotal: totals.grandTotal
      });

      // Kosongkan keranjang dan reset promo
      clearCart();
      activePromo = null;

      showToast('Pesanan ' + order.orderId + ' berhasil dibuat!', 'success');

      // Arahkan ke halaman Riwayat Pesanan setelah jeda singkat
      setTimeout(function () {
        window.location.href = 'pesanan.html?baru=' + encodeURIComponent(order.orderId);
      }, 900);
    });
  }
});
