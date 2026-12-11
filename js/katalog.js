/**
 * ============================================================================
 * js/katalog.js — Logika Halaman Katalog Produk Tas
 * Implementasi: Filtering Kategori, Pencarian Real-time, Pengurutan, & jQuery
 * ============================================================================
 */

let currentCategory = 'Semua';
let currentSearch = '';
let currentSort = 'popular';
let onlyWishlist = false;

/**
 * Menyaring dan mengurutkan array BAG_PRODUCTS sesuai state filter aktif
 */
function getFilteredProducts() {
  const wishlist = getWishlist();

  // Selection & Looping (filter)
  let results = BAG_PRODUCTS.filter(function (product) {
    const matchCategory =
      currentCategory === 'Semua' || product.category === currentCategory;

    const keyword = currentSearch.trim().toLowerCase();
    const matchSearch =
      keyword === '' ||
      product.name.toLowerCase().indexOf(keyword) !== -1 ||
      product.category.toLowerCase().indexOf(keyword) !== -1 ||
      product.material.toLowerCase().indexOf(keyword) !== -1 ||
      product.description.toLowerCase().indexOf(keyword) !== -1;

    const matchWishlist = !onlyWishlist || wishlist.indexOf(product.id) !== -1;

    return matchCategory && matchSearch && matchWishlist;
  });

  // Selection menggunakan switch untuk pengurutan produk
  switch (currentSort) {
    case 'price-asc':
      results.sort(function (a, b) { return a.price - b.price; });
      break;
    case 'price-desc':
      results.sort(function (a, b) { return b.price - a.price; });
      break;
    case 'rating':
      results.sort(function (a, b) { return b.rating - a.rating; });
      break;
    case 'popular':
    default:
      results.sort(function (a, b) { return b.sold - a.sold; });
      break;
  }

  return results;
}

/**
 * Merender daftar produk ke DOM dengan efek transisi halus menggunakan jQuery
 */
function renderCatalog(useAnimation) {
  const $grid = $('#catalogGrid');
  const $countLabel = $('#catalogCount');
  if (!$grid.length) return;

  const products = getFilteredProducts();
  $countLabel.text('Menampilkan ' + products.length + ' dari ' + BAG_PRODUCTS.length + ' koleksi tas');

  function updateHTML() {
    if (products.length === 0) {
      $grid.html(
        '<div class="empty-state" style="grid-column: 1 / -1;">' +
          '<div class="empty-state-icon">👜</div>' +
          '<h3>Produk tidak ditemukan</h3>' +
          '<p>Coba ubah kata kunci pencarian, kategori, atau nonaktifkan filter favorit.</p>' +
          '<button type="button" class="btn btn-outline btn-sm" id="resetCatalogBtn">Reset Filter</button>' +
        '</div>'
      );

      $('#resetCatalogBtn').on('click', function () {
        resetCatalogFilters();
      });
    } else {
      let html = '';
      for (let i = 0; i < products.length; i++) {
        html += createProductCardHTML(products[i]);
      }
      $grid.html(html);
    }
  }

  if (useAnimation) {
    $grid.stop(true, true).fadeOut(130, function () {
      updateHTML();
      $grid.fadeIn(180);
    });
  } else {
    updateHTML();
  }
}

function resetCatalogFilters() {
  currentCategory = 'Semua';
  currentSearch = '';
  currentSort = 'popular';
  onlyWishlist = false;

  $('#searchInput').val('');
  $('#sortSelect').val('popular');
  $('#wishlistFilterBtn').removeClass('active');
  $('.filter-pill[data-category]').removeClass('active');
  $('.filter-pill[data-category="Semua"]').addClass('active');
  renderCatalog(true);
}

$(document).ready(function () {
  // Baca parameter ?kategori= dari URL (misalnya saat klik kategori dari Beranda)
  const params = new URLSearchParams(window.location.search);
  const urlCategory = params.get('kategori');
  if (urlCategory) {
    const valid = BAG_CATEGORIES.some(function (c) {
      return c.id === urlCategory;
    });
    if (valid) {
      currentCategory = urlCategory;
    }
  }

  // Render tombol filter kategori secara dinamis
  const $pillsContainer = $('#categoryPills');
  if ($pillsContainer.length) {
    let pillsHTML =
      '<button type="button" class="filter-pill ' +
      (currentCategory === 'Semua' ? 'active' : '') +
      '" data-category="Semua">Semua Koleksi</button>';

    BAG_CATEGORIES.forEach(function (cat) {
      const activeClass = currentCategory === cat.id ? 'active' : '';
      pillsHTML +=
        '<button type="button" class="filter-pill ' + activeClass +
        '" data-category="' + cat.id + '">' + cat.icon + ' ' + cat.label + '</button>';
    });

    $pillsContainer.html(pillsHTML);
  }

  // Event jQuery: Klik filter kategori
  $('#categoryPills').on('click', '.filter-pill', function () {
    currentCategory = $(this).data('category');
    $('#categoryPills .filter-pill').removeClass('active');
    $(this).addClass('active');
    renderCatalog(true);
  });

  // Event jQuery: Pencarian real-time saat mengetik
  $('#searchInput').on('input', function () {
    currentSearch = $(this).val();
    renderCatalog(false);
  });

  // Event jQuery: Pengurutan harga / rating / popularitas
  $('#sortSelect').on('change', function () {
    currentSort = $(this).val();
    renderCatalog(true);
  });

  // Event jQuery: Filter hanya produk favorit (wishlist)
  $('#wishlistFilterBtn').on('click', function () {
    onlyWishlist = !onlyWishlist;
    $(this).toggleClass('active', onlyWishlist);
    renderCatalog(true);
  });

  // Render awal katalog
  renderCatalog(false);
});
