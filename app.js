/**
 * Portal Pengurusan Latihan & Kompetensi — Hospital Baling
 * Mengurus katalog kursus, pendaftaran staf, rekod jam LDP/CPD,
 * pensijilan wajib (BLS & IPC), serta panel pentadbir dengan simpanan localStorage.
 */

const STORAGE_KEY = 'hb_latihan_kompetensi_v1';

const DEFAULT_DATA = {
  courses: [
    {
      id: 'CRS-101',
      title: 'Pensijilan Basic Life Support (BLS) AHA/KKM',
      category: 'Klinikal',
      badge: 'WAJIB',
      badgeClass: 'tag-wajib',
      thumb: 'assets/course-bls.jpg',
      rating: 4.9,
      reviews: 184,
      duration: '8 Jam (1 Hari)',
      cpd: 8,
      level: 'Semua Staf Klinikal',
      trainer: 'Dr. Amirul Hakim (Pakar Kecemasan)',
      date: '14 Jan 2027 • Makmal Kemahiran HB',
      seatsTotal: 30,
      seatsTaken: 24
    },
    {
      id: 'CRS-102',
      title: 'Kawalan Infeksi & Kebersihan Tangan (IPC) Bersepadu',
      category: 'Keselamatan',
      badge: 'POPULAR',
      badgeClass: 'tag-popular',
      thumb: 'assets/course-infection.jpg',
      rating: 4.8,
      reviews: 210,
      duration: '6 Jam',
      cpd: 6,
      level: 'Semua Warga Kerja',
      trainer: 'KJ Siti Rahmah binti Ismail',
      date: '21 Jan 2027 • Dewan Seri Baling',
      seatsTotal: 60,
      seatsTaken: 42
    },
    {
      id: 'CRS-103',
      title: 'Pengurusan Wad, Triaj & Keselamatan Pesakit Terkini',
      category: 'Kejururawatan',
      badge: 'TRENDING',
      badgeClass: 'tag-trending',
      thumb: 'assets/course-nursing.jpg',
      rating: 4.9,
      reviews: 145,
      duration: '12 Jam (2 Hari)',
      cpd: 10,
      level: 'Jururawat & PPP',
      trainer: 'Matron Norazlina binti Hassan',
      date: '28–29 Jan 2027 • Bilik Seminar 2',
      seatsTotal: 40,
      seatsTaken: 35
    },
    {
      id: 'CRS-104',
      title: 'Kecekapan HRMIS e-Latihan, MyPerformance & Keselamatan Siber',
      category: 'Digital',
      badge: 'BARU',
      badgeClass: 'tag-baru',
      thumb: 'assets/course-digital.jpg',
      rating: 4.7,
      reviews: 98,
      duration: '4 Jam',
      cpd: 4,
      level: 'Pentadbiran & Sokongan',
      trainer: 'En. Mohd Syafiq (Unit ICT & HR)',
      date: '04 Feb 2027 • Makmal Komputer HB',
      seatsTotal: 35,
      seatsTaken: 19
    },
    {
      id: 'CRS-105',
      title: 'Pengendalian Resusitasi Neonatal (NRP) & Kecemasan Obstetrik',
      category: 'Klinikal',
      badge: 'WAJIB',
      badgeClass: 'tag-wajib',
      thumb: 'assets/course-bls.jpg',
      rating: 4.9,
      reviews: 112,
      duration: '14 Jam (2 Hari)',
      cpd: 12,
      level: 'Pegawai Perubatan & Bidan',
      trainer: 'Dr. Farah Nadia (Pakar O&G)',
      date: '11–12 Feb 2027 • Dewan Bersalin / Simulasi',
      seatsTotal: 24,
      seatsTaken: 21
    }
  ],

  staff: [
    {
      id: 'HB-0241',
      name: 'Dr. Amirul Hakim bin Roslan',
      grade: 'Pegawai Perubatan UD52',
      unit: 'Kecemasan & Trauma',
      hours: 48,
      targetHours: 40,
      cpd: 34,
      blsStatus: 'Sah (Sehingga Nov 2027)',
      ipcStatus: 'Sah',
      status: 'Sah'
    },
    {
      id: 'HB-0388',
      name: 'Siti Aminah binti Mohd Noor',
      grade: 'Jururawat Terlatih U32',
      unit: 'Unit Kejururawatan',
      hours: 42,
      targetHours: 40,
      cpd: 28,
      blsStatus: 'Sah (Sehingga Ogos 2027)',
      ipcStatus: 'Sah',
      status: 'Sah'
    },
    {
      id: 'HB-0512',
      name: 'Faizal bin Abdul Rahman',
      grade: 'Penolong Pegawai Perubatan U29',
      unit: 'Kecemasan & Trauma',
      email: 'faizal.rahman@moh.gov.my',
      hours: 34,
      targetHours: 40,
      cpd: 20,
      blsStatus: 'Akan Tamat (Jan 2027)',
      ipcStatus: 'Sah',
      status: 'Amaran',
      reminderSentAt: '17 Dis 2026, 11:15 PG'
    },
    {
      id: 'HB-0619',
      name: 'Nurul Huda binti Zulkifli',
      grade: 'Pegawai Farmasi UF44',
      unit: 'Jabatan Farmasi',
      email: 'nurul.huda@moh.gov.my',
      hours: 44,
      targetHours: 40,
      cpd: 31,
      blsStatus: 'Sah (Sehingga Mei 2028)',
      ipcStatus: 'Sah',
      status: 'Sah'
    },
    {
      id: 'HB-0704',
      name: 'Muhammad Haris bin Azman',
      grade: 'Pembantu Tadbir N19',
      unit: 'Pengurusan & Sumber Manusia',
      email: 'haris.azman@moh.gov.my',
      hours: 22,
      targetHours: 40,
      cpd: 10,
      blsStatus: 'Tidak Berkaitan',
      ipcStatus: 'Perlu Pembaharuan',
      status: 'Tamat',
      reminderSentAt: '17 Dis 2026, 11:15 PG'
    },
    {
      id: 'HB-0427',
      name: 'Dr. Kavitha a/p Subramaniam',
      grade: 'Pegawai Perubatan UD48',
      unit: 'Jabatan Perubatan',
      email: 'kavitha.subra@moh.gov.my',
      hours: 38,
      targetHours: 40,
      cpd: 26,
      blsStatus: 'Akan Tamat (Feb 2027)',
      ipcStatus: 'Sah',
      status: 'Amaran',
      reminderSentAt: '17 Dis 2026, 11:15 PG'
    }
  ],

  registrations: [
    {
      id: 'REG-901',
      staffName: 'Faizal bin Abdul Rahman',
      grade: 'PPP U29',
      unit: 'Kecemasan & Trauma',
      courseTitle: 'Pensijilan Basic Life Support (BLS) AHA/KKM',
      appliedAt: '15 Dis 2026',
      status: 'Menunggu'
    },
    {
      id: 'REG-902',
      staffName: 'Muhammad Haris bin Azman',
      grade: 'PT N19',
      unit: 'Pengurusan & Sumber Manusia',
      courseTitle: 'Kecekapan HRMIS e-Latihan, MyPerformance & Keselamatan Siber',
      appliedAt: '16 Dis 2026',
      status: 'Menunggu'
    },
    {
      id: 'REG-903',
      staffName: 'Dr. Kavitha a/p Subramaniam',
      grade: 'PP UD48',
      unit: 'Jabatan Perubatan',
      courseTitle: 'Kawalan Infeksi & Kebersihan Tangan (IPC) Bersepadu',
      appliedAt: '16 Dis 2026',
      status: 'Menunggu'
    },
    {
      id: 'REG-904',
      staffName: 'Siti Aminah binti Mohd Noor',
      grade: 'JT U32',
      unit: 'Unit Kejururawatan',
      courseTitle: 'Pengurusan Wad, Triaj & Keselamatan Pesakit Terkini',
      appliedAt: '12 Dis 2026',
      status: 'Diluluskan'
    }
  ],

  users: [
    {
      id: 'HB-0388',
      name: 'Siti Aminah binti Mohd Noor',
      grade: 'Jururawat Terlatih U32',
      unit: 'Unit Kejururawatan',
      email: 'siti.aminah@moh.gov.my',
      password: 'demo',
      role: 'pengguna'
    },
    {
      id: 'ADM-001',
      name: 'Dr. Amirul Hakim (Penyelaras ULKHB)',
      grade: 'Pegawai Perubatan UD52',
      unit: 'Pengurusan & Sumber Manusia',
      email: 'admin.latihan@moh.gov.my',
      password: 'admin',
      role: 'pentadbir'
    },
    {
      id: 'ADM-002',
      name: 'Faiz Hashim',
      grade: 'Pentadbir Unit Latihan',
      unit: 'Pengurusan & Sumber Manusia',
      email: 'faizhashim@moh.gov.my',
      password: 'faiz123456',
      role: 'pentadbir'
    }
  ],

  currentUser: null
};

