/**
 * ============================================================================
 * js/main.js — Logika Global, Komponen Kartu Produk, Modal Detail & jQuery UI
 * Digunakan bersama oleh seluruh halaman HTML (index, katalog, keranjang, pesanan)
 * ============================================================================
 */

/**
 * Menampilkan notifikasi toast menggunakan animasi jQuery
 */
function showToast(message, type) {
  const toastType = type || 'success';
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icon = toastType === 'error' ? '⚠️' : '✓';
  const $toast = $(
    '<div class="toast ' + toastType + '">' +
      '<span>' + icon + '</span>' +
      '<span>' + message + '</span>' +
    '</div>'
  );

  $toast.hide().appendTo(container).fadeIn(220);

  setTimeout(function () {
    $toast.fadeOut(280, function () {
      $(this).remove();
    });
  }, 2800);
}

/**
 * Menghasilkan markup HTML satu kartu produk tas
 */
function createProductCardHTML(product) {
  const liked = isWishlisted(product.id);
  const badgeClass = product.badge === 'Promo' ? 'product-badge promo' : 'product-badge';

  // Looping untuk menampilkan tombol titik warna interaktif
  let colorDotsHTML = '';
  for (let i = 0; i < product.colors.length; i++) {
    const c = product.colors[i];
    const colorImg = c.image || product.image;
    colorDotsHTML +=
      '<button type="button" class="color-dot' + (i === 0 ? ' active' : '') +
      '" title="Lihat warna ' + c.name +
      '" aria-label="Pilih warna ' + c.name +
      '" data-action="select-color" data-id="' + product.id +
      '" data-color="' + c.name +
      '" data-image="' + colorImg +
      '" style="background-color:' + c.hex + '"></button>';
  }

  const oldPriceHTML = product.oldPrice
    ? '<span class="price-old">' + formatRupiah(product.oldPrice) + '</span>'
    : '';

  return (
    '<article class="product-card" data-id="' + product.id + '" data-selected-color="' + product.colors[0].name + '">' +
      '<div class="product-thumb" data-action="detail" data-id="' + product.id + '">' +
        '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">' +
        (product.badge ? '<span class="' + badgeClass + '">' + product.badge + '</span>' : '') +
        '<button type="button" class="wishlist-btn ' + (liked ? 'active' : '') +
          '" data-action="wishlist" data-id="' + product.id +
          '" aria-label="Simpan ke favorit">' + (liked ? '♥' : '♡') + '</button>' +
      '</div>' +
      '<div class="product-body">' +
        '<div class="product-meta">' +
          '<span class="product-category">' + product.category + '</span>' +
          '<span class="product-rating">★ ' + product.rating + ' (' + product.sold + ')</span>' +
        '</div>' +
        '<h3 class="product-title" data-action="detail" data-id="' + product.id + '">' + product.name + '</h3>' +
        '<p class="product-desc-short">' + product.description + '</p>' +
        '<div class="color-dots">' + colorDotsHTML + '</div>' +
        '<div class="product-price-row">' +
          '<span class="price-current">' + formatRupiah(product.price) + '</span>' +
          oldPriceHTML +
        '</div>' +
        '<div class="product-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="quick-add" data-id="' + product.id + '">+ Keranjang</button>' +
          '<button type="button" class="btn btn-soft btn-sm" data-action="detail" data-id="' + product.id + '">Detail</button>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

/* --------------------------------------------------------------------------
   MODAL DETAIL PRODUK (Pilih Varian Warna & Jumlah)
   -------------------------------------------------------------------------- */
let activeModalProduct = null;
let selectedModalColor = '';
let modalQty = 1;

function setImageWithFade(imgEl, nextSrc, nextAlt) {
  if (!imgEl || !nextSrc) return;
  if (imgEl.getAttribute('src') === nextSrc) {
    if (nextAlt) imgEl.alt = nextAlt;
    return;
  }
  imgEl.style.opacity = '0.35';
  const loader = new Image();
  loader.onload = function () {
    imgEl.src = nextSrc;
    if (nextAlt) imgEl.alt = nextAlt;
    imgEl.style.opacity = '1';
  };
  loader.onerror = function () {
    imgEl.src = nextSrc;
    if (nextAlt) imgEl.alt = nextAlt;
    imgEl.style.opacity = '1';
  };
  loader.src = nextSrc;
}

function openProductModal(productId, initialColor) {
  const product = getProductById(productId);
  if (!product) return;

  activeModalProduct = product;
  const matchedInitial = product.colors.find(function (c) {
    return c.name === initialColor;
  });
  const activeColorObj = matchedInitial || product.colors[0];
  selectedModalColor = activeColorObj.name;
  modalQty = 1;

  const modal = document.getElementById('productModal');
  if (!modal) return;

  const modalImg = document.getElementById('modalImg');
  modalImg.style.opacity = '1';
  modalImg.src = activeColorObj.image || product.image;
  modalImg.alt = product.name + ' - ' + activeColorObj.name;

  // Preload gambar seluruh varian warna agar perpindahan terasa instan
  product.colors.forEach(function (c) {
    if (c.image) {
      const preload = new Image();
      preload.src = c.image;
    }
  });

  document.getElementById('modalCategory').textContent = product.category;
  document.getElementById('modalTitle').textContent = product.name;
  document.getElementById('modalRating').textContent =
    '★ ' + product.rating + ' • Terjual ' + product.sold + ' • Stok: ' + product.stock;
  document.getElementById('modalPrice').textContent = formatRupiah(product.price);
  document.getElementById('modalOldPrice').textContent = product.oldPrice
    ? formatRupiah(product.oldPrice)
    : '';
  document.getElementById('modalDesc').textContent = product.description;
  document.getElementById('modalMaterial').textContent = product.material;
  document.getElementById('modalDimensions').textContent = product.dimensions;
  document.getElementById('modalWeight').textContent = product.weight;
  document.getElementById('modalStock').textContent = product.stock + ' unit tersedia';
  document.getElementById('modalQtyVal').textContent = modalQty;

  // Render tombol pilihan warna yang juga mengganti gambar produk
  const variantBox = document.getElementById('modalVariants');
  variantBox.innerHTML = '';
  product.colors.forEach(function (color) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'variant-pill' + (color.name === selectedModalColor ? ' selected' : '');
    btn.innerHTML =
      '<span class="variant-swatch" style="background-color:' + color.hex + '"></span>' +
      '<span>' + color.name + '</span>';
    btn.addEventListener('click', function () {
      selectedModalColor = color.name;
      variantBox.querySelectorAll('.variant-pill').forEach(function (el) {
        el.classList.remove('selected');
      });
      btn.classList.add('selected');

      const nextImg = color.image || product.image;
      setImageWithFade(modalImg, nextImg, product.name + ' - ' + color.name);
    });
    variantBox.appendChild(btn);
  });

  // Tampilkan modal dengan efek fadeIn jQuery
  $('#productModal').css('display', 'flex').hide().fadeIn(200);
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  $('#productModal').fadeOut(180);
  document.body.style.overflow = '';
}

/* --------------------------------------------------------------------------
   INISIALISASI GLOBAL SAAT DOM SIAP (EventListener & jQuery)
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  updateNavbarBadges();

  // 1. Toggle menu navigasi mobile menggunakan jQuery
  const navToggle = document.getElementById('navToggle');
  if (navToggle) {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.addEventListener('click', function () {
      const $navMenu = $('#navMenu');
      const willOpen = !$navMenu.is(':visible');
      $navMenu.stop(true, true).slideToggle(200, function () {
        $navMenu.toggleClass('open', willOpen);
      });
      navToggle.setAttribute('aria-expanded', String(willOpen));
      navToggle.textContent = willOpen ? '✕' : '☰';
    });

    // Tutup menu mobile otomatis jika klik di luar header
    document.addEventListener('click', function (e) {
      if (window.innerWidth > 768) return;
      const $navMenu = $('#navMenu');
      if ($navMenu.is(':visible') && !e.target.closest('.site-header')) {
        $navMenu.stop(true, true).slideUp(180, function () {
          $navMenu.removeClass('open');
        });
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '☰';
      }
    });
  }

  // 2. Event Delegation untuk aksi pada kartu produk (Detail, Quick Add, Wishlist)
  document.body.addEventListener('click', function (e) {
    const target = e.target.closest('[data-action]');
    if (!target) return;

    const action = target.getAttribute('data-action');
    const productId = target.getAttribute('data-id');

    if (action === 'select-color') {
      e.stopPropagation();
      const card = target.closest('.product-card');
      const chosenColor = target.getAttribute('data-color');
      const chosenImage = target.getAttribute('data-image');
      if (card) {
        card.setAttribute('data-selected-color', chosenColor);
        card.querySelectorAll('.color-dot').forEach(function (dot) {
          dot.classList.remove('active');
        });
        target.classList.add('active');
        const thumbImg = card.querySelector('.product-thumb img');
        const product = getProductById(productId);
        setImageWithFade(thumbImg, chosenImage, product ? product.name + ' - ' + chosenColor : chosenColor);
      }
    } else if (action === 'detail') {
      const card = target.closest('.product-card');
      const chosenColor = card ? card.getAttribute('data-selected-color') : null;
      openProductModal(productId, chosenColor);
    } else if (action === 'quick-add') {
      const product = getProductById(productId);
      const card = target.closest('.product-card');
      const chosenColor = (card && card.getAttribute('data-selected-color')) || (product && product.colors[0].name);
      if (product && addToCart(productId, chosenColor, 1)) {
        showToast(product.name + ' (' + chosenColor + ') ditambahkan ke keranjang.', 'success');
      }
    } else if (action === 'wishlist') {
      e.stopPropagation();
      const added = toggleWishlist(productId);
      target.classList.toggle('active', added);
      target.textContent = added ? '♥' : '♡';
      showToast(
        added ? 'Disimpan ke daftar tas favorit.' : 'Dihapus dari daftar favorit.',
        'success'
      );
      if (typeof renderCatalog === 'function') {
        renderCatalog(false);
      }
    }
  });

  // 3. Kontrol tombol di dalam Modal Detail Produk
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalOverlay = document.getElementById('productModal');
  const modalQtyMinus = document.getElementById('modalQtyMinus');
  const modalQtyPlus = document.getElementById('modalQtyPlus');
  const modalAddCartBtn = document.getElementById('modalAddCartBtn');

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProductModal);
  }
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) closeProductModal();
    });
  }
  if (modalQtyMinus) {
    modalQtyMinus.addEventListener('click', function () {
      if (modalQty > 1) {
        modalQty--;
        document.getElementById('modalQtyVal').textContent = modalQty;
      }
    });
  }
  if (modalQtyPlus) {
    modalQtyPlus.addEventListener('click', function () {
      if (activeModalProduct && modalQty < activeModalProduct.stock) {
        modalQty++;
        document.getElementById('modalQtyVal').textContent = modalQty;
      }
    });
  }
  if (modalAddCartBtn) {
    modalAddCartBtn.addEventListener('click', function () {
      if (!activeModalProduct) return;
      addToCart(activeModalProduct.id, selectedModalColor, modalQty);
      showToast(
        activeModalProduct.name + ' (' + selectedModalColor + ') ×' + modalQty + ' masuk keranjang.',
        'success'
      );
      closeProductModal();
    });
  }

  // 4. Render Produk Unggulan & Kategori di Beranda (jika elemen ada)
  const featuredContainer = document.getElementById('featuredProducts');
  if (featuredContainer) {
    const featured = BAG_PRODUCTS.filter(function (p) {
      return p.featured;
    });
    featuredContainer.innerHTML = featured.map(createProductCardHTML).join('');
  }

  const homeCategoryGrid = document.getElementById('homeCategoryGrid');
  if (homeCategoryGrid) {
    homeCategoryGrid.innerHTML = BAG_CATEGORIES.map(function (cat) {
      return (
        '<a class="category-card" href="katalog.html?kategori=' + encodeURIComponent(cat.id) + '">' +
          '<div class="category-icon">' + cat.icon + '</div>' +
          '<h3>' + cat.label + '</h3>' +
          '<p>' + cat.desc + '</p>' +
        '</a>'
      );
    }).join('');
  }

  // 5. Fitur jQuery: Accordion FAQ di Beranda
  $('.faq-question').on('click', function () {
    const $item = $(this).closest('.faq-item');
    const $answer = $item.find('.faq-answer');

    // Tutup item lain agar rapi
    $('.faq-item').not($item).removeClass('open').find('.faq-answer').slideUp(200);
    $item.toggleClass('open');
    $answer.slideToggle(220);
  });

  // 6. Validasi Form Newsletter di Beranda
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const msgBox = document.getElementById('newsletterMsg');
      const email = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        msgBox.textContent = 'Mohon masukkan alamat email yang valid (contoh: nama@email.com).';
        msgBox.style.color = '#FCA5A5';
        return;
      }

      msgBox.textContent = 'Terima kasih! Gunakan kode promo VELORA10 untuk diskon 10% pembelian pertama.';
      msgBox.style.color = '#86EFAC';
      emailInput.value = '';
      showToast('Berhasil berlangganan newsletter VELORA!', 'success');
    });
  }

  // 7. Fitur jQuery: Tombol Kembali ke Atas (Back to Top)
  const $backToTop = $('#backToTop');
  if ($backToTop.length) {
    $(window).on('scroll', function () {
      if ($(this).scrollTop() > 300) {
        $backToTop.fadeIn(200);
      } else {
        $backToTop.fadeOut(200);
      }
    });

    $backToTop.on('click', function () {
      $('html, body').animate({ scrollTop: 0 }, 450);
    });
  }
});
