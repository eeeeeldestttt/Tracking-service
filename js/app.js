/* ==========================================================================
   STATE & INTERAKSI TERINTEGRASI (PELANGGAN + ADMIN / TEKNISI)
   Data tiket disimpan di localStorage agar tiket baru dari Admin langsung bisa
   dilacak di halaman Pelanggan secara real-time!
   ========================================================================== */

const STORAGE_KEY = 'tracking_service_tickets_v1';

const DEFAULT_TICKETS = [
  {
    kode: 'ABC-20261103',
    nama: 'Budiono siregar',
    telepon: '081234567890',
    kategori: 'Laptop',
    barang: 'Laptop KHMG',
    keluhan: 'Komponen kotor dan pasta kering',
    tglMasuk: '03 nov 2026',
    tglMasukLengkap: '03 November 2026, 11:20 WIB',
    estimasiTgl: '06 nov 2026',
    durasi: '3 Hari',
    stage: 3, // 1: Diterima, 2: Pemeriksaan, 3: Diperbaiki, 4: QC, 5: Selesai
    statusLabel: 'Sedang Diperbaiki',
    catatanTeknisi: 'Perangkat sedang dalam proses pemeriksaan dan perbaikan oleh teknisi',
    biayaJasa: 100000,
    biayaPart: 30000,
    diambil: false,
    lunas: false
  },
  {
    kode: 'SRV-20261104',
    nama: 'Siti Aminah',
    telepon: '085712349876',
    kategori: 'Smartphone',
    barang: 'Samsung Galaxy A54',
    keluhan: 'Ganti baterai dan konektor charger',
    tglMasuk: '04 nov 2026',
    tglMasukLengkap: '04 November 2026, 09:45 WIB',
    estimasiTgl: '05 nov 2026',
    durasi: '1 Hari',
    stage: 5,
    statusLabel: 'Servis Selesai',
    catatanTeknisi: 'Baterai baru terpasang dan pengujian pengisian daya normal. Barang siap diambil.',
    biayaJasa: 75000,
    biayaPart: 175000,
    diambil: false,
    lunas: false
  },
  {
    kode: 'SRV-20261101',
    nama: 'Ahmad Fauzi',
    telepon: '082198765432',
    kategori: 'PC Desktop',
    barang: 'PC Rakitan Core i5',
    keluhan: 'Install ulang Windows & pembersihan debu',
    tglMasuk: '01 nov 2026',
    tglMasukLengkap: '01 November 2026, 14:10 WIB',
    estimasiTgl: '02 nov 2026',
    durasi: '1 Hari',
    stage: 5,
    statusLabel: 'Diambil & Lunas',
    catatanTeknisi: 'Sistem operasi terpasang lancar dan suhu stabil.',
    biayaJasa: 120000,
    biayaPart: 0,
    diambil: true,
    lunas: true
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

function formatRupiah(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function getStageText(stage, diambil) {
  if (diambil) return 'Diambil & Lunas';
  const map = {
    1: 'Barang Diterima',
    2: 'Pemeriksaan Teknisi',
    3: 'Sedang Diperbaiki',
    4: 'Pengecekan Akhir (QC)',
    5: 'Servis Selesai'
  };
  return map[stage] || 'Sedang Diperbaiki';
}

function renderTimelineHTML(stage, catatan) {
  const steps = [
    { title: 'Barang Diterima', desc: 'Barang sudah diterima oleh teknisi' },
    { title: 'Pemeriksaan', desc: 'Teknisi memeriksa kondisi kerusakan barang' },
    { title: 'Sedang Diperbaiki', desc: catatan || 'Proses perbaikan oleh teknisi' },
    { title: 'Pengecekan Akhir (QC)', desc: 'Teknisi memastikan kualitas hasil perbaikan' },
    { title: 'Servis Selesai', desc: 'Barang sudah selesai diperbaiki dan siap diambil' }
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

  // 1. Dashboard Pelanggan: Cari Kode Resi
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

  // 2. Halaman Pelacakan Service
  const trackKodeEl = document.getElementById('trackKode');
  if (trackKodeEl) {
    const kodeParam = (params.get('kode') || 'ABC-20261103').toUpperCase();
    const ticket = tickets.find(t => t.kode.toUpperCase() === kodeParam) || tickets[0];

    trackKodeEl.textContent = ticket.kode;
    document.getElementById('trackNama').textContent = ticket.nama;
    document.getElementById('trackBarang').textContent = ticket.barang;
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

  // 3. Halaman Detail Service & Modal Invoice
  const detKodeEl = document.getElementById('detKode');
  if (detKodeEl) {
    const kodeParam = (params.get('kode') || 'ABC-20261103').toUpperCase();
    const ticket = tickets.find(t => t.kode.toUpperCase() === kodeParam) || tickets[0];
    const total = Number(ticket.biayaJasa) + Number(ticket.biayaPart);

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
    document.getElementById('detBiayaJasa').textContent = formatRupiah(ticket.biayaJasa);
    document.getElementById('detBiayaPart').textContent = formatRupiah(ticket.biayaPart);
    document.getElementById('detBiayaTotal').textContent = formatRupiah(total);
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
  // B. ALUR ADMIN & TEKNISI
  // ========================================================================

  // 4. Login Admin / Teknisi
  const adminLoginForm = document.getElementById('adminLoginForm');
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('username').value.trim();
      const pass = document.getElementById('password').value.trim();
      const loginError = document.getElementById('loginError');

      if (user !== 'admin' || pass !== 'admin123') {
        loginError.classList.add('show');
        return;
      }

      loginError.classList.remove('show');
      window.location.href = 'admin-dashboard.html';
    });
  }

  // 5. Dashboard Admin: Statistik, Filter & Daftar Tiket
  const adminTicketList = document.getElementById('adminTicketList');
  if (adminTicketList) {
    let activeFilter = 'all';
    let searchQuery = '';

    function updateStats(list) {
      document.getElementById('statTotal').textContent = list.length;
      document.getElementById('statProses').textContent = list.filter(t => !t.diambil && t.stage < 5).length;
      document.getElementById('statSelesai').textContent = list.filter(t => !t.diambil && t.stage === 5).length;
      document.getElementById('statDiambil').textContent = list.filter(t => t.diambil).length;
    }

    function renderTickets() {
      const currentTickets = getTickets();
      updateStats(currentTickets);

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
            Tidak ada data tiket servis yang sesuai filter.
          </div>
        `;
        return;
      }

      adminTicketList.innerHTML = filtered.map(t => {
        let badgeClass = 'badge-pill--blue';
        let badgeText = getStageText(t.stage, t.diambil);
        if (t.diambil) {
          badgeClass = 'badge-pill--gray';
        } else if (t.stage === 5) {
          badgeClass = 'badge-pill--green';
        }

        const actionRight = t.diambil
          ? `<a href="admin-resi-nota.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-outline-dark btn-sm">Lihat Nota</a>`
          : t.stage === 5
            ? `<a href="admin-pengambilan.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-success btn-sm">Serahkan Barang</a>`
            : `<a href="admin-update-status.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-primary btn-sm">Update Status</a>`;

        return `
          <article class="card ticket-list-card">
            <div class="ticket-list-card__header">
              <span class="ticket-code">${t.kode}</span>
              <span class="badge-pill ${badgeClass}">${badgeText}</span>
            </div>
            <div class="ticket-list-card__body">
              <h3>${t.nama} — ${t.barang}</h3>
              <p>Keluhan: ${t.keluhan}</p>
              <p style="margin-top: 0.25rem;">Masuk: ${t.tglMasuk} • Total: <strong>${formatRupiah(Number(t.biayaJasa) + Number(t.biayaPart))}</strong></p>
            </div>
            <div class="ticket-list-card__actions">
              <a href="admin-resi-nota.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-outline-primary btn-sm">Kode Resi &amp; Nota</a>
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

  // 6. Pembuatan Tiket Servis Baru -> Generate Kode Resi & Nota
  const createTicketForm = document.getElementById('createTicketForm');
  if (createTicketForm) {
    createTicketForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('custName').value.trim();
      const telepon = document.getElementById('custPhone').value.trim();
      const kategori = document.getElementById('deviceType').value;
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
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const newKode = `SRV-2026${randomNum}`;

      const newTicket = {
        kode: newKode,
        nama,
        telepon: telepon || '-',
        kategori,
        barang,
        keluhan,
        tglMasuk: '10 des 2026',
        tglMasukLengkap: '10 Desember 2026, 13:30 WIB',
        estimasiTgl: '13 des 2026',
        durasi,
        stage: 1,
        statusLabel: 'Barang Diterima',
        catatanTeknisi: 'Barang sudah diterima oleh admin dan masuk antrean pemeriksaan teknisi.',
        biayaJasa: estCost,
        biayaPart: 0,
        diambil: false,
        lunas: false
      };

      const updated = [newTicket, ...getTickets()];
      saveTickets(updated);
      window.location.href = `admin-resi-nota.html?kode=${encodeURIComponent(newKode)}`;
    });
  }

  // 7. Halaman Kode Resi & Nota
  const notaKodeResi = document.getElementById('notaKodeResi');
  if (notaKodeResi) {
    const kodeParam = (params.get('kode') || 'ABC-20261103').toUpperCase();
    const ticket = getTickets().find(t => t.kode.toUpperCase() === kodeParam) || getTickets()[0];
    const total = Number(ticket.biayaJasa) + Number(ticket.biayaPart);

    notaKodeResi.textContent = ticket.kode;
    document.getElementById('notaNoResi').textContent = ticket.kode;
    document.getElementById('notaTglMasuk').textContent = ticket.tglMasuk;
    document.getElementById('notaPelanggan').textContent = ticket.nama;
    document.getElementById('notaPerangkat').textContent = ticket.barang;
    document.getElementById('notaKeluhan').textContent = ticket.keluhan;
    document.getElementById('notaEstimasi').textContent = ticket.durasi;
    document.getElementById('notaBiaya').textContent = formatRupiah(total);

    const btnCopyResi = document.getElementById('btnCopyResi');
    if (btnCopyResi) {
      btnCopyResi.addEventListener('click', () => {
        navigator.clipboard?.writeText(ticket.kode);
        btnCopyResi.textContent = 'Kode Tersalin!';
        setTimeout(() => { btnCopyResi.textContent = 'Salin Kode Resi'; }, 2000);
      });
    }
  }

  // 8. Halaman Update Status Perbaikan (Alur 2 Admin/Teknisi)
  const updateStatusForm = document.getElementById('updateStatusForm');
  if (updateStatusForm) {
    const kodeParam = (params.get('kode') || 'ABC-20261103').toUpperCase();
    const list = getTickets();
    const idx = list.findIndex(t => t.kode.toUpperCase() === kodeParam);
    const ticket = idx !== -1 ? list[idx] : list[0];

    document.getElementById('updKode').textContent = ticket.kode;
    document.getElementById('updCurrentBadge').textContent = getStageText(ticket.stage, ticket.diambil);
    document.getElementById('updNama').textContent = ticket.nama;
    document.getElementById('updBarang').textContent = ticket.barang;
    document.getElementById('updKeluhan').textContent = ticket.keluhan;
    document.getElementById('statusStage').value = String(ticket.stage);
    document.getElementById('techNote').value = ticket.catatanTeknisi;
    document.getElementById('feeService').value = ticket.biayaJasa;
    document.getElementById('feePart').value = ticket.biayaPart;

    function applyStatusUpdate(forceFinish = false) {
      const stageVal = forceFinish ? 5 : Number(document.getElementById('statusStage').value);
      const noteVal = document.getElementById('techNote').value.trim();
      const jasaVal = Number(document.getElementById('feeService').value) || 0;
      const partVal = Number(document.getElementById('feePart').value) || 0;

      ticket.stage = stageVal;
      ticket.statusLabel = getStageText(stageVal, false);
      ticket.catatanTeknisi = noteVal || (stageVal === 5 ? 'Perbaikan selesai, barang siap diambil.' : 'Proses perbaikan berlangsung.');
      ticket.biayaJasa = jasaVal;
      ticket.biayaPart = partVal;

      if (idx !== -1) {
        list[idx] = ticket;
        saveTickets(list);
      }

      document.getElementById('statusStage').value = String(stageVal);
      document.getElementById('updCurrentBadge').textContent = ticket.statusLabel;
      const alertBox = document.getElementById('updateSuccessAlert');
      alertBox.textContent = forceFinish
        ? 'Status ditandai SELESAI! Barang siap diambil oleh pelanggan.'
        : 'Progres perbaikan dan catatan teknisi berhasil disimpan!';
      alertBox.classList.add('show');
    }

    updateStatusForm.addEventListener('submit', (e) => {
      e.preventDefault();
      applyStatusUpdate(false);
    });

    document.getElementById('btnMarkFinished').addEventListener('click', () => {
      applyStatusUpdate(true);
    });
  }

  // 9. Halaman Pengambilan Barang & Pembayaran (Alur 3 Admin/Teknisi)
  const pickupSearchForm = document.getElementById('pickupSearchForm');
  if (pickupSearchForm) {
    let activeTicket = null;

    function loadPickupTicket(kodeStr) {
      const list = getTickets();
      const found = list.find(t => t.kode.toUpperCase() === kodeStr.toUpperCase());
      const errEl = document.getElementById('pickupError');

      if (!found) {
        errEl.classList.add('show');
        return;
      }

      errEl.classList.remove('show');
      activeTicket = found;
      const total = Number(found.biayaJasa) + Number(found.biayaPart);

      document.getElementById('pkKode').textContent = found.kode;
      document.getElementById('pkNama').textContent = found.nama;
      document.getElementById('pkBarang').textContent = found.barang;
      document.getElementById('pkKeluhan').textContent = found.keluhan;
      document.getElementById('pkTotal').textContent = formatRupiah(total);

      const badge = document.getElementById('pkStatusBadge');
      if (found.diambil) {
        badge.className = 'badge-pill badge-pill--gray';
        badge.textContent = 'Sudah Diambil & Lunas';
      } else if (found.stage === 5) {
        badge.className = 'badge-pill badge-pill--green';
        badge.textContent = 'Selesai - Siap Diambil';
      } else {
        badge.className = 'badge-pill badge-pill--amber';
        badge.textContent = getStageText(found.stage, false);
      }

      document.getElementById('btnViewNotaPickup').href = `admin-resi-nota.html?kode=${encodeURIComponent(found.kode)}`;
      document.getElementById('pickupSuccessAlert').classList.remove('show');
    }

    const initKode = params.get('kode') || 'SRV-20261104';
    document.getElementById('pickupKodeInput').value = initKode;
    loadPickupTicket(initKode);

    pickupSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('pickupKodeInput').value.trim();
      if (val) loadPickupTicket(val);
    });

    document.getElementById('confirmPickupForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!activeTicket) return;

      const list = getTickets();
      const idx = list.findIndex(t => t.kode === activeTicket.kode);
      if (idx !== -1) {
        list[idx].stage = 5;
        list[idx].diambil = true;
        list[idx].lunas = true;
        list[idx].statusLabel = 'Diambil & Lunas';
        saveTickets(list);
        loadPickupTicket(activeTicket.kode);
        document.getElementById('pickupSuccessAlert').classList.add('show');
      }
    });
  }
});
