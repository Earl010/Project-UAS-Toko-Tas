/**
 * ============================================================================
 * js/pesanan.js — Logika Halaman Manajemen & Riwayat Pesanan (Order Management)
 * Menampilkan statistik transaksi, filter status, update status & struk cetak
 * ============================================================================
 */

let currentOrderFilter = 'Semua';

function renderOrderStats(orders) {
  let totalOrders = orders.length;
  let activeCount = 0;
  let completedCount = 0;
  let totalSpent = 0;

  for (let i = 0; i < orders.length; i++) {
    const order = orders[i];
    if (order.status === 'Diproses' || order.status === 'Dikirim') {
      activeCount++;
    } else if (order.status === 'Selesai') {
      completedCount++;
    }

    if (order.status !== 'Dibatalkan') {
      totalSpent += order.grandTotal;
    }
  }

  document.getElementById('statTotalOrders').textContent = totalOrders;
  document.getElementById('statActiveOrders').textContent = activeCount;
  document.getElementById('statDoneOrders').textContent = completedCount;
  document.getElementById('statTotalSpent').textContent = formatRupiah(totalSpent);
}

function renderOrders() {
  const allOrders = getOrders();
  renderOrderStats(allOrders);

  const listEl = document.getElementById('orderListContainer');
  if (!listEl) return;

  const filtered = allOrders.filter(function (order) {
    return currentOrderFilter === 'Semua' || order.status === currentOrderFilter;
  });

  if (filtered.length === 0) {
    listEl.innerHTML =
      '<div class="empty-state">' +
        '<div class="empty-state-icon">📦</div>' +
        '<h3>' +
          (allOrders.length === 0
            ? 'Belum Ada Riwayat Pesanan'
            : 'Tidak Ada Pesanan dengan Status "' + currentOrderFilter + '"') +
        '</h3>' +
        '<p>Pesanan tas yang telah Anda checkout akan tercatat otomatis di halaman ini.</p>' +
        '<a href="katalog.html" class="btn btn-primary">Mulai Belanja Tas</a>' +
      '</div>';
    return;
  }

  let html = '';
  for (let i = 0; i < filtered.length; i++) {
    const order = filtered[i];

    // Daftar item tas dalam pesanan
    let itemsHTML = '';
    for (let j = 0; j < order.items.length; j++) {
      const it = order.items[j];
      itemsHTML +=
        '<div class="order-item-row">' +
          '<div class="order-item-left">' +
            '<img src="' + it.image + '" alt="' + it.name + '">' +
            '<div>' +
              '<strong>' + it.name + '</strong>' +
              '<div style="font-size:0.8rem;color:var(--color-text-muted);">Warna: ' +
                it.color + ' • ' + it.qty + ' × ' + formatRupiah(it.price) +
              '</div>' +
            '</div>' +
          '</div>' +
          '<strong>' + formatRupiah(it.price * it.qty) + '</strong>' +
        '</div>';
    }

    // Tombol aksi status berdasarkan status saat ini (Selection)
    let actionButtons =
      '<button type="button" class="btn btn-soft btn-sm" data-order-action="receipt" data-order-id="' +
      order.orderId + '">Lihat Struk</button>';

    if (order.status === 'Diproses') {
      actionButtons +=
        '<button type="button" class="btn btn-outline btn-sm" data-order-action="ship" data-order-id="' +
        order.orderId + '">Simulasi Kirim</button>' +
        '<button type="button" class="btn btn-danger-outline btn-sm" data-order-action="cancel" data-order-id="' +
        order.orderId + '">Batalkan</button>';
    } else if (order.status === 'Dikirim') {
      actionButtons +=
        '<button type="button" class="btn btn-primary btn-sm" data-order-action="complete" data-order-id="' +
        order.orderId + '">Pesanan Diterima</button>';
    }

    html +=
      '<article class="order-card" id="order-' + order.orderId + '">' +
        '<div class="order-header">' +
          '<div>' +
            '<div class="order-id">Invoice #' + order.orderId + '</div>' +
            '<div class="order-date">' + formatTanggalID(order.createdAt) +
              ' • Penerima: ' + order.customer.name + ' (' + order.customer.city + ')</div>' +
          '</div>' +
          '<span class="status-badge status-' + order.status + '">● ' + order.status + '</span>' +
        '</div>' +
        '<div class="order-body">' +
          '<div class="order-items-mini">' + itemsHTML + '</div>' +
          '<div style="font-size:0.82rem;color:var(--color-text-muted);">' +
            'Kurir: ' + order.shipping + ' • Pembayaran: ' + order.paymentMethod +
            (order.promoCode ? ' • Promo: <strong>' + order.promoCode + '</strong>' : '') +
          '</div>' +
        '</div>' +
        '<div class="order-footer">' +
          '<div>' +
            '<div class="order-total-label">Total Pembayaran</div>' +
            '<div class="order-total-val">' + formatRupiah(order.grandTotal) + '</div>' +
          '</div>' +
          '<div class="order-actions">' + actionButtons + '</div>' +
        '</div>' +
      '</article>';
  }

  listEl.innerHTML = html;
}

/**
 * Menampilkan modal struk / invoice lengkap untuk pesanan tertentu
 */
