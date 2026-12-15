/* ==========================================================================
   STATE & INTERAKSI TERINTEGRASI (PELANGGAN + ADMIN / TEKNISI)
   Sinkron dengan seluruh 10 layar desain Figma Service Tracer.
   ========================================================================== */

const STORAGE_KEY = 'tracking_service_tickets_v2';

const DEFAULT_TICKETS = [
  {
    kode: 'LDR2-089',
    nama: 'Michele Cale',
    telepon: '0812-3456-7890',
    kategori: 'DigiCam',
    barang: 'DigiCam',
    keluhan: 'Lensa buram dan penutup baterai longgar',
    teknisi: 'Andi Wijaya',
    tglMasuk: '03 Nov 2026',
    tglMasukLengkap: '03 November 2026, 10:15 WIB',
    estimasiTgl: 'Minggu, 13 Desember 2026',
    waktuSelesai: '08.00 , 13 Desember 2026',
    durasi: '2 Hari',
    stage: 5,
    statusLabel: 'Selesai',
    catatanTeknisi: 'Perangkat sudah diperbaiki oleh teknisi. Lensa jernih dan cover terpasang rapat.',
    foto: 'assets/images/banner-hero.png',
    items: [
      { nama: 'Lensa', harga: 70000 },
      { nama: 'Cover', harga: 65000 },
      { nama: 'Pelayanan', harga: 50000 }
    ],
    biayaJasa: 50000,
    biayaPart: 135000,
    diskon: 9000,
    metodeBayar: 'Tunai/Qris',
    diambil: false,
    lunas: false
  },
  {
    kode: 'ABC-20261103',
    nama: 'Budiono siregar',
    telepon: '0123-3456-3566',
    kategori: 'Laptop Lenovo',
    barang: 'ideapad slim3',
    keluhan: 'Keyboard rusak & pembersihan komponen',
    teknisi: 'Andi Wijaya',
    tglMasuk: '03 Nov 2026',
    tglMasukLengkap: '03 November 2026, 11:20 WIB',
    estimasiTgl: 'Minggu, 13 Desember 2026',
    waktuSelesai: '08.00 , 13 Desember 2026',
    durasi: '3 Hari',
    stage: 3,
    statusLabel: 'Sedang Diperbaiki',
    catatanTeknisi: 'Perangkat sedang dalam proses pemeriksaan dan perbaikan oleh teknisi',
    foto: 'assets/images/laptop-detail.png',
    items: [
      { nama: 'Biaya Jasa servis', harga: 100000 },
      { nama: 'Keyboard Replacement', harga: 250000 }
    ],
    biayaJasa: 100000,
    biayaPart: 250000,
    diskon: 0,
    metodeBayar: 'Tunai/Qris',
    diambil: false,
    lunas: false
  },
  {
    kode: 'SRV-20261103',
    nama: 'Budiono S.',
    telepon: '0857-1234-9876',
    kategori: 'Smartphone',
    barang: 'iPhone 13 Pro',
    keluhan: 'Layar pecah dan baterai cepat habis',
    teknisi: 'Andi Wijaya',
    tglMasuk: '04 Nov 2026',
    tglMasukLengkap: '04 November 2026, 09:45 WIB',
    estimasiTgl: 'Minggu, 13 Desember 2026',
    waktuSelesai: '08.00 , 13 Desember 2026',
    durasi: '2 Hari',
    stage: 2,
    statusLabel: 'Pemeriksaan Teknisi',
    catatanTeknisi: 'Penggantian LCD dan baterai original dalam proses pengerjaan.',
    foto: 'assets/images/laptop-detail.png',
    items: [
      { nama: 'Biaya Sparepart (LCD)', harga: 1500000 },
      { nama: 'Biaya Sparepart (Baterai)', harga: 450000 },
      { nama: 'Jasa Servis', harga: 150000 }
    ],
    biayaJasa: 150000,
    biayaPart: 1950000,
    diskon: 0,
    metodeBayar: 'Tunai/Qris',
    diambil: false,
    lunas: false
  },
  {
    kode: 'KSH-8236',
    nama: 'Cassandra',
    telepon: '0821-9876-5432',
    kategori: 'Laptop',
    barang: 'Asus Vivobook',
    keluhan: 'Laptop lag saat membuka banyak aplikasi & keyboard error',
    teknisi: 'Rizky Pratama',
    tglMasuk: '02 Nov 2026',
    tglMasukLengkap: '02 November 2026, 14:10 WIB',
    estimasiTgl: 'Minggu, 13 Desember 2026',
    waktuSelesai: '08.00 , 13 Desember 2026',
    durasi: '2 Hari',
    stage: 5,
    statusLabel: 'Selesai',
    catatanTeknisi: 'Unit sudah dites sudah normal. Laptop tidak lag atau bug ketika mengakses banyak aplikasi. Keyboard sudah normal seperti semula.',
    foto: 'assets/images/laptop-detail.png',
    items: [
      { nama: 'Lensa', harga: 70000 },
      { nama: 'Cover', harga: 65000 },
      { nama: 'Pelayanan', harga: 50000 }
    ],
    biayaJasa: 50000,
    biayaPart: 135000,
    diskon: 7000,
    metodeBayar: 'Tunai/Qris',
    diambil: false,
    lunas: false
  },
  {
    kode: 'TG0-7325',
    nama: 'Taliya Eka',
    telepon: '0813-4567-8910',
    kategori: 'Elektronik Rumah Tangga',
    barang: 'Servis Microwave',
    keluhan: 'Piringan pemanas tidak berputar dan wadah retak',
    teknisi: 'Andi Wijaya',
    tglMasuk: '01 Nov 2026',
    tglMasukLengkap: '01 November 2026, 13:00 WIB',
    estimasiTgl: 'Selasa, 15 Desember 2026',
    waktuSelesai: '10.00 , 15 Desember 2026',
    durasi: '1 Hari',
    stage: 4,
    statusLabel: 'Tunggu Part',
    catatanTeknisi: 'Menunggu komponen wadah kaca pengganti selesai diuji.',
    foto: 'assets/images/laptop-detail.png',
    items: [
      { nama: 'Biaya Jasa servis', harga: 65000 },
      { nama: 'Wadah', harga: 115000 }
    ],
    biayaJasa: 65000,
    biayaPart: 115000,
    diskon: 0,
    metodeBayar: 'Tunai/Qris',
    diambil: false,
    lunas: false
  }
];