const TESTIMONIALS = [
  {
    initials: 'AH',
    name: 'Dr. Amirul Hakim',
    role: 'Ketua Jabatan Kecemasan & Trauma',
    quote: 'Portal latihan Hospital Baling amat membantu memantau tarikh luput sijil BLS dan ACLS pegawai di zon kecemasan tanpa perlu semakan manual yang rumit.'
  },
  {
    initials: 'SR',
    name: 'KJ Siti Rahmah Ismail',
    role: 'Unit Kawalan Infeksi (IPC)',
    quote: 'Pendaftaran bengkel kawalan infeksi kini jauh lebih tersusun. Jururawat dari setiap wad boleh memilih sesi mengikut jadual syif dengan pantas.'
  },
  {
    initials: 'NH',
    name: 'Nurul Huda Zulkifli',
    role: 'Pegawai Farmasi UF44',
    quote: 'Penyata mata CPD dan jam latihan 40 jam dalam satu paparan memudahkan kami membuat semakan sebelum pengisian HRMIS dan pembaharuan APC.'
  }
];

const RESOURCES = [
  {
    id: 'RES-1',
    tag: 'Pekeliling',
    title: 'Garis Panduan Dasar Latihan 7 Hari (40 Jam) KKM',
    meta: 'Kemaskini 2026 • 5 min bacaan',
    body: 'Setiap anggota perkhidmatan awam di bawah Kementerian Kesihatan Malaysia disasarkan menghadiri sekurang-kurangnya 7 hari (bersamaan 40 jam) latihan setahun merangkumi kursus teras klinikal, bengkel kualiti, pembelajaran kendiri e-LDP serta sesi CME/CNE mingguan di Hospital Baling.'
  },
  {
    id: 'RES-2',
    tag: 'Takwim',
    title: 'Takwim Latihan & Pensijilan Klinikal Suku 1 2027',
    meta: 'Unit Latihan HB • Jadual Rasmi',
    body: 'Takwim Suku Pertama 2027 merangkumi 4 siri kursus Basic Life Support (BLS), 2 sesi Resusitasi Neonatal (NRP), Bengkel Akreditasi MSQH Edisi Ke-6 serta Hari Keselamatan Pesakit Hospital Baling. Ketua Unit dimohon mencalonkan staf yang masih belum melengkapkan sijil wajib.'
  },
  {
    id: 'RES-3',
    tag: 'Panduan',
    title: 'Manual Tuntutan Mata CPD & Pengesahan Sijil HRMIS',
    meta: 'e-Kompetensi • Panduan Staf',
    body: 'Selepas menamatkan kursus anjuran dalaman atau luaran, peserta hendaklah memuat naik sijil kehadiran dalam tempoh 14 hari bekerja. Penyelaras Unit Latihan akan mengesahkan jam latihan dan menyelaraskan mata CPD ke dalam rekod kompetensi jabatan.'
  }
];

// ==========================================================================
// State Management
// ==========================================================================
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.courses) && Array.isArray(parsed.staff)) {
        if (!Array.isArray(parsed.users) || parsed.users.length === 0) {
          parsed.users = JSON.parse(JSON.stringify(DEFAULT_DATA.users));
        } else {
          DEFAULT_DATA.users.forEach(defUser => {
            if (!parsed.users.some(u => u.email.toLowerCase() === defUser.email.toLowerCase())) {
              parsed.users.push(JSON.parse(JSON.stringify(defUser)));
            }
          });
        }
        if (typeof parsed.currentUser === 'undefined') {
          parsed.currentUser = null;
        }
        parsed.staff.forEach(s => {
          const defStaff = DEFAULT_DATA.staff.find(d => d.id === s.id);
          if (!s.email && defStaff && defStaff.email) s.email = defStaff.email;
          if (s.hours < s.targetHours && !s.reminderSentAt) {
            s.reminderSentAt = (defStaff && defStaff.reminderSentAt) || '17 Dis 2026, 11:15 PG';
          }
        });
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Gagal membaca localStorage, menggunakan data asal.', err);
  }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Gagal menyimpan localStorage.', err);
  }
}

