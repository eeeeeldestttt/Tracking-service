/* ==========================================================================
   STATE & INTERAKSI TERINTEGRASI (PELANGGAN + ADMIN / TEKNISI)
   Data tiket disimpan di localStorage agar tiket baru dari Admin langsung bisa
   dilacak di halaman Pelanggan secara real-time.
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
    teknisi: 'Andi Wijaya',
    tglMasuk: '03 nov 2026',
    tglMasukLengkap: '03 November 2026, 11:20 WIB',
    estimasiTgl: 'Minggu, 13 Desember 2026',
    durasi: '3 Hari',
    stage: 3, // 1: Diterima, 2: Pemeriksaan, 3: Diperbaiki, 4: QC, 5: Selesai
    statusLabel: 'Sedang Diperbaiki',
    catatanTeknisi: 'Perangkat sedang dalam proses pemeriksaan dan perbaikan oleh teknisi',
    biayaJasa: 100000,
    biayaPart: 30000,
    diskon: 0,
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
    teknisi: 'Andi Wijaya',
    tglMasuk: '04 nov 2026',
    tglMasukLengkap: '04 November 2026, 09:45 WIB',
    estimasiTgl: 'Senin, 14 Desember 2026',
    durasi: '1 Hari',
    stage: 5,
    statusLabel: 'Servis Selesai',
    catatanTeknisi: 'Baterai baru terpasang dan pengujian pengisian daya normal. Barang siap diambil.',
    biayaJasa: 75000,
    biayaPart: 175000,
    diskon: 10000,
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
    teknisi: 'Rizky Pratama',
    tglMasuk: '01 nov 2026',
    tglMasukLengkap: '01 November 2026, 14:10 WIB',
    estimasiTgl: 'Selasa, 15 Desember 2026',
    durasi: '1 Hari',
    stage: 5,
    statusLabel: 'Diambil & Lunas',
    catatanTeknisi: 'Sistem operasi terpasang lancar dan suhu stabil.',
    biayaJasa: 120000,
    biayaPart: 0,
    diskon: 0,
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
  return 'Rp ' + Math.max(0, Number(num || 0)).toLocaleString('id-ID');
}

function calcTotal(ticket) {
  const jasa = Number(ticket.biayaJasa || 0);
  const part = Number(ticket.biayaPart || 0);
  const diskon = Number(ticket.diskon || 0);
  return Math.max(0, jasa + part - diskon);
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

  // 1. Login Admin / Teknisi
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
  }

  // 2. Dashboard Admin: Sorotan, Statistik 2x2, Filter & Daftar Transaksi
  const adminTicketList = document.getElementById('adminTicketList');
  if (adminTicketList) {
    let activeFilter = 'all';
    let searchQuery = '';

    function updateDashboardCards(list) {
      document.getElementById('statTotal').textContent = list.length;
      document.getElementById('statProses').textContent = list.filter(t => !t.diambil && t.stage <= 3).length;
      document.getElementById('statPart').textContent = list.filter(t => !t.diambil && t.stage === 4).length;
      document.getElementById('statSelesai').textContent = list.filter(t => !t.diambil && t.stage === 5).length;

      const featured = list.find(t => !t.diambil) || list[0];
      const featCard = document.getElementById('featuredTicketCard');
      if (featured && featCard) {
        document.getElementById('featKode').textContent = featured.kode;
        document.getElementById('featStatus').textContent = getStageText(featured.stage, featured.diambil);
        document.getElementById('featBarang').textContent = featured.barang;
        document.getElementById('featNama').textContent = featured.nama;
        featCard.onclick = () => {
          window.location.href = `admin-update-status.html?kode=${encodeURIComponent(featured.kode)}`;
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
          badgeClass = 'badge-pill--amber';
          badgeText = 'Siap Diambil';
        }

        const total = calcTotal(t);
        const actionRight = t.diambil
          ? `<a href="admin-nota-pesanan.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-primary btn-sm">Cetak Nota</a>`
          : t.stage === 5
            ? `<a href="admin-pengambilan.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-success btn-sm">Serahkan &amp; Lunas</a>`
            : `<a href="admin-update-status.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-primary btn-sm">Update Status</a>`;

        return `
          <article class="card ticket-list-card">
            <div class="ticket-list-card__header">
              <div>
                <h3 style="font-size: 0.95rem; font-weight: 800;">${t.nama}</h3>
                <p style="font-size: 0.8rem; color: var(--color-text-muted);">${t.barang} • ${t.keluhan}</p>
              </div>
              <span class="badge-pill badge-pill--blue">${t.kode}</span>
            </div>

            <div class="ticket-breakdown">
              <div><span>Biaya Jasa servis</span><span>${formatRupiah(t.biayaJasa)}</span></div>
              <div><span>Suku Cadang</span><span>${formatRupiah(t.biayaPart)}</span></div>
              <div><span>Diskon</span><span>${formatRupiah(t.diskon || 0)}</span></div>
            </div>

            <div class="ticket-total-bar">
              <span class="badge-pill ${badgeClass}">${badgeText}</span>
              <strong>${formatRupiah(total)}</strong>
            </div>

            <div class="ticket-list-card__actions">
              <a href="admin-nota-pesanan.html?kode=${encodeURIComponent(t.kode)}" class="btn btn-outline-primary btn-sm">Lihat Nota</a>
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

  // 3. Pembuatan Tiket Servis Baru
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
      const randomNum = Math.floor(100 + Math.random() * 900);
      const newKode = `LDR-20261211-${randomNum}`;

      const newTicket = {
        kode: newKode,
        nama,
        telepon: telepon || '-',
        kategori,
        barang,
        keluhan,
        teknisi: 'Andi Wijaya',
        tglMasuk: '11 des 2026',
        tglMasukLengkap: '11 Desember 2026, 09:00 WIB',
        estimasiTgl: 'Minggu, 13 Desember 2026',
        durasi,
        stage: 1,
        statusLabel: 'Menunggu Perbaikan',
        catatanTeknisi: 'Barang sudah diterima oleh admin dan masuk antrean pemeriksaan teknisi.',
        biayaJasa: estCost,
        biayaPart: 0,
        diskon: 0,
        diambil: false,
        lunas: false
      };

      const updated = [newTicket, ...getTickets()];
      saveTickets(updated);
      window.location.href = `admin-resi-nota.html?kode=${encodeURIComponent(newKode)}`;
    });
  }

  // 4A. Halaman Konfirmasi Kode Resi (admin-resi-nota.html)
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

  // 4B. Halaman Nota Pesanan (admin-nota-pesanan.html)
  const npDeviceTitle = document.getElementById('npDeviceTitle');
  if (npDeviceTitle) {
    const kodeParam = (params.get('kode') || 'ABC-20261103').toUpperCase();
    const list = getTickets();
    const ticket = list.find(t => t.kode.toUpperCase() === kodeParam) || list[0];
    const total = calcTotal(ticket);

    npDeviceTitle.textContent = `Servis ${ticket.barang}`;
    document.getElementById('npCustomerName').textContent = `Pelanggan : ${ticket.nama}`;
    document.getElementById('npTicketCode').textContent = `ID : ${ticket.kode}`;
    document.getElementById('npComplaint').textContent = ticket.keluhan;
    document.getElementById('npTechnician').textContent = ticket.teknisi || 'Andi Wijaya';
    document.getElementById('npDurationPill').textContent = `${ticket.durasi} lagi`;
    document.getElementById('npEstDate').textContent = ticket.estimasiTgl;
    document.getElementById('npPartCost').textContent = formatRupiah(ticket.biayaPart);
    document.getElementById('npServiceCost').textContent = formatRupiah(ticket.biayaJasa);
    document.getElementById('npDiscountCost').textContent = formatRupiah(ticket.diskon || 0);
    document.getElementById('npTotalCost').textContent = formatRupiah(total);

    const btnBackNota = document.getElementById('btnBackNota');
    if (btnBackNota) {
      btnBackNota.href = `admin-resi-nota.html?kode=${encodeURIComponent(ticket.kode)}`;
    }

    const alertEl = document.getElementById('notaActionAlert');
    const btnContactTech = document.getElementById('btnContactTech');
    if (btnContactTech) {
      btnContactTech.addEventListener('click', () => {
        const msg = `Halo Teknisi, mohon info progres servis ${ticket.barang} (${ticket.kode}) atas nama ${ticket.nama}.`;
        navigator.clipboard?.writeText(msg);
        alertEl.textContent = 'Pesan konfirmasi ke teknisi (Andi Wijaya) berhasil disalin!';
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

  // 5. Halaman Update Status Perbaikan (Progress Bar Kapsul ala Figma + Tahapan)
  const updateStatusForm = document.getElementById('updateStatusForm');
  if (updateStatusForm) {
    const kodeParam = (params.get('kode') || 'ABC-20261103').toUpperCase();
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
      softPill.textContent = s === 5 ? 'Selesai' : 'Sedang dikerjakan';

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
    document.getElementById('updCurrentBadge').textContent = getStageText(ticket.stage, ticket.diambil);
    document.getElementById('updNama').textContent = ticket.nama;
    document.getElementById('updBarang').textContent = ticket.barang;
    document.getElementById('updKeluhan').textContent = ticket.keluhan;
    document.getElementById('techNote').value = ticket.catatanTeknisi;
    document.getElementById('feeService').value = ticket.biayaJasa;
    document.getElementById('feePart').value = ticket.biayaPart;
    document.getElementById('feeDiscount').value = ticket.diskon || 0;
    syncStageUI(ticket.stage);

    stageButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        syncStageUI(btn.dataset.stage);
      });
    });

    function applyStatusUpdate(forceFinish = false) {
      const stageVal = forceFinish ? 5 : Number(stageInput.value);
      const noteVal = document.getElementById('techNote').value.trim();
      const jasaVal = Number(document.getElementById('feeService').value) || 0;
      const partVal = Number(document.getElementById('feePart').value) || 0;
      const diskonVal = Number(document.getElementById('feeDiscount').value) || 0;

      ticket.stage = stageVal;
      ticket.statusLabel = getStageText(stageVal, false);
      ticket.catatanTeknisi = noteVal || (stageVal === 5 ? 'Perbaikan selesai, barang siap diambil.' : 'Proses perbaikan berlangsung.');
      ticket.biayaJasa = jasaVal;
      ticket.biayaPart = partVal;
      ticket.diskon = diskonVal;

      if (idx !== -1) {
        list[idx] = ticket;
        saveTickets(list);
      }

      syncStageUI(stageVal);
      document.getElementById('updCurrentBadge').textContent = ticket.statusLabel;

      const alertBox = document.getElementById('updateSuccessAlert');
      alertBox.textContent = forceFinish
        ? 'Status dikonfirmasi SELESAI (100%)! Barang siap diambil pelanggan.'
        : 'Perubahan progres dan catatan servis berhasil disimpan!';
      alertBox.classList.add('show');
    }

    updateStatusForm.addEventListener('submit', (e) => {
      e.preventDefault();
      applyStatusUpdate(false);
    });

    document.getElementById('btnMarkFinished').addEventListener('click', () => {
      applyStatusUpdate(true);
    });

    document.getElementById('btnNotifyCustomer').addEventListener('click', () => {
      const pesan = `Halo ${ticket.nama}, status servis ${ticket.barang} (${ticket.kode}) saat ini: ${getStageText(ticket.stage, ticket.diambil)}. Catatan: ${ticket.catatanTeknisi}`;
      navigator.clipboard?.writeText(pesan);
      const alertBox = document.getElementById('updateSuccessAlert');
      alertBox.textContent = 'Pesan notifikasi pelanggan berhasil disalin ke clipboard!';
      alertBox.classList.add('show');
    });
  }

  // 6. Halaman Pelanggan Datang, Pelunasan & Konfirmasi "Pesanan Selesai!"
  const pickupSearchForm = document.getElementById('pickupSearchForm');
  if (pickupSearchForm) {
    let activeTicket = null;

    function loadPickupTicket(queryStr) {
      const q = queryStr.trim().toLowerCase();
      const list = getTickets();
      const found = list.find(t =>
        t.kode.toLowerCase() === q ||
        t.nama.toLowerCase().includes(q) ||
        (t.telepon && t.telepon.toLowerCase().includes(q))
      );
      const errEl = document.getElementById('pickupError');

      if (!found) {
        errEl.classList.add('show');
        return;
      }

      errEl.classList.remove('show');
      activeTicket = found;
      const total = calcTotal(found);

      document.getElementById('pkKode').textContent = found.kode;
      document.getElementById('pkNama').textContent = found.nama;
      document.getElementById('pkTelepon').textContent = found.telepon || '-';
      document.getElementById('pkBarang').textContent = found.barang;
      document.getElementById('pkStatusText').textContent = getStageText(found.stage, found.diambil);
      document.getElementById('pkCatatan').textContent = found.catatanTeknisi;
      document.getElementById('pkBiayaJasa').textContent = formatRupiah(found.biayaJasa);
      document.getElementById('pkBiayaPart').textContent = formatRupiah(found.biayaPart);
      document.getElementById('pkDiskon').textContent = formatRupiah(found.diskon || 0);
      document.getElementById('pkTotal').textContent = formatRupiah(total);

      const badge = document.getElementById('pkStatusBadge');
      if (found.diambil) {
        badge.className = 'badge-pill badge-pill--green';
        badge.textContent = 'Sudah Diambil & Lunas';
      } else if (found.stage === 5) {
        badge.className = 'badge-pill badge-pill--green';
        badge.textContent = 'Selesai - Siap Diambil';
      } else {
        badge.className = 'badge-pill badge-pill--amber';
        badge.textContent = getStageText(found.stage, false);
      }

      document.getElementById('btnViewNotaPickup').href = `admin-nota-pesanan.html?kode=${encodeURIComponent(found.kode)}`;
      document.getElementById('pickupMainView').style.display = 'block';
      document.getElementById('pickupCompletedView').style.display = 'none';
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

      const isLunas = document.getElementById('radioLunas').checked;
      const list = getTickets();
      const idx = list.findIndex(t => t.kode === activeTicket.kode);

      if (idx !== -1) {
        list[idx].stage = 5;
        list[idx].diambil = true;
        list[idx].lunas = isLunas;
        list[idx].statusLabel = isLunas ? 'Diambil & Lunas' : 'Diambil (Belum Lunas)';
        saveTickets(list);

        const updated = list[idx];
        document.getElementById('doneKode').textContent = updated.kode;
        document.getElementById('doneNama').textContent = updated.nama;
        document.getElementById('doneBarang').textContent = updated.barang;
        document.getElementById('doneJasa').textContent = formatRupiah(updated.biayaJasa);
        document.getElementById('donePart').textContent = formatRupiah(updated.biayaPart);
        document.getElementById('doneDiskon').textContent = formatRupiah(updated.diskon || 0);
        document.getElementById('doneTotal').textContent = formatRupiah(calcTotal(updated));
        document.getElementById('btnDoneNota').href = `admin-nota-pesanan.html?kode=${encodeURIComponent(updated.kode)}`;

        document.getElementById('pickupSearchSection').style.display = 'none';
        document.getElementById('pickupMainView').style.display = 'none';
        document.getElementById('pickupCompletedView').style.display = 'block';
        document.getElementById('pickupSubtitle').textContent = 'Transaksi selesai & tercatat ke riwayat';
      }
    });
  }
});