function openReceiptModal(orderId) {
  const order = getOrders().find(function (o) {
    return o.orderId === orderId;
  });
  if (!order) return;

  let rowsHTML = '';
  order.items.forEach(function (it) {
    rowsHTML +=
      '<div class="summary-row" style="padding:6px 0;border-bottom:1px solid var(--color-surface-alt);">' +
        '<span>' + it.name + ' (' + it.color + ') ×' + it.qty + '</span>' +
        '<strong>' + formatRupiah(it.price * it.qty) + '</strong>' +
      '</div>';
  });

  const content =
    '<div class="receipt-header">' +
      '<h2 style="font-family:var(--font-display);margin-bottom:4px;">VELORA BAGS</h2>' +
      '<p style="font-size:0.84rem;color:var(--color-text-muted);">Struk Pemesanan Resmi • #' + order.orderId + '</p>' +
      '<span class="status-badge status-' + order.status + '" style="margin-top:8px;">Status: ' + order.status + '</span>' +
    '</div>' +
    '<div class="receipt-info-grid">' +
      '<div><strong>Penerima:</strong><br>' + order.customer.name + '<br>' + order.customer.phone + '</div>' +
      '<div><strong>Tanggal:</strong><br>' + formatTanggalID(order.createdAt) + '<br>Bayar: ' + order.paymentMethod + '</div>' +
      '<div style="grid-column:1/-1;"><strong>Alamat Pengiriman:</strong><br>' +
        order.customer.address + ', ' + order.customer.city +
        (order.customer.notes ? '<br><em>Catatan: ' + order.customer.notes + '</em>' : '') +
      '</div>' +
    '</div>' +
    '<div style="margin-bottom:16px;">' + rowsHTML + '</div>' +
    '<div class="summary-rows">' +
      '<div class="summary-row"><span>Subtotal Produk</span><span>' + formatRupiah(order.subtotal) + '</span></div>' +
      '<div class="summary-row"><span>Ongkir (' + order.shipping + ')</span><span>' + formatRupiah(order.shippingCost) + '</span></div>' +
      '<div class="summary-row discount"><span>Diskon ' + (order.promoCode || '') + '</span><span>− ' + formatRupiah(order.discount) + '</span></div>' +
      '<div class="summary-row total"><span>Total Dibayar</span><span>' + formatRupiah(order.grandTotal) + '</span></div>' +
    '</div>' +
    '<div class="no-print" style="display:flex;gap:10px;margin-top:20px;">' +
      '<button type="button" class="btn btn-primary btn-block" onclick="window.print()">🖨️ Cetak Struk</button>' +
      '<button type="button" class="btn btn-soft" id="closeReceiptBottom">Tutup</button>' +
    '</div>';

  document.getElementById('receiptContent').innerHTML = content;
  $('#receiptModal').css('display', 'flex').hide().fadeIn(200);

  document.getElementById('closeReceiptBottom').addEventListener('click', closeReceiptModal);
}

function closeReceiptModal() {
  $('#receiptModal').fadeOut(180);
}

document.addEventListener('DOMContentLoaded', function () {
  renderOrders();

  // Cek jika baru saja selesai checkout (parameter ?baru=VLR-...)
  const params = new URLSearchParams(window.location.search);
  const newOrderId = params.get('baru');
  if (newOrderId) {
    showToast('Terima kasih! Pesanan #' + newOrderId + ' sedang diproses.', 'success');
    setTimeout(function () {
      openReceiptModal(newOrderId);
    }, 350);
  }

  // Filter status pesanan menggunakan jQuery
  $('#orderFilterPills').on('click', '.filter-pill', function () {
    currentOrderFilter = $(this).data('status');
    $('#orderFilterPills .filter-pill').removeClass('active');
    $(this).addClass('active');
    renderOrders();
  });

  // Event Delegation untuk tombol aksi pada setiap kartu pesanan
  document.getElementById('orderListContainer').addEventListener('click', function (e) {
    const btn = e.target.closest('[data-order-action]');
    if (!btn) return;

    const action = btn.getAttribute('data-order-action');
    const orderId = btn.getAttribute('data-order-id');

    if (action === 'receipt') {
      openReceiptModal(orderId);
    } else if (action === 'ship') {
      updateOrderStatus(orderId, 'Dikirim');
      showToast('Status pesanan #' + orderId + ' diperbarui menjadi Dikirim.', 'success');
      renderOrders();
    } else if (action === 'complete') {
      updateOrderStatus(orderId, 'Selesai');
      showToast('Pesanan #' + orderId + ' selesai. Terima kasih telah berbelanja!', 'success');
      renderOrders();
    } else if (action === 'cancel') {
      if (confirm('Yakin ingin membatalkan pesanan #' + orderId + '?')) {
        updateOrderStatus(orderId, 'Dibatalkan');
        showToast('Pesanan #' + orderId + ' telah dibatalkan.', 'error');
        renderOrders();
      }
    }
  });

  // Tutup modal struk
  const closeBtn = document.getElementById('receiptCloseBtn');
  const receiptOverlay = document.getElementById('receiptModal');
  if (closeBtn) closeBtn.addEventListener('click', closeReceiptModal);
  if (receiptOverlay) {
    receiptOverlay.addEventListener('click', function (e) {
      if (e.target === receiptOverlay) closeReceiptModal();
    });
  }
});