let state = loadState();
let activeCategory = 'Semua';
let currentTestimonialIdx = 0;
let authModalMode = 'login';
let authSelectedRole = 'pengguna';
const ADMIN_SECRET_CODE = 'ULKHB-2026';

function isAdmin() {
  return Boolean(state.currentUser && state.currentUser.role === 'pentadbir');
}

// ==========================================================================
// UI Helpers
// ==========================================================================
function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 3200);
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('open');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('open');
}

function getStatusBadge(status) {
  if (status === 'Sah' || status === 'Diluluskan') {
    return `<span class="status-badge status-sah">● ${status}</span>`;
  }
  if (status === 'Amaran' || status === 'Menunggu') {
    return `<span class="status-badge status-amaran">● ${status}</span>`;
  }
  return `<span class="status-badge status-tamat">● ${status}</span>`;
}

// ==========================================================================
// Render Functions
// ==========================================================================
function renderCourses() {
  const grid = document.getElementById('coursesGrid');
  const filtered = activeCategory === 'Semua'
    ? state.courses
    : state.courses.filter(c => c.category === activeCategory);

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 36px; background: #fff; border-radius: 14px; border: 1px solid var(--border-light); color: var(--text-muted);">Tiada kursus ditemui bagi kategori ini.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(course => {
    const remaining = Math.max(0, course.seatsTotal - course.seatsTaken);
    const lowSeats = remaining <= 6;
    return `
      <article class="course-card">
        <div class="course-thumb">
          <img src="${course.thumb}" alt="${course.title}" />
          <span class="course-tag ${course.badgeClass}">${course.badge}</span>
          <span class="course-cpd-badge">+${course.cpd} Mata CPD</span>
        </div>
        <div class="course-body">
          <h3 class="course-title">${course.title}</h3>
          <div class="course-rating">
            <span class="stars">★ ${course.rating.toFixed(1)}</span>
            <span>(${course.reviews} peserta)</span>
          </div>
          <div class="course-meta">
            <span>⏱ ${course.duration}</span>
            <span>👥 ${course.level}</span>
          </div>
          <div class="course-trainer">
            👤 ${course.trainer}<br />
            <span style="color: var(--navy-700); font-weight: 600;">📅 ${course.date}</span>
          </div>
          <div class="course-footer">
            <div class="course-seats">
              <strong>${course.seatsTaken}/${course.seatsTotal} Peserta</strong>
              <span class="seat-avail ${lowSeats ? 'seat-low' : ''}">
                ${remaining > 0 ? `Baki ${remaining} tempat` : 'Penuh'}
              </span>
            </div>
            <button class="btn btn-gold" data-register-course="${course.id}" ${remaining === 0 ? 'disabled style="opacity:0.55;cursor:not-allowed;"' : ''}>
              ${remaining > 0 ? 'Daftar Sekarang →' : 'Kuota Penuh'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Populate registration modal course dropdown
  const regSelect = document.getElementById('regCourseSelect');
  regSelect.innerHTML = state.courses.map(c =>
    `<option value="${c.id}">${c.title} (${c.date})</option>`
  ).join('');
}

function renderStaffDashboard() {
  const query = document.getElementById('staffSearchInput').value.trim().toLowerCase();
  const unitFilter = document.getElementById('unitFilterSelect').value;
  const statusFilter = document.getElementById('statusFilterSelect').value;

  const totalStaff = state.staff.length;
  const compliantStaff = state.staff.filter(s => s.hours >= s.targetHours).length;
  const shortfallList = state.staff.filter(s => s.hours < s.targetHours);
  const warningStaff = state.staff.filter(s => s.status === 'Amaran' || s.status === 'Tamat' || s.hours < s.targetHours).length;
  const avgCpd = Math.round(state.staff.reduce((acc, s) => acc + s.cpd, 0) / Math.max(1, totalStaff));

  document.getElementById('staffKpiRow').innerHTML = `
    <div class="kpi-mini"><span>Sampel Rekod Jabatan</span><strong>${totalStaff} Staf</strong></div>
    <div class="kpi-mini"><span>Capai Sasaran 40 Jam</span><strong style="color:#047857;">${compliantStaff}/${totalStaff} (${Math.round((compliantStaff / totalStaff) * 100)}%)</strong></div>
    <div class="kpi-mini"><span>Tak Cukup 40 Jam / Amaran</span><strong style="color:#B91C1C;">${shortfallList.length} Tak Cukup • ${warningStaff} Perlu Tindakan</strong></div>
    <div class="kpi-mini"><span>Purata Mata CPD Terkumpul</span><strong>${avgCpd} Mata</strong></div>
  `;

  const alertBanner = document.getElementById('shortfallAlertBanner');
  if (alertBanner) {
    if (shortfallList.length > 0) {
      const isFilteringShortfall = statusFilter === 'Kurang40';
      const chipsHtml = shortfallList.map(s => {
        const deficit = s.targetHours - s.hours;
        const shortName = s.name.split(' ').slice(0, 2).join(' ');
        return `<span class="shortfall-chip">● ${shortName} (${s.hours}/${s.targetHours}j • kurang ${deficit}j)</span>`;
      }).join('');

      alertBanner.style.display = 'flex';
      alertBanner.innerHTML = `
        <div class="shortfall-alert-main">
          <div class="shortfall-alert-icon">⚠️</div>
          <div>
            <div class="shortfall-alert-title">Notis Amaran 40 Jam LDP: ${shortfallList.length} Kakitangan Belum Mencukupi Jam Latihan</div>
            <div class="shortfall-alert-sub">Baris berwarna merah/kuning di bawah menandakan kakitangan yang belum mencapai sasaran minimum 40 jam latihan setahun.</div>
            <div class="shortfall-chips">${chipsHtml}</div>
          </div>
        </div>
        <button type="button" class="btn ${isFilteringShortfall ? 'btn-navy' : 'btn-gold'} btn-sm" id="toggleShortfallFilterBtn">
          ${isFilteringShortfall ? 'Tunjuk Semua Staf' : `Tapis Tak Cukup 40 Jam (${shortfallList.length})`}
        </button>
      `;
    } else {
      alertBanner.style.display = 'none';
      alertBanner.innerHTML = '';
    }
  }

  const filtered = state.staff.filter(s => {
    const matchText = !query ||
      s.name.toLowerCase().includes(query) ||
      s.id.toLowerCase().includes(query) ||
      s.grade.toLowerCase().includes(query);
    const matchUnit = unitFilter === 'Semua' || s.unit === unitFilter;
    const matchStatus = statusFilter === 'Semua' ||
      (statusFilter === 'Kurang40' ? s.hours < s.targetHours : s.status === statusFilter);
    return matchText && matchUnit && matchStatus;
  });

  const tbody = document.getElementById('staffTableBody');
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 28px; color: var(--text-muted);">Tiada rekod kakitangan sepadan dengan carian.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(s => {
    const pct = Math.min(100, Math.round((s.hours / s.targetHours) * 100));
    const deficit = Math.max(0, s.targetHours - s.hours);
    const isShortfall = deficit > 0;
    const isCritical = deficit >= 10;
    const rowClass = isShortfall ? (isCritical ? 'row-shortfall-critical' : 'row-shortfall') : '';
    const barClass = pct >= 100 ? 'complete' : (pct >= 70 ? '' : 'warning');
    return `
      <tr class="${rowClass}">
        <td>
          <strong style="color:var(--navy-900); display:block;">${s.name}</strong>
          <span style="font-size:0.76rem; color:var(--text-muted);">${s.id} • ${s.grade}</span>
        </td>
        <td>${s.unit}</td>
        <td>
          <div class="progress-bar-bg"><div class="progress-bar-fill ${barClass}" style="width:${pct}%"></div></div>
          <strong style="${isShortfall ? 'color:#B91C1C;' : 'color:#047857;'}">${s.hours}</strong>/${s.targetHours}j
          ${isShortfall ? `<div><span class="shortfall-badge ${isCritical ? '' : 'mild'}">⚠️ Kurang ${deficit} Jam</span></div>` : ''}
        </td>
        <td><strong>${s.cpd}</strong> CPD</td>
        <td style="font-size:0.78rem;">
          <div>BLS: <strong>${s.blsStatus}</strong></div>
          <div>IPC: <strong>${s.ipcStatus}</strong></div>
        </td>
        <td>${getStatusBadge(s.status)}</td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="btn btn-outline-navy btn-sm" data-view-cert="${s.id}">Sijil &amp; Profil</button>
            ${isShortfall ? `<button class="btn btn-gold btn-sm" data-quick-enroll="${s.id}">+ Kursus</button>` : ''}
          </div>
          ${isShortfall ? `
            <div class="email-reminder-pill">
              <span>✉️ Notis emel peringatan telah dihantar</span>
              <small>${s.email || (s.id.toLowerCase() + '@moh.gov.my')} • ${s.reminderSentAt || '17 Dis 2026'}</small>
              <button type="button" class="btn-resend-email" data-send-reminder="${s.id}">Hantar Semula Emel</button>
            </div>
          ` : ''}
        </td>
      </tr>
    `;
  }).join('');

  // Populate admin log hours dropdown
  const logSelect = document.getElementById('logStaffSelect');
  logSelect.innerHTML = state.staff.map(s =>
    `<option value="${s.id}">${s.name} (${s.hours}/${s.targetHours}j)</option>`
  ).join('');
}

function renderRegistrations() {
  const pendingCount = state.registrations.filter(r => r.status === 'Menunggu').length;
  document.getElementById('pendingCountBadge').textContent = pendingCount;

  const tbody = document.getElementById('registrationsTableBody');
  tbody.innerHTML = state.registrations.map(r => `
    <tr>
      <td>
        <strong style="color:var(--navy-900); display:block;">${r.staffName}</strong>
        <span style="font-size:0.76rem; color:var(--text-muted);">${r.grade}</span>
      </td>
      <td>${r.unit}</td>
      <td style="font-weight:600; color:var(--navy-800);">${r.courseTitle}</td>
      <td>${r.appliedAt}</td>
      <td>${getStatusBadge(r.status)}</td>
      <td>
        ${r.status === 'Menunggu' ? `
          <div style="display:flex; gap:6px;">
            <button class="btn btn-navy btn-sm" data-approve-reg="${r.id}">Lulus</button>
            <button class="btn btn-outline-navy btn-sm" data-reject-reg="${r.id}">Tolak</button>
          </div>
        ` : `<span style="font-size:0.78rem; color:var(--text-muted);">Selesai diproses</span>`}
      </td>
    </tr>
  `).join('');
}

function renderTestimonial() {
  const item = TESTIMONIALS[currentTestimonialIdx];
  document.getElementById('testimonialContainer').innerHTML = `
    <div class="testimonial-avatar">${item.initials}</div>
    <div>
      <div style="color: var(--gold-500); font-size: 0.85rem; letter-spacing: 1px;">★★★★★</div>
      <p class="testimonial-quote">"${item.quote}"</p>
      <div class="testimonial-author">
        <strong>${item.name}</strong>
        <span>${item.role} • Hospital Baling</span>
      </div>
    </div>
  `;
}

function renderResources() {
  document.getElementById('resourcesGrid').innerHTML = RESOURCES.map(res => `
    <article class="resource-card" data-resource-id="${res.id}">
      <div class="resource-thumb">
        <span class="resource-tag">${res.tag}</span>
        <span style="font-size:0.7rem; opacity:0.8;">PDF / Info</span>
      </div>
      <div class="resource-body">
        <h4>${res.title}</h4>
        <span>${res.meta}</span>
      </div>
    </article>
  `).join('');
}

function openStaffCertModal(staffId) {
  const s = state.staff.find(item => item.id === staffId);
  if (!s) return;

  const pct = Math.min(100, Math.round((s.hours / s.targetHours) * 100));
  document.getElementById('certPrintArea').innerHTML = `
    <div class="cert-card">
      <div class="cert-header">
        <div>
          <span style="font-size:0.72rem; font-weight:800; color:var(--gold-600); text-transform:uppercase; letter-spacing:0.08em;">Kementerian Kesihatan Malaysia</span>
          <h4 style="font-size:1.15rem; font-weight:800; color:var(--navy-900);">PENYATA LATIHAN &amp; KOMPETENSI HOSPITAL BALING</h4>
        </div>
        ${getStatusBadge(s.status)}
      </div>

      <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 18px; font-size:0.88rem;">
        <div><span style="color:var(--text-muted); display:block; font-size:0.75rem;">Nama Anggota</span><strong>${s.name}</strong></div>
        <div><span style="color:var(--text-muted); display:block; font-size:0.75rem;">No. ID &amp; Jawatan</span><strong>${s.id} • ${s.grade}</strong></div>
        <div><span style="color:var(--text-muted); display:block; font-size:0.75rem;">Jabatan / Unit</span><strong>${s.unit}</strong></div>
        <div><span style="color:var(--text-muted); display:block; font-size:0.75rem;">Tarikh Semakan</span><strong>17 Disember 2026</strong></div>
      </div>

      <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 18px;">
        <div style="background:#fff; border:1px solid var(--border-light); border-radius:10px; padding:12px;">
          <span style="font-size:0.74rem; color:var(--text-muted);">Jam Latihan LDP</span>
          <strong style="display:block; font-size:1.25rem; color:var(--navy-900);">${s.hours} / ${s.targetHours} Jam</strong>
          <span style="font-size:0.72rem; color:#047857; font-weight:700;">${pct}% daripada sasaran</span>
        </div>
        <div style="background:#fff; border:1px solid var(--border-light); border-radius:10px; padding:12px;">
          <span style="font-size:0.74rem; color:var(--text-muted);">Mata CPD Terkumpul</span>
          <strong style="display:block; font-size:1.25rem; color:var(--navy-900);">${s.cpd} Mata</strong>
          <span style="font-size:0.72rem; color:var(--text-muted);">Disahkan Unit Latihan</span>
        </div>
        <div style="background:#fff; border:1px solid var(--border-light); border-radius:10px; padding:12px;">
          <span style="font-size:0.74rem; color:var(--text-muted);">Status Sijil Wajib</span>
          <strong style="display:block; font-size:0.9rem; color:var(--navy-900); margin-top:4px;">BLS: ${s.blsStatus}</strong>
          <span style="font-size:0.74rem; color:var(--text-body);">IPC: ${s.ipcStatus}</span>
        </div>
      </div>

      <div style="font-size:0.76rem; color:var(--text-muted); border-top:1px dashed var(--border-light); padding-top:10px; display:flex; justify-content:space-between;">
        <span>Disahkan secara digital oleh Unit Latihan &amp; Kompetensi, Hospital Baling.</span>
        <span>Kod Rujukan: ULKHB-${s.id}-2026</span>
      </div>
    </div>
  `;
  openModal('certModal');
}

function runGlobalSearch(query) {
  const box = document.getElementById('globalSearchResults');
  const q = query.trim().toLowerCase();
  if (!q) {
    box.innerHTML = `<p style="font-size:0.84rem; color:var(--text-muted);">Masukkan kata kunci seperti <strong>BLS</strong>, <strong>Infeksi</strong>, <strong>Kecemasan</strong> atau nama kakitangan.</p>`;
    return;
  }

  const courseMatches = state.courses.filter(c =>
    c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q) || c.trainer.toLowerCase().includes(q)
  );
  const staffMatches = state.staff.filter(s =>
    s.name.toLowerCase().includes(q) || s.unit.toLowerCase().includes(q) || s.grade.toLowerCase().includes(q)
  );

  let html = '';
  courseMatches.forEach(c => {
    html += `
      <div style="padding:12px; border:1px solid var(--border-light); border-radius:10px; display:flex; justify-content:space-between; align-items:center; gap:12px;">
        <div>
          <span class="badge-pill" style="background:var(--info-bg); color:#1D4ED8; margin-bottom:4px;">Kursus • ${c.category}</span>
          <strong style="display:block; font-size:0.9rem; color:var(--navy-900);">${c.title}</strong>
          <span style="font-size:0.76rem; color:var(--text-muted);">${c.date}</span>
        </div>
        <button class="btn btn-gold btn-sm" data-search-register="${c.id}">Daftar</button>
      </div>
    `;
  });

  staffMatches.forEach(s => {
    html += `
      <div style="padding:12px; border:1px solid var(--border-light); border-radius:10px; display:flex; justify-content:space-between; align-items:center; gap:12px;">
        <div>
          <span class="badge-pill" style="background:var(--success-bg); color:#047857; margin-bottom:4px;">Staf • ${s.unit}</span>
          <strong style="display:block; font-size:0.9rem; color:var(--navy-900);">${s.name}</strong>
          <span style="font-size:0.76rem; color:var(--text-muted);">${s.hours}/${s.targetHours} Jam • ${s.cpd} Mata CPD</span>
        </div>
        <button class="btn btn-outline-navy btn-sm" data-search-cert="${s.id}">Lihat Sijil</button>
      </div>
    `;
  });

  box.innerHTML = html || `<p style="font-size:0.84rem; color:var(--text-muted);">Tiada padanan ditemui untuk "${query}".</p>`;
}

function renderAuthUI() {
  const slot = document.getElementById('authNavSlot');
  if (!slot) return;

  if (!state.currentUser) {
    slot.innerHTML = `<button class="btn btn-outline-light btn-sm" id="openAuthModalBtn">Log Masuk / Daftar</button>`;
  } else {
    const initials = state.currentUser.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(w => w[0].toUpperCase())
      .join('');
    const roleLabel = state.currentUser.role === 'pentadbir' ? 'Pentadbir' : 'Pengguna';
    slot.innerHTML = `
      <div class="user-pill">
        <span class="user-pill-avatar">${initials || 'HB'}</span>
        <div class="user-pill-meta">
          <strong title="${state.currentUser.name}">${state.currentUser.name}</strong>
          <span class="user-pill-role">${roleLabel}</span>
        </div>
        <button type="button" class="logout-mini-btn" id="logoutBtn">Keluar</button>
      </div>
    `;
  }

  updateAdminAccessNotice();
  renderAccountsTable();
}

function updateAdminAccessNotice() {
  const notice = document.getElementById('adminLockNotice');
  if (!notice) return;

  if (isAdmin()) {
    notice.style.display = 'none';
    notice.innerHTML = '';
  } else {
    notice.style.display = 'flex';
    notice.innerHTML = `
      <span>🔒 Mod Pentadbir diperlukan untuk menerbitkan kursus baharu, mengemas kini jam LDP atau meluluskan permohonan.</span>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn btn-outline-navy btn-sm" id="noticeAdminRegisterBtn">Daftar Pentadbir</button>
        <button type="button" class="btn btn-gold btn-sm" id="noticeAdminLoginBtn">Log Masuk Pentadbir</button>
      </div>
    `;
  }
}

function renderAccountsTable() {
  const countBadge = document.getElementById('userCountBadge');
  if (countBadge) countBadge.textContent = state.users.length;

  const tbody = document.getElementById('accountsTableBody');
  if (!tbody) return;

  tbody.innerHTML = state.users.map(u => {
    const isSelf = state.currentUser && state.currentUser.id === u.id;
    const roleBadge = u.role === 'pentadbir'
      ? `<span class="status-badge role-badge-pentadbir">🛡️ Pentadbir</span>`
      : `<span class="status-badge role-badge-pengguna">👤 Pengguna</span>`;

    return `
      <tr>
        <td>
          <strong style="color:var(--navy-900); display:block;">${u.name} ${isSelf ? '<span style="font-size:0.72rem; color:#047857;">(Anda)</span>' : ''}</strong>
          <span style="font-size:0.76rem; color:var(--text-muted);">${u.id}</span>
        </td>
        <td>
          <strong style="font-size:0.84rem; display:block;">${u.grade}</strong>
          <span style="font-size:0.76rem; color:var(--text-muted);">${u.unit}</span>
        </td>
        <td>${u.email}</td>
        <td>${roleBadge}</td>
        <td>
          ${isAdmin() && !isSelf ? `
            <button class="btn btn-outline-navy btn-sm" data-toggle-role="${u.id}">
              ${u.role === 'pentadbir' ? 'Jadikan Pengguna' : 'Lantik Pentadbir'}
            </button>
          ` : `<span style="font-size:0.78rem; color:var(--text-muted);">${isSelf ? 'Sesi aktif' : 'Perlu akses Pentadbir'}</span>`}
        </td>
      </tr>
    `;
  }).join('');
}

function setAuthModalState(mode, role) {
  authModalMode = mode;
  authSelectedRole = role;

  document.querySelectorAll('#authModeTabs .auth-mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.authMode === mode);
  });
  document.querySelectorAll('#authRoleSelector .role-card').forEach(card => {
    card.classList.toggle('active', card.dataset.role === role);
  });

  document.getElementById('authLoginForm').style.display = mode === 'login' ? 'block' : 'none';
  document.getElementById('authRegisterForm').style.display = mode === 'register' ? 'block' : 'none';

  const adminGroup = document.getElementById('adminSecretGroup');
  const adminInput = document.getElementById('regAccAdminCode');
  if (mode === 'register' && role === 'pentadbir') {
    adminGroup.style.display = 'block';
    adminInput.required = true;
  } else {
    adminGroup.style.display = 'none';
    adminInput.required = false;
  }
}

function openAuthModal(mode = 'login', role = 'pengguna') {
  setAuthModalState(mode, role);
  openModal('authModal');
}

function prefillCourseRegistrationModal() {
  if (!state.currentUser) return;
  document.getElementById('regStaffName').value = state.currentUser.name || '';
  document.getElementById('regStaffGrade').value = state.currentUser.grade || '';
  if (state.currentUser.unit) {
    document.getElementById('regStaffUnit').value = state.currentUser.unit;
  }
}

// ==========================================================================
// Event Listeners & Initialization
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderCourses();
  renderStaffDashboard();
  renderRegistrations();
  renderTestimonial();
  renderResources();
  renderAuthUI();
  runGlobalSearch('');

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navLinks.querySelectorAll('a').forEach(a => a.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Course Category Filter
  document.getElementById('courseFilterPills').addEventListener('click', (e) => {
    const btn = e.target.closest('.pill-btn');
    if (!btn) return;
    document.querySelectorAll('#courseFilterPills .pill-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderCourses();
  });

  // Open Register Modal from Course Cards
  document.getElementById('coursesGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-register-course]');
    if (!btn) return;
    document.getElementById('regCourseSelect').value = btn.dataset.registerCourse;
    prefillCourseRegistrationModal();
    openModal('registerModal');
  });

  // Quick Register / CTA buttons
  document.getElementById('quickRegisterBtn').addEventListener('click', () => {
    prefillCourseRegistrationModal();
    openModal('registerModal');
  });
  document.getElementById('openRegisterFromTabBtn').addEventListener('click', () => {
    prefillCourseRegistrationModal();
    openModal('registerModal');
  });
  document.getElementById('ctaConsultBtn').addEventListener('click', () => {
    prefillCourseRegistrationModal();
    openModal('registerModal');
  });

  // Navbar Auth & Logout Delegation
  document.getElementById('authNavSlot').addEventListener('click', (e) => {
    if (e.target.closest('#openAuthModalBtn')) {
      openAuthModal('login', 'pengguna');
    }
    if (e.target.closest('#logoutBtn')) {
      state.currentUser = null;
      saveState();
      renderAuthUI();
      showToast('Anda telah log keluar daripada sistem.');
    }
  });

  // Admin Lock Notice Buttons
  document.getElementById('adminLockNotice').addEventListener('click', (e) => {
    if (e.target.closest('#noticeAdminLoginBtn')) openAuthModal('login', 'pentadbir');
    if (e.target.closest('#noticeAdminRegisterBtn')) openAuthModal('register', 'pentadbir');
  });

  // Tab Akaun Shortcut Buttons
  document.getElementById('openRegisterUserShortcutBtn').addEventListener('click', () => openAuthModal('register', 'pengguna'));
  document.getElementById('openRegisterAdminShortcutBtn').addEventListener('click', () => openAuthModal('register', 'pentadbir'));

  // Auth Modal Mode & Role Toggles
  document.getElementById('authModeTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-auth-mode]');
    if (btn) setAuthModalState(btn.dataset.authMode, authSelectedRole);
  });
  document.getElementById('authRoleSelector').addEventListener('click', (e) => {
    const card = e.target.closest('[data-role]');
    if (card) setAuthModalState(authModalMode, card.dataset.role);
  });

  // Demo Login Buttons
  document.getElementById('demoStaffLoginBtn').addEventListener('click', () => {
    const demoUser = state.users.find(u => u.role === 'pengguna') || DEFAULT_DATA.users[0];
    state.currentUser = demoUser;
    saveState();
    renderAuthUI();
    closeModal('authModal');
    showToast(`Selamat datang, ${demoUser.name} (Pengguna).`);
  });

  document.getElementById('demoAdminLoginBtn').addEventListener('click', () => {
    const demoAdmin = state.users.find(u => u.role === 'pentadbir') || DEFAULT_DATA.users[1];
    state.currentUser = demoAdmin;
    saveState();
    renderAuthUI();
    closeModal('authModal');
    showToast(`Log masuk berjaya sebagai Pentadbir: ${demoAdmin.name}.`);
  });

  // Auth Login Submit
  document.getElementById('authLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const idOrEmail = document.getElementById('authLoginId').value.trim().toLowerCase();
    const pass = document.getElementById('authLoginPass').value;

    const found = state.users.find(u =>
      (u.id.toLowerCase() === idOrEmail || u.email.toLowerCase() === idOrEmail) &&
      u.password === pass &&
      u.role === authSelectedRole
    );

    if (!found) {
      showToast(`Maklumat log masuk atau peranan (${authSelectedRole}) tidak sepadan.`);
      return;
    }

    state.currentUser = found;
    saveState();
    renderAuthUI();
    closeModal('authModal');
    e.target.reset();
    showToast(`Selamat datang, ${found.name} (${found.role === 'pentadbir' ? 'Pentadbir' : 'Pengguna'}).`);
  });

  // Auth Register Submit (Pengguna & Pentadbir)
  document.getElementById('authRegisterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regAccName').value.trim();
    const id = document.getElementById('regAccId').value.trim().toUpperCase();
    const grade = document.getElementById('regAccGrade').value.trim();
    const unit = document.getElementById('regAccUnit').value;
    const email = document.getElementById('regAccEmail').value.trim().toLowerCase();
    const password = document.getElementById('regAccPass').value;

    if (authSelectedRole === 'pentadbir') {
      const code = document.getElementById('regAccAdminCode').value.trim().toUpperCase();
      if (code !== ADMIN_SECRET_CODE) {
        showToast('Kod pengesahan Pentadbir tidak sah. Sila guna kod ULKHB-2026.');
        return;
      }
    }

    const exists = state.users.some(u => u.id.toLowerCase() === id.toLowerCase() || u.email.toLowerCase() === email);
    if (exists) {
      showToast('No. ID atau Emel KKM sudah berdaftar dalam sistem.');
      return;
    }

    const newUser = {
      id,
      name,
      grade,
      unit,
      email,
      password,
      role: authSelectedRole
    };

    state.users.unshift(newUser);
    state.currentUser = newUser;

    // Auto-create staff competency record if not present
    if (!state.staff.some(s => s.id.toLowerCase() === id.toLowerCase())) {
      state.staff.unshift({
        id,
        name,
        grade,
        unit,
        email,
        hours: 0,
        targetHours: 40,
        cpd: 0,
        blsStatus: 'Belum Direkod',
        ipcStatus: 'Belum Direkod',
        status: 'Tamat',
        reminderSentAt: '17 Dis 2026, 11:20 PG'
      });
    }

    saveState();
    renderStaffDashboard();
    renderAuthUI();
    closeModal('authModal');
    e.target.reset();
    showToast(`Akaun ${authSelectedRole === 'pentadbir' ? 'Pentadbir' : 'Pengguna'} untuk ${name} berjaya didaftarkan!`);
  });

  // Toggle User Role by Admin
  document.getElementById('accountsTableBody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-toggle-role]');
    if (!btn) return;
    if (!isAdmin()) {
      showToast('Hanya Pentadbir boleh menukar peranan akaun.');
      openAuthModal('login', 'pentadbir');
      return;
    }
    const user = state.users.find(u => u.id === btn.dataset.toggleRole);
    if (!user) return;
    user.role = user.role === 'pentadbir' ? 'pengguna' : 'pentadbir';
    saveState();
    renderAccountsTable();
    showToast(`Peranan ${user.name} ditukar kepada ${user.role === 'pentadbir' ? 'Pentadbir' : 'Pengguna'}.`);
  });

  // Jump straight to Admin Add Course tab
  document.getElementById('jumpAdminCourseBtn').addEventListener('click', () => {
    document.querySelectorAll('.portal-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.portal-panel').forEach(p => p.classList.remove('active'));
    document.querySelector('[data-tab="tab-pentadbir"]').classList.add('active');
    document.getElementById('tab-pentadbir').classList.add('active');
  });

  // Portal Tabs
  document.getElementById('portalTabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.portal-tab');
    if (!tab) return;
    document.querySelectorAll('.portal-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.portal-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });

  // Staff Search & Filters
  document.getElementById('staffSearchInput').addEventListener('input', renderStaffDashboard);
  document.getElementById('unitFilterSelect').addEventListener('change', renderStaffDashboard);
  document.getElementById('statusFilterSelect').addEventListener('change', renderStaffDashboard);

  // Staff View Certificate & Quick Enroll Buttons
  document.getElementById('staffTableBody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-view-cert]');
    if (btn) {
      openStaffCertModal(btn.dataset.viewCert);
      return;
    }
    const enrollBtn = e.target.closest('[data-quick-enroll]');
    if (enrollBtn) {
      const staff = state.staff.find(s => s.id === enrollBtn.dataset.quickEnroll);
      if (staff) {
        document.getElementById('regStaffName').value = staff.name;
        document.getElementById('regStaffGrade').value = staff.grade;
        document.getElementById('regStaffUnit').value = staff.unit;
      }
      openModal('registerModal');
      return;
    }
    const reminderBtn = e.target.closest('[data-send-reminder]');
    if (reminderBtn) {
      const staff = state.staff.find(s => s.id === reminderBtn.dataset.sendReminder);
      if (!staff) return;
      const nowTime = new Date().toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit' });
      staff.reminderSentAt = `17 Dis 2026, ${nowTime}`;
      saveState();
      renderStaffDashboard();
      const targetEmail = staff.email || `${staff.id.toLowerCase()}@moh.gov.my`;
      showToast(`✉️ Notis emel peringatan 40 jam dihantar kepada ${staff.name} (${targetEmail}).`);
    }
  });

  // Shortfall 40-Hour Alert Banner Filter Toggle
  document.getElementById('shortfallAlertBanner').addEventListener('click', (e) => {
    const btn = e.target.closest('#toggleShortfallFilterBtn');
    if (!btn) return;
    const select = document.getElementById('statusFilterSelect');
    select.value = select.value === 'Kurang40' ? 'Semua' : 'Kurang40';
    renderStaffDashboard();
  });

  // Course Registration Submit
  document.getElementById('courseRegistrationForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const courseId = document.getElementById('regCourseSelect').value;
    const course = state.courses.find(c => c.id === courseId);
    const staffName = document.getElementById('regStaffName').value.trim();
    const grade = document.getElementById('regStaffGrade').value.trim();
    const unit = document.getElementById('regStaffUnit').value;

    if (!course || !staffName) return;

    state.registrations.unshift({
      id: 'REG-' + Math.floor(1000 + Math.random() * 9000),
      staffName,
      grade,
      unit,
      courseTitle: course.title,
      appliedAt: '17 Dis 2026',
      status: 'Menunggu'
    });

    saveState();
    renderRegistrations();
    closeModal('registerModal');
    e.target.reset();
    showToast(`Permohonan ${staffName} untuk "${course.title}" telah direkodkan!`);
  });

  // Approve / Reject Registration
  document.getElementById('registrationsTableBody').addEventListener('click', (e) => {
    const approveBtn = e.target.closest('[data-approve-reg]');
    const rejectBtn = e.target.closest('[data-reject-reg]');

    if ((approveBtn || rejectBtn) && !isAdmin()) {
      showToast('Sila log masuk sebagai Pentadbir untuk meluluskan atau menolak permohonan.');
      openAuthModal('login', 'pentadbir');
      return;
    }

    if (approveBtn) {
      const reg = state.registrations.find(r => r.id === approveBtn.dataset.approveReg);
      if (reg && reg.status === 'Menunggu') {
        reg.status = 'Diluluskan';
        const course = state.courses.find(c => c.title === reg.courseTitle);
        if (course && course.seatsTaken < course.seatsTotal) {
          course.seatsTaken += 1;
        }
        saveState();
        renderCourses();
        renderRegistrations();
        showToast(`Permohonan ${reg.staffName} telah diluluskan.`);
      }
    }

    if (rejectBtn) {
      const reg = state.registrations.find(r => r.id === rejectBtn.dataset.rejectReg);
      if (reg && reg.status === 'Menunggu') {
        reg.status = 'Ditolak';
        saveState();
        renderRegistrations();
        showToast(`Permohonan ${reg.staffName} telah ditolak.`);
      }
    }
  });

  // Admin: Add New Course
  document.getElementById('addCourseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!isAdmin()) {
      showToast('Sila log masuk sebagai Pentadbir untuk menerbitkan kursus baharu.');
      openAuthModal('login', 'pentadbir');
      return;
    }
    const category = document.getElementById('newCourseCategory').value;
    const badge = document.getElementById('newCourseBadge').value;
    const thumbMap = {
      Klinikal: 'assets/course-bls.jpg',
      Kejururawatan: 'assets/course-nursing.jpg',
      Keselamatan: 'assets/course-infection.jpg',
      Digital: 'assets/course-digital.jpg'
    };
    const badgeClassMap = {
      BARU: 'tag-baru',
      WAJIB: 'tag-wajib',
      POPULAR: 'tag-popular',
      TRENDING: 'tag-trending'
    };

    const newCourse = {
      id: 'CRS-' + Math.floor(200 + Math.random() * 800),
      title: document.getElementById('newCourseTitle').value.trim(),
      category,
      badge,
      badgeClass: badgeClassMap[badge] || 'tag-baru',
      thumb: thumbMap[category] || 'assets/course-bls.jpg',
      rating: 5.0,
      reviews: 1,
      duration: `${document.getElementById('newCourseHours').value} Jam`,
      cpd: Number(document.getElementById('newCourseCpd').value),
      level: 'Warga Hospital Baling',
      trainer: document.getElementById('newCourseTrainer').value.trim(),
      date: document.getElementById('newCourseDate').value.trim(),
      seatsTotal: Number(document.getElementById('newCourseSeats').value),
      seatsTaken: 0
    };

    state.courses.unshift(newCourse);
    saveState();
    renderCourses();
    e.target.reset();
    showToast(`Kursus baharu "${newCourse.title}" berjaya diterbitkan ke katalog!`);
  });

  // Admin: Log Training Hours & Certificate Renewal
  document.getElementById('logHoursForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!isAdmin()) {
      showToast('Sila log masuk sebagai Pentadbir untuk mengemas kini jam latihan staf.');
      openAuthModal('login', 'pentadbir');
      return;
    }
    const staffId = document.getElementById('logStaffSelect').value;
    const addH = Number(document.getElementById('logHoursAdd').value);
    const addCpd = Number(document.getElementById('logCpdAdd').value);
    const certRenew = document.getElementById('logCertRenew').value;

    const staff = state.staff.find(s => s.id === staffId);
    if (!staff) return;

    staff.hours += addH;
    staff.cpd += addCpd;
    if (certRenew === 'bls') staff.blsStatus = 'Sah (Sehingga Dis 2028)';
    if (certRenew === 'ipc') staff.ipcStatus = 'Sah';

    if (staff.hours >= staff.targetHours && !staff.blsStatus.includes('Akan Tamat') && staff.ipcStatus === 'Sah') {
      staff.status = 'Sah';
    } else if (staff.hours >= staff.targetHours) {
      staff.status = 'Amaran';
    }

    saveState();
    renderStaffDashboard();
    showToast(`Rekod ${staff.name} dikemas kini (+${addH} jam, +${addCpd} mata CPD).`);
  });

  // Testimonials Carousel
  document.getElementById('prevTestimonialBtn').addEventListener('click', () => {
    currentTestimonialIdx = (currentTestimonialIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    renderTestimonial();
  });
  document.getElementById('nextTestimonialBtn').addEventListener('click', () => {
    currentTestimonialIdx = (currentTestimonialIdx + 1) % TESTIMONIALS.length;
    renderTestimonial();
  });

  // Resource Reader Modal
  document.getElementById('resourcesGrid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-resource-id]');
    if (!card) return;
    const res = RESOURCES.find(r => r.id === card.dataset.resourceId);
    if (!res) return;
    document.getElementById('resourceModalTitle').textContent = res.title;
    document.getElementById('resourceModalBody').innerHTML = `
      <span class="badge-pill" style="background:var(--info-bg); color:#1D4ED8; margin-bottom:12px;">${res.tag} • ${res.meta}</span>
      <p style="color:var(--text-body); line-height:1.7; font-size:0.95rem;">${res.body}</p>
    `;
    openModal('resourceModal');
  });

  // Global Search Modal
  document.getElementById('openSearchModalBtn').addEventListener('click', () => {
    openModal('searchModal');
    setTimeout(() => document.getElementById('globalSearchInput').focus(), 100);
  });
  document.getElementById('globalSearchInput').addEventListener('input', (e) => {
    runGlobalSearch(e.target.value);
  });
  document.getElementById('globalSearchResults').addEventListener('click', (e) => {
    const regBtn = e.target.closest('[data-search-register]');
    const certBtn = e.target.closest('[data-search-cert]');
    if (regBtn) {
      closeModal('searchModal');
      document.getElementById('regCourseSelect').value = regBtn.dataset.searchRegister;
      openModal('registerModal');
    }
    if (certBtn) {
      closeModal('searchModal');
      openStaffCertModal(certBtn.dataset.searchCert);
    }
  });

  // Newsletter Alert
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    if (!email) return;
    e.target.reset();
    showToast(`Notis takwim latihan telah didaftarkan untuk ${email}.`);
  });

  // Close Modals
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('open');
    });
  });

  // Back to Top
  document.getElementById('backToTopBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