function getTickets() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_TICKETS));
    return [...DEFAULT_TICKETS];
  }
  try {
    return JSON.parse(raw);
  } catch {
    return [...DEFAULT_TICKETS];
  }
}

function saveTickets(tickets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

function formatRupiah(num, withSpace = false) {
  const val = Math.max(0, Number(num || 0)).toLocaleString('id-ID');
  return withSpace ? `Rp ${val}` : `Rp${val}`;
}

function calcTotal(ticket) {
  const jasa = Number(ticket.biayaJasa || 0);
  const part = Number(ticket.biayaPart || 0);
  const diskon = Number(ticket.diskon || 0);
  return Math.max(0, jasa + part - diskon);
}

function getTicketLineItems(ticket) {
  if (Array.isArray(ticket.items) && ticket.items.length > 0) {
    return ticket.items;
  }
  const rows = [];
  if (Number(ticket.biayaPart) > 0) {
    rows.push({ nama: 'Biaya Suku Cadang', harga: Number(ticket.biayaPart) });
  }
  rows.push({ nama: 'Jasa Servis', harga: Number(ticket.biayaJasa || 0) });
  return rows;
}

function getStageText(stage, diambil) {
  if (diambil) return 'Selesai & Lunas';
  const map = {
    1: 'Menunggu Perbaikan',
    2: 'Pemeriksaan Teknisi',
    3: 'Sedang Diperbaiki',
    4: 'Tunggu Part / QC',
    5: 'Selesai'
  };
  return map[stage] || 'Sedang Diperbaiki';
}

function renderTimelineHTML(stage, catatan) {
  const steps = [
    { title: 'Barang Diterima', desc: '10.15 - Barang sudah diterima oleh teknisi' },
    { title: 'Pemeriksaan', desc: '11.00 - Teknisi memeriksa kondisi barang' },
    { title: 'Sedang Diperbaiki', desc: catatan || 'Proses perbaikan oleh teknisi' },
    { title: 'Pengecekan Akhir', desc: 'Teknisi memastikan hasil perbaikan' },
    { title: 'Servis Selesai', desc: 'Barang sudah selesai diperbaiki' }
  ];

  const checkIcon = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;

  return steps.map((step, idx) => {
    const stepNum = idx + 1;
    let iconHTML = '<div class="timeline-icon timeline-icon--pending"></div>';
    if (stepNum < stage || (stage === 5 && stepNum === 5)) {
      iconHTML = `<div class="timeline-icon timeline-icon--done">${checkIcon}</div>`;
    } else if (stepNum === stage) {
      iconHTML = '<div class="timeline-icon timeline-icon--active"></div>';
    }
    return `
      <li class="timeline-item">
        ${iconHTML}
        <div class="timeline-content">
          <h4>${step.title}</h4>
          <p>${step.desc}</p>
        </div>
      </li>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const tickets = getTickets();

  // ========================================================================
  // A. ALUR PELANGGAN
  // ========================================================================

  const trackForm = document.getElementById('trackForm');
  if (trackForm) {
    trackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('kodeResiInput');
      const errorAlert = document.getElementById('errorAlert');
      const kode = input.value.trim().toUpperCase();

      const found = tickets.find(t => t.kode.toUpperCase() === kode);
      if (!found) {
        errorAlert.classList.add('show');
        input.focus();
        return;
      }

      errorAlert.classList.remove('show');
      window.location.href = `pelacakan.html?kode=${encodeURIComponent(found.kode)}`;
    });
  }

  const trackKodeEl = document.getElementById('trackKode');
  if (trackKodeEl) {
    const kodeParam = (params.get('kode') || 'ABC-20261103').toUpperCase();
    const ticket = tickets.find(t => t.kode.toUpperCase() === kodeParam) || tickets[0];

    trackKodeEl.textContent = ticket.kode;
    document.getElementById('trackNama').textContent = ticket.nama;
    document.getElementById('trackBarang').textContent = `${ticket.kategori} ${ticket.barang}`;
    document.getElementById('trackTglMasuk').textContent = ticket.tglMasuk;
    document.getElementById('trackEstimasi').textContent = ticket.estimasiTgl;
    document.getElementById('trackDurasi').textContent = ticket.durasi;
    document.getElementById('trackCatatan').textContent = ticket.catatanTeknisi;
    document.getElementById('trackTimeline').innerHTML = renderTimelineHTML(ticket.stage, ticket.catatanTeknisi);

    const btnKeDetail = document.getElementById('btnKeDetail');
    if (btnKeDetail) {
      btnKeDetail.href = `detail-servis.html?kode=${encodeURIComponent(ticket.kode)}`;
    }
  }

  const detKodeEl = document.getElementById('detKode');
  if (detKodeEl) {
    const kodeParam = (params.get('kode') || 'ABC-20261103').toUpperCase();
    const ticket = tickets.find(t => t.kode.toUpperCase() === kodeParam) || tickets[0];
    const total = calcTotal(ticket);

    detKodeEl.textContent = ticket.kode;
    document.getElementById('detChipKategori').textContent = ticket.kategori;
    document.getElementById('detChipStatus').textContent = getStageText(ticket.stage, ticket.diambil);
    document.getElementById('detChipTanggal').textContent = ticket.tglMasuk;
    document.getElementById('detBadge').textContent = ticket.diambil ? 'Selesai' : 'Aktif';
    document.getElementById('detNama').textContent = ticket.nama;
    document.getElementById('detKerusakan').textContent = ticket.keluhan;
    document.getElementById('detTglMasuk').textContent = ticket.tglMasukLengkap;
    document.getElementById('detStatusText').textContent = getStageText(ticket.stage, ticket.diambil);
    document.getElementById('detEstimasi').textContent = `Estimasi: ${ticket.durasi}`;
    document.getElementById('detTimeline').innerHTML = renderTimelineHTML(ticket.stage, ticket.catatanTeknisi);
    document.getElementById('detBiayaJasa').textContent = formatRupiah(ticket.biayaJasa, true);
    document.getElementById('detBiayaPart').textContent = formatRupiah(ticket.biayaPart, true);
    document.getElementById('detBiayaTotal').textContent = formatRupiah(total, true);
    document.getElementById('detStatusBayar').textContent = ticket.lunas ? 'Lunas' : 'Belum Lunas';
  }

  const btnOpenModal = document.getElementById('btnOpenInvoiceModal');
  const invoiceModal = document.getElementById('invoiceModal');
  const btnCancelModal = document.getElementById('btnCancelModal');
  const btnConfirmDownload = document.getElementById('btnConfirmDownload');

  if (btnOpenModal && invoiceModal) {
    btnOpenModal.addEventListener('click', () => invoiceModal.classList.add('open'));
    btnCancelModal.addEventListener('click', () => invoiceModal.classList.remove('open'));
    invoiceModal.addEventListener('click', (e) => {
      if (e.target === invoiceModal) invoiceModal.classList.remove('open');
    });
    btnConfirmDownload.addEventListener('click', () => {
      invoiceModal.classList.remove('open');
      window.print();
    });
  }

  // ========================================================================
  // B. ALUR ADMIN & TEKNISI (10 LAYAR FIGMA)
  // ========================================================================

  // 1. Login Admin / Teknisi (Fija_05_login admin.png)
  const adminLoginForm = document.getElementById('adminLoginForm');
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('username').value.trim();
      const pass = document.getElementById('password').value.trim();
      const loginError = document.getElementById('loginError');

      if (user !== 'admin' || pass !== 'admin123') {
        loginError.textContent = 'Username atau password salah. Gunakan admin / admin123.';
        loginError.classList.add('show');
        return;
      }

      loginError.classList.remove('show');
      window.location.href = 'admin-dashboard.html';
    });

    const forgotBtn = document.getElementById('forgotPassLink');
    if (forgotBtn) {
      forgotBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const loginError = document.getElementById('loginError');
        loginError.style.backgroundColor = 'var(--color-primary-tint)';
        loginError.style.color = 'var(--color-primary)';
        loginError.style.borderColor = 'var(--color-primary-soft)';
        loginError.textContent = 'Akun demo default: Username "admin" | Password "admin123"';
        loginError.classList.add('show');
      });
    }
  }

  // 2. Dashboard Admin (saskia_dasboard admin.png)
  const adminTicketList = document.getElementById('adminTicketList');
  if (adminTicketList) {
    let activeFilter = 'all';
    let searchQuery = '';

    function updateDashboardCards(list) {
      document.getElementById('statTotal').textContent = list.length;
      document.getElementById('statProses').textContent = list.filter(t => !t.diambil && t.stage <= 3).length;
      document.getElementById('statPart').textContent = list.filter(t => !t.diambil && t.stage === 4).length;
      document.getElementById('statSelesai').textContent = list.filter(t => !t.diambil && t.stage === 5).length;

      const featured = list[0];
      const featCard = document.getElementById('featuredTicketCard');
      if (featured && featCard) {
        document.getElementById('featKode').textContent = featured.kode;
        document.getElementById('featStatus').textContent = getStageText(featured.stage, featured.diambil);
        document.getElementById('featBarang').textContent = featured.barang;
        document.getElementById('featNama').textContent = featured.nama.split(' ')[0];
        const featImg = document.getElementById('featImg');
        if (featImg && featured.foto) featImg.src = featured.foto;

        featCard.onclick = () => {
          if (featured.stage === 5) {
            window.location.href = `admin-status-selesai.html?kode=${encodeURIComponent(featured.kode)}`;
          } else {
            window.location.href = `admin-update-status.html?kode=${encodeURIComponent(featured.kode)}`;
          }
        };
      }
    }

    function renderTickets() {
      const currentTickets = getTickets();
      updateDashboardCards(currentTickets);

      const filtered = currentTickets.filter(t => {
        const matchSearch =
          t.kode.toLowerCase().includes(searchQuery) ||
          t.nama.toLowerCase().includes(searchQuery) ||
          t.barang.toLowerCase().includes(searchQuery);

        if (!matchSearch) return false;
        if (activeFilter === 'proses') return !t.diambil && t.stage < 5;
        if (activeFilter === 'selesai') return !t.diambil && t.stage === 5;
        if (activeFilter === 'diambil') return t.diambil;
        return true;
      });

      if (filtered.length === 0) {
        adminTicketList.innerHTML = `
          <div class="card" style="text-align: center; color: var(--color-text-muted);">
            Tidak ada data tiket servis yang sesuai pencarian atau filter.
          </div>
        `;
        return;
      }

      adminTicketList.innerHTML = filtered.map(t => {
        let badgeClass = 'badge-pill--blue';
        let badgeText = getStageText(t.stage, t.diambil);
        if (t.diambil || t.lunas) {
          badgeClass = 'badge-pill--green';
          badgeText = 'Lunas';
        } else if (t.stage === 5) {
          badgeClass = 'badge-pill--green';
          badgeText = 'Selesai';
        }

        const total = calcTotal(t);
        const lineItems = getTicketLineItems(t);
        const breakdownHTML = lineItems.map(item =>
          `<div><span>${item.nama}</span><span>${formatRupiah(item.harga)}</span></div>`
        ).join('');

        const actionRight = t.diambil
          ? `<a href="admin-nota-pesanan.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-primary btn-sm">Lihat Nota</a>`
          : t.stage === 5
            ? `<a href="admin-status-selesai.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-primary btn-sm">Detail Selesai</a>`
            : `<a href="admin-update-status.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-primary btn-sm">Update Status</a>`;

        return `
          <article class="card ticket-list-card">
            <div class="ticket-list-card__header">
              <div>
                <h3 style="font-size: 0.975rem; font-weight: 800;">${t.nama}</h3>
                <p style="font-size: 0.825rem; color: var(--color-text-muted);">${t.barang}</p>
              </div>
              <span class="badge-pill badge-pill--blue">${t.kode}</span>
            </div>

            <div class="ticket-breakdown">
              ${breakdownHTML}
            </div>

            <div class="ticket-total-bar">
              <span class="badge-pill ${badgeClass}">${badgeText}</span>
              <strong>${formatRupiah(total)}</strong>
            </div>

            <div class="ticket-list-card__actions">
              <a href="admin-nota-pesanan.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-outline-primary btn-sm">Nota Pesanan</a>
              ${actionRight}
            </div>
          </article>
        `;
      }).join('');
    }

    document.getElementById('adminSearchInput').addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderTickets();
    });

    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeFilter = tab.dataset.filter;
        renderTickets();
      });
    });

    renderTickets();
  }

  // 3. Pembuatan Tiket Servis Baru (nujma_pembuatan tiket servic.png)
  const createTicketForm = document.getElementById('createTicketForm');
  if (createTicketForm) {
    createTicketForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('custName').value.trim();
      const telepon = document.getElementById('custPhone').value.trim();
      const kategori = document.getElementById('deviceType').value.trim();
      const barang = document.getElementById('deviceName').value.trim();
      const keluhan = document.getElementById('complaint').value.trim();
      const durasi = document.getElementById('estDays').value;
      const estCost = Number(document.getElementById('estCost').value) || 0;
      const createError = document.getElementById('createError');

      if (!nama || !barang || !keluhan) {
        createError.classList.add('show');
        return;
      }

      createError.classList.remove('show');
      const randomNum = Math.floor(100 + Math.random() * 900);
      const newKode = `LDR-20261103-${randomNum}`;

      const newTicket = {
        kode: newKode,
        nama,
        telepon: telepon || '0123-3456-3566',
        kategori: kategori || 'Laptop',
        barang,
        keluhan,
        teknisi: 'Andi Wijaya',
        tglMasuk: '03 Nov 2026',
        tglMasukLengkap: '03 November 2026, 09:00 WIB',
        estimasiTgl: 'Minggu, 13 Desember 2026',
        waktuSelesai: '08.00 , 13 Desember 2026',
        durasi,
        stage: 1,
        statusLabel: 'Menunggu Perbaikan',
        catatanTeknisi: 'Barang sudah diterima oleh admin dan masuk antrean pemeriksaan teknisi.',
        foto: 'assets/images/laptop-detail.png',
        items: [
          { nama: 'Jasa Servis', harga: estCost }
        ],
        biayaJasa: estCost,
        biayaPart: 0,
        diskon: 0,
        metodeBayar: 'Tunai/Qris',
        diambil: false,
        lunas: false
      };

      const updated = [newTicket, ...getTickets()];
      saveTickets(updated);
      window.location.href = `admin-resi-nota.html?kode=${encodeURIComponent(newKode)}`;
    });
  }

  // 4A. Halaman Konfirmasi Kode Resi (nujma_kode resi.png)
  const notaKodeResi = document.getElementById('notaKodeResi');
  if (notaKodeResi) {
    const kodeParam = (params.get('kode') || 'ABC-20261103').toUpperCase();
    const ticket = getTickets().find(t => t.kode.toUpperCase() === kodeParam) || getTickets()[0];

    notaKodeResi.textContent = ticket.kode;
    document.getElementById('notaPelangganTop').textContent = ticket.nama;
    document.getElementById('notaTeleponTop').textContent = ticket.telepon || '-';
    document.getElementById('notaKategoriTop').textContent = ticket.kategori;
    document.getElementById('notaPerangkatTop').textContent = ticket.barang;
    document.getElementById('notaKeluhanTop').textContent = ticket.keluhan;
    document.getElementById('notaStatusTop').textContent = getStageText(ticket.stage, ticket.diambil);

    const btnLihatNota = document.getElementById('btnLihatNota');
    if (btnLihatNota) {
      btnLihatNota.href = `admin-nota-pesanan.html?kode=${encodeURIComponent(ticket.kode)}`;
    }

    const btnCopyResi = document.getElementById('btnCopyResi');
    if (btnCopyResi) {
      btnCopyResi.addEventListener('click', () => {
        navigator.clipboard?.writeText(ticket.kode);
        btnCopyResi.textContent = 'Tersalin!';
        setTimeout(() => { btnCopyResi.textContent = 'Salin'; }, 2000);
      });
    }
  }

  // 4B. Halaman Nota Pesanan (nota.png)
  const npDeviceTitle = document.getElementById('npDeviceTitle');
  if (npDeviceTitle) {
    const kodeParam = (params.get('kode') || 'SRV-20261103').toUpperCase();
    const list = getTickets();
    const ticket = list.find(t => t.kode.toUpperCase() === kodeParam) || list[0];
    const total = calcTotal(ticket);

    npDeviceTitle.textContent = ticket.barang.startsWith('Servis') ? ticket.barang : `Servis ${ticket.barang}`;
    document.getElementById('npCustomerName').textContent = `Pelanggan : ${ticket.nama}`;
    document.getElementById('npTicketCode').textContent = `ID : ${ticket.kode}`;
    document.getElementById('npComplaint').textContent = ticket.keluhan;
    document.getElementById('npTechnician').textContent = ticket.teknisi || 'Andi Wijaya';
    document.getElementById('npDurationPill').textContent = `${ticket.durasi} lagi`;
    document.getElementById('npEstDate').textContent = ticket.estimasiTgl;

    const itemsContainer = document.getElementById('npCostItems');
    if (itemsContainer) {
      const items = getTicketLineItems(ticket);
      let rowsHTML = items.map(it => `
        <div class="kv-row">
          <span class="kv-row__label muted">${it.nama}</span>
          <span class="kv-row__value">${formatRupiah(it.harga)}</span>
        </div>
      `).join('');
      if (Number(ticket.diskon) > 0) {
        rowsHTML += `
          <div class="kv-row">
            <span class="kv-row__label muted">Diskon</span>
            <span class="kv-row__value">-${formatRupiah(ticket.diskon)}</span>
          </div>
        `;
      }
      itemsContainer.innerHTML = rowsHTML;
    }

    document.getElementById('npTotalCost').textContent = formatRupiah(total);

    const btnBackNota = document.getElementById('btnBackNota');
    if (btnBackNota) {
      btnBackNota.href = `admin-dashboard.html`;
    }

    const alertEl = document.getElementById('notaActionAlert');
    const btnContactTech = document.getElementById('btnContactTech');
    if (btnContactTech) {
      btnContactTech.addEventListener('click', () => {
        const msg = `Halo Teknisi (${ticket.teknisi || 'Andi Wijaya'}), mohon info progres servis ${ticket.barang} (${ticket.kode}) atas nama ${ticket.nama}.`;
        navigator.clipboard?.writeText(msg);
        alertEl.textContent = `Pesan konfirmasi ke teknisi (${ticket.teknisi || 'Andi Wijaya'}) berhasil disalin!`;
        alertEl.classList.add('show');
      });
    }

    const btnCancelService = document.getElementById('btnCancelService');
    if (btnCancelService) {
      btnCancelService.addEventListener('click', () => {
        const yakin = confirm(`Batalkan pesanan servis ${ticket.kode} (${ticket.barang})?`);
        if (!yakin) return;
        const sisa = getTickets().filter(t => t.kode !== ticket.kode);
        saveTickets(sisa);
        window.location.href = 'admin-dashboard.html';
      });
    }
  }

  // 5. Halaman Update Status Perbaikan (update Status.png)
  const updateStatusForm = document.getElementById('updateStatusForm');
  if (updateStatusForm) {
    const kodeParam = (params.get('kode') || 'SRV-20261103').toUpperCase();
    const list = getTickets();
    const idx = list.findIndex(t => t.kode.toUpperCase() === kodeParam);
    const ticket = idx !== -1 ? list[idx] : list[0];

    const stageInput = document.getElementById('statusStage');
    const progressBar = document.getElementById('figmaProgressBar');
    const progressFill = document.getElementById('figmaProgressFill');
    const progressText = document.getElementById('progressPercentText');
    const softPill = document.getElementById('updSoftPill');
    const stageButtons = document.querySelectorAll('.stage-option');

    function syncStageUI(stageNum) {
      const s = Math.min(5, Math.max(1, Number(stageNum)));
      const pct = s * 20;
      stageInput.value = String(s);
      progressFill.style.width = `${pct}%`;
      progressBar.setAttribute('aria-valuenow', String(pct));
      progressText.textContent = `${pct}%`;
      softPill.textContent = s === 5 ? 'Selesai' : 'Sedang di kerjakan';

      stageButtons.forEach(btn => {
        btn.classList.toggle('active', Number(btn.dataset.stage) === s);
      });
    }

    function updateProgressFromPointer(clientX) {
      const rect = progressBar.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0.2, (clientX - rect.left) / rect.width));
      const stageFromClick = Math.min(5, Math.max(1, Math.round(ratio * 5)));
      syncStageUI(stageFromClick);
    }

    let isDraggingBar = false;
    progressBar.addEventListener('pointerdown', (e) => {
      isDraggingBar = true;
      progressBar.setPointerCapture(e.pointerId);
      updateProgressFromPointer(e.clientX);
    });
    progressBar.addEventListener('pointermove', (e) => {
      if (isDraggingBar) updateProgressFromPointer(e.clientX);
    });
    progressBar.addEventListener('pointerup', () => {
      isDraggingBar = false;
    });

    document.getElementById('updKode').textContent = ticket.kode;
    document.getElementById('updNama').textContent = ticket.nama;
    document.getElementById('updBarang').textContent = ticket.barang;
    document.getElementById('techNote').value = ticket.catatanTeknisi;
    document.getElementById('feeService').value = ticket.biayaJasa;
    document.getElementById('feePart').value = ticket.biayaPart;
    document.getElementById('feeDiscount').value = ticket.diskon || 0;
    syncStageUI(ticket.stage);

    const photoInput = document.getElementById('photoAttachment');
    const photoFileName = document.getElementById('photoFileName');
    if (photoInput && photoFileName) {
      photoInput.addEventListener('change', () => {
        photoFileName.textContent = photoInput.files[0] ? photoInput.files[0].name : 'Belum ada file dipilih';
      });
    }

    stageButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        syncStageUI(btn.dataset.stage);
      });
    });

    updateStatusForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const stageVal = Number(stageInput.value);
      const noteVal = document.getElementById('techNote').value.trim();
      const jasaVal = Number(document.getElementById('feeService').value) || 0;
      const partVal = Number(document.getElementById('feePart').value) || 0;
      const diskonVal = Number(document.getElementById('feeDiscount').value) || 0;

      ticket.stage = stageVal;
      ticket.statusLabel = getStageText(stageVal, false);
      ticket.catatanTeknisi = noteVal || (stageVal === 5 ? 'Perangkat sudah diperbaiki oleh teknisi. Setelah selesai akan dilakukan pengecekan terakhir.' : 'Proses perbaikan berlangsung.');
      ticket.biayaJasa = jasaVal;
      ticket.biayaPart = partVal;
      ticket.diskon = diskonVal;

      if (idx !== -1) {
        list[idx] = ticket;
        saveTickets(list);
      }

      if (stageVal === 5) {
        window.location.href = `admin-status-selesai.html?kode=${encodeURIComponent(ticket.kode)}`;
        return;
      }

      syncStageUI(stageVal);
      const alertBox = document.getElementById('updateSuccessAlert');
      alertBox.textContent = 'Pembaruan status berhasil disimpan dan dikirim ke pelanggan!';
      alertBox.classList.add('show');
    });
  }

  // 6. Halaman Status Selesai (nazwa_Status selesai.png)
  const doneStatusKode = document.getElementById('doneStatusKode');
  if (doneStatusKode) {
    const kodeParam = (params.get('kode') || 'ABC-20261103').toUpperCase();
    const list = getTickets();
    const ticket = list.find(t => t.kode.toUpperCase() === kodeParam) || list[0];

    document.getElementById('doneStatusSubId').textContent = ticket.kode;
    doneStatusKode.textContent = ticket.kode;
    document.getElementById('doneStatusNama').textContent = ticket.nama;
    document.getElementById('doneStatusTgl').textContent = ticket.tglMasuk;
    document.getElementById('doneStatusNote').textContent = ticket.catatanTeknisi;
    document.getElementById('doneStatusTimeline').innerHTML = renderTimelineHTML(5, ticket.catatanTeknisi);

    const imgEl = document.getElementById('doneStatusImg');
    if (imgEl && ticket.foto) imgEl.src = ticket.foto;

    const btnDetailBiaya = document.getElementById('btnDetailBiaya');
    if (btnDetailBiaya) {
      btnDetailBiaya.href = `admin-nota-pesanan.html?kode=${encodeURIComponent(ticket.kode)}`;
    }

    const btnNotify = document.getElementById('btnSendCustomerNotif');
    if (btnNotify) {
      btnNotify.addEventListener('click', () => {
        const msg = `Halo ${ticket.nama}, servis ${ticket.barang} (${ticket.kode}) telah SELESAI diperbaiki dan siap diambil.`;
        navigator.clipboard?.writeText(msg);
        const alertBox = document.getElementById('statusSelesaiAlert');
        alertBox.textContent = `Notifikasi untuk ${ticket.nama} berhasil disalin & dikirim!`;
        alertBox.classList.add('show');
      });
    }
  }

  // 7. Alur Pelanggan Datang -> Update Diambil/Lunas -> Pesanan Selesai Total
  //    (nazwa_pelanggan datang.png -> saskia_update diambil/lunas.png -> saskia_selesai total.png)
  const checkinListContainer = document.getElementById('checkinListContainer');
  if (checkinListContainer) {
    const viewList = document.getElementById('checkinListView');
    const viewPayment = document.getElementById('checkinPaymentView');
    const viewFinal = document.getElementById('checkinFinalView');
    const headerTitle = document.getElementById('checkinHeaderTitle');
    const headerSub = document.getElementById('checkinHeaderSub');
    const headerWrap = document.getElementById('checkinHeaderWrap');
    const btnBackCheckin = document.getElementById('btnBackCheckin');

    let selectedTicket = null;

    function showListView(filterStr = '') {
      headerWrap.style.display = 'flex';
      headerTitle.textContent = 'Pelanggan Datang';
      headerSub.textContent = 'Pendaftaran & Check-in Pelanggan';
      btnBackCheckin.href = 'admin-dashboard.html';
      btnBackCheckin.onclick = null;

      viewList.style.display = 'block';
      viewPayment.style.display = 'none';
      viewFinal.style.display = 'none';

      const q = filterStr.trim().toLowerCase();
      const all = getTickets();
      const filtered = all.filter(t =>
        !q ||
        t.nama.toLowerCase().includes(q) ||
        t.kode.toLowerCase().includes(q) ||
        (t.telepon && t.telepon.toLowerCase().includes(q))
      );

      if (filtered.length === 0) {
        checkinListContainer.innerHTML = `
          <div class="card" style="text-align:center; color: var(--color-text-muted);">
            Pelanggan tidak ditemukan. Klik <strong>+ Tambah Pelanggan Baru</strong> untuk mendaftarkan.
          </div>
        `;
        return;
      }

      checkinListContainer.innerHTML = filtered.map(t => {
        const total = calcTotal(t);
        const pillClass = t.diambil ? 'badge-pill--green' : 'badge-pill--blue';
        const pillLabel = t.diambil ? 'Selesai & Lunas' : (t.stage === 5 ? 'Siap Diambil' : 'Sedang Menunggu');

        return `
          <article class="card">
            <div class="checkin-card__top">
              <div>
                <div class="checkin-card__name">${t.nama}</div>
                <div class="checkin-card__sub">Pelanggan Terdaftar</div>
              </div>
              <span class="badge-pill ${pillClass}">${pillLabel}</span>
            </div>

            <div class="checkin-card__meta">
              <div>No. Resi : ${t.kode}</div>
              <div>Nomor HP : ${t.telepon || '-'}</div>
              <div>Waktu Selesai : ${t.waktuSelesai || t.estimasiTgl}</div>
            </div>

            <div class="checkin-card__bottom">
              <div>
                <div class="checkin-card__bill-label">Total Tagihan</div>
                <div class="checkin-card__bill-amount">Rp. ${total.toLocaleString('id-ID')}</div>
                <div class="checkin-card__bill-method">Metode : ${t.metodeBayar || 'Tunai/Qris'}</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm btn-proses-checkin" data-kode="${t.kode}" style="width: auto; padding: 0.65rem 1.15rem;">
                Proses Check-in
              </button>
            </div>
          </article>
        `;
      }).join('');

      document.querySelectorAll('.btn-proses-checkin').forEach(btn => {
        btn.addEventListener('click', () => {
          openPaymentView(btn.dataset.kode);
        });
      });
    }

    function openPaymentView(kode) {
      const ticket = getTickets().find(t => t.kode.toUpperCase() === kode.toUpperCase());
      if (!ticket) return;
      selectedTicket = ticket;

      headerWrap.style.display = 'flex';
      headerTitle.textContent = 'Update Status';
      headerSub.textContent = 'Pesanan siap diambil';
      btnBackCheckin.href = '#list';
      btnBackCheckin.onclick = (e) => {
        e.preventDefault();
        showListView(document.getElementById('checkinSearchInput').value);
      };

      viewList.style.display = 'none';
      viewPayment.style.display = 'block';
      viewFinal.style.display = 'none';

      document.getElementById('payTitleKode').textContent = `Ringkasan Pesanan ${ticket.kode}`;
      document.getElementById('payNama').textContent = ticket.nama;
      document.getElementById('payBarang').textContent = ticket.barang;
      document.getElementById('payStatus').textContent = ticket.diambil ? 'Selesai & Lunas' : 'Selesai';
      document.getElementById('payCatatan').textContent = ticket.catatanTeknisi;

      const items = getTicketLineItems(ticket);
      let rowsHTML = items.map(it => `
        <div class="kv-row">
          <span class="kv-row__label muted">${it.nama}</span>
          <span class="kv-row__value">${formatRupiah(it.harga)}</span>
        </div>
      `).join('');
      if (Number(ticket.diskon) > 0) {
        rowsHTML += `
          <div class="kv-row">
            <span class="kv-row__label muted">Diskon</span>
            <span class="kv-row__value">${formatRupiah(ticket.diskon)}</span>
          </div>
        `;
      }
      document.getElementById('payCostRows').innerHTML = rowsHTML;
      document.getElementById('payTotalCost').textContent = formatRupiah(calcTotal(ticket));

      const chkLunas = document.getElementById('chkLunas');
      const chkBelum = document.getElementById('chkBelumLunas');
      chkLunas.checked = true;
      chkBelum.checked = false;
    }

    function openFinalCompletedView(ticket) {
      headerWrap.style.display = 'none';
      viewList.style.display = 'none';
      viewPayment.style.display = 'none';
      viewFinal.style.display = 'block';

      const finalImg = document.getElementById('finalDeviceImg');
      if (finalImg && ticket.foto) finalImg.src = ticket.foto;

      document.getElementById('finalNoPesanan').textContent = ticket.kode;
      document.getElementById('finalPelanggan').textContent = ticket.nama;
      document.getElementById('finalUnit').textContent = ticket.barang;

      const items = getTicketLineItems(ticket);
      let rowsHTML = items.map(it => `
        <div class="kv-row">
          <span class="kv-row__label muted">${it.nama}</span>
          <span class="kv-row__value">${formatRupiah(it.harga)}</span>
        </div>
      `).join('');
      if (Number(ticket.diskon) > 0) {
        rowsHTML += `
          <div class="kv-row">
            <span class="kv-row__label muted">Diskon</span>
            <span class="kv-row__value">${formatRupiah(ticket.diskon)}</span>
          </div>
        `;
      }
      document.getElementById('finalCostRows').innerHTML = rowsHTML;
      document.getElementById('finalDiskonBox').textContent = formatRupiah(ticket.diskon || 0);
      document.getElementById('finalTotalBox').textContent = formatRupiah(calcTotal(ticket));
    }

    // Mutually exclusive checkboxes for Lunas / Belum Lunas
    const chkLunas = document.getElementById('chkLunas');
    const chkBelum = document.getElementById('chkBelumLunas');
    chkLunas.addEventListener('change', () => {
      if (chkLunas.checked) chkBelum.checked = false;
      else chkLunas.checked = true;
    });
    chkBelum.addEventListener('change', () => {
      if (chkBelum.checked) chkLunas.checked = false;
      else chkBelum.checked = true;
    });

    document.getElementById('checkinSearchInput').addEventListener('input', (e) => {
      showListView(e.target.value);
    });

    document.getElementById('confirmPickupForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!selectedTicket) return;
      const isLunas = chkLunas.checked;

      const list = getTickets();
      const idx = list.findIndex(t => t.kode === selectedTicket.kode);
      if (idx !== -1) {
        list[idx].stage = 5;
        list[idx].diambil = true;
        list[idx].lunas = isLunas;
        list[idx].statusLabel = isLunas ? 'Selesai' : 'Diambil (Belum Lunas)';
        saveTickets(list);
        openFinalCompletedView(list[idx]);
      }
    });

    const kodeParam = params.get('kode');
    if (kodeParam) {
      openPaymentView(kodeParam);
    } else {
      showListView();
    }
  }
});
