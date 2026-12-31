export const SITE = {
  brandName: 'Univercode Indonesia',
  brandTagline: 'Mitra Solusi Digital End-to-End',
  description:
    'Agensi rekayasa perangkat lunak yang berfokus pada diagnosa masalah bisnis, arsitektur alur kerja, pengembangan aplikasi kustom, dan transparansi eksekusi pasca-rilis.',
  whatsappNumber: '6281234567890',
  defaultWaMessage:
    'Halo tim Univercode Indonesia, saya ingin berkonsultasi mengenai kebutuhan sistem digital bisnis kami.',
};

export interface SolutionItem {
  id: string;
  title: string;
  problemSolved: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'digitalisasi-penjualan',
    title: 'Digitalisasi Alur Penjualan & Order',
    problemSolved: 'Order masuk tercecer di chat, rekap manual rawan salah, dan status stok sulit dipantau.',
    summary:
      'Merancang sistem pemesanan terpusat yang menghubungkan katalog, validasi stok, penerbitan invoice, hingga pelacakan pengiriman dalam satu alur kerja.',
    deliverables: [
      'Audit alur penjualan & pemetaan bottleneck',
      'Portal pemesanan web / internal dashboard',
      'Integrasi notifikasi status otomatis ke WhatsApp/Email',
      'Pelatihan tim & pendampingan pasca-rilis',
    ],
    idealFor: 'Distributor, B2B supplier, dan bisnis ritel multi-cabang',
  },
  {
    id: 'otomasi-operasional',
    title: 'Otomasi Operasional & Pelaporan',
    problemSolved: 'Tim menghabiskan berjam-jam menyalin data antar spreadsheet dan menyusun laporan mingguan.',
    summary:
      'Membangun pipeline otomasi dan dashboard operasional real-time sehingga keputusan manajemen diambil berdasarkan data akurat, bukan tebakan.',
    deliverables: [
      'Diagnosa alur kerja lintas divisi',
      'Sistem persetujuan (approval) berjenjang & audit log',
      'Sinkronisasi data terpusat & ekspor laporan otomatis',
      'SLA pemeliharaan & monitoring berkala',
    ],
    idealFor: 'Perusahaan jasa, logistik, dan operasional menengah',
  },
  {
    id: 'aplikasi-kustom',
    title: 'Aplikasi Bisnis & Portal Klien Kustom',
    problemSolved: 'Software SaaS siap pakai terlalu kaku untuk aturan bisnis spesifik dan biaya per-kursinya membengkak.',
    summary:
      'Pengembangan aplikasi web atau portal klien khusus yang disesuaikan penuh dengan aturan bisnis Anda, dengan arsitektur yang siap tumbuh.',
    deliverables: [
      'Blueprint arsitektur & prototipe interaktif',
      'Pengembangan full-stack dengan isolasi hak akses',
      'Dokumentasi teknis & serah terima source code',
      'Garansi perbaikan bug pasca-rilis & opsi retainer',
    ],
    idealFor: 'Bisnis bertumbuh dengan SOP unik atau kebutuhan integrasi khusus',
  },
];

export interface CaseStudy {
  slug: string;
  title: string;
  clientLabel: string;
  permissionBadge: string;
  sector: string;
  duration: string;
  initialProblem: string;
  solutionArchitecture: string;
  measuredResults: string[];
  stackHighlights: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'portal-distribusi-b2b',
    title: 'Sentralisasi Order & Tagihan Distributor Bahan Bangunan',
    clientLabel: 'PT Sinar Karya Distribusi (Disetujui Klien)',
    permissionBadge: 'Studi Kasus Diizinkan Klien',
    sector: 'Distribusi B2B',
    duration: '8 Minggu',
    initialProblem:
      'Lebih dari 120 toko mitra mengirim order via WhatsApp ke 4 admin berbeda. Rekap faktur terlambat 2 hari dan sering terjadi selisih stok gudang.',
    solutionArchitecture:
      'Kami merancang portal pemesanan B2B berbasis web dengan harga berjenjang per tier toko, validasi stok real-time sebelum order dikunci, serta notifikasi status pengiriman otomatis.',
    measuredResults: [
      'Waktu rekap order harian turun dari 3,5 jam menjadi 15 menit',
      'Selisih pencatatan stok antar gudang berkurang 92% dalam 60 hari',
      '78% toko mitra beralih melakukan pemesanan mandiri lewat portal',
    ],
    stackHighlights: ['Portal Web B2B', 'Role-Based Access', 'Audit Log Stok'],
  },
  {
    slug: 'otomasi-persetujuan-proyek',
    title: 'Portal Transparansi Proyek & Persetujuan Revisi Agensi',
    clientLabel: 'Studio Arsitektur Ruang Nusantara (Disetujui Klien)',
    permissionBadge: 'Studi Kasus Diizinkan Klien',
    sector: 'Jasa Profesional',
    duration: '6 Minggu',
    initialProblem:
      'Klien sering menanyakan progres desain lewat berbagai grup chat, sementara keterlambatan materi dari klien kerap disalahartikan sebagai kelalaian tim internal.',
    solutionArchitecture:
      'Membangun portal klien invite-only dengan pelacakan milestone terstruktur, label penanggung jawab kendala (Menunggu Tim vs Menunggu Klien), dan sistem persetujuan versi desain.',
    measuredResults: [
      'Frekuensi rapat klarifikasi mendadak berkurang hingga 60%',
      'Jejak persetujuan revisi tercatat rapi dengan stempel waktu WIB',
      'Rata-rata waktu tunggu materi dari klien membaik 2,4 hari kerja',
    ],
    stackHighlights: ['Invite-Only Auth', 'Versioned Approval', 'Notifikasi Outbox'],
  },
  {
    slug: 'sistem-antrean-bengkel',
    title: 'Digitalisasi Work Order & Estimasi Servis Armada',
    clientLabel: 'Proyek Konsep Tervalidasi (Anonim / Demo)',
    permissionBadge: 'Proyek Konsep — Data Anonim',
    sector: 'Otomotif & Armada',
    duration: '5 Minggu',
    initialProblem:
      'Manajer armada kesulitan memantau unit kendaraan yang sedang diservis, estimasi biaya tambahan, dan histori pergantian suku cadang.',
    solutionArchitecture:
      'Menyusun sistem tiket work order terintegrasi dengan alur persetujuan Change Request digital sebelum teknisi melakukan penggantian komponen di luar estimasi awal.',
    measuredResults: [
      'Persetujuan biaya tambahan tercatat transparan sebelum eksekusi',
      'Histori servis per nomor polisi dapat diaudit dalam hitungan detik',
      'Estimasi waktu selesai unit lebih akurat bagi koordinator armada',
    ],
    stackHighlights: ['Tiket Work Order', 'Change Request Flow', 'Histori Unit'],
  },
];

export interface PricingTier {
  name: string;
  priceLabel: string;
  subtitle: string;
  revisions: string;
  timeline: string;
  included: string[];
  excluded: string[];
  recommended?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Paket Fondasi Solusi',
    priceLabel: 'Mulai dari Rp 12 jt',
    subtitle: 'Cocok untuk digitalisasi satu alur kerja inti atau landing page + sistem intake terstruktur.',
    revisions: 'Maks. 2 putaran revisi terstruktur',
    timeline: '3–4 Minggu',
    included: [
      'Sesi diagnosa alur bisnis & pemetaan kebutuhan',
      'Desain UI/UX responsif & aksesibel',
      'Pengembangan aplikasi inti + integrasi WhatsApp',
      'Deployment & dokumentasi penggunaan',
    ],
    excluded: [
      'Biaya domain, server cloud, & layanan pihak ketiga',
      'Integrasi ERP/akuntansi kustom kompleks',
    ],
  },
  {
    name: 'Paket Sistem Operasional',
    priceLabel: 'Mulai dari Rp 25 jt',
    subtitle: 'Untuk bisnis yang membutuhkan portal multi-peran, dashboard operasional, dan pelacakan transparan.',
    revisions: 'Maks. 3 putaran revisi terstruktur',
    timeline: '6–8 Minggu',
    recommended: true,
    included: [
      'Blueprint arsitektur & pemodelan hak akses',
      'Portal pengguna + panel admin ringan',
      'Notifikasi transaksional & audit log perubahan',
      'Garansi perbaikan bug 30 hari pasca-rilis',
    ],
    excluded: [
      'Biaya infrastruktur cloud & kredit API eksternal',
      'Aplikasi mobile native (iOS/Android)',
    ],
  },
  {
    name: 'Paket Kustom & Retainer',
    priceLabel: 'Sesuai Lingkup (Custom)',
    subtitle: 'Solusi berskala penuh dengan integrasi sistem lama dan pendampingan teknis berkelanjutan.',
    revisions: 'Disesuaikan per fase milestone',
    timeline: 'Berdasarkan Blueprint',
    included: [
      'Audit sistem eksisting & migrasi data terencana',
      'Pengembangan bertahap berbasis milestone',
      'SLA respon operasional & pemeliharaan bulanan',
      'Akses penuh ke Portal Klien selama pengerjaan',
    ],
    excluded: [
      'Perubahan lingkup di luar Scope of Work (ditangani via Change Request)',
    ],
  },
];

export const DIFFERENTIATORS = [
  {
    code: '01',
    title: 'Diagnosa Sebelum Kode',
    desc: 'Kami tidak langsung menawarkan template. Setiap proyek dimulai dari memetakan akar masalah operasional agar sistem yang dibangun benar-benar dipakai tim Anda.',
  },
  {
    code: '02',
    title: 'Transparansi Siklus Penuh',
    desc: 'Melalui Portal Klien, Anda memantau milestone, tautan staging, kendala berlabel penanggung jawab, hingga stempel waktu pembaruan secara terbuka.',
  },
  {
    code: '03',
    title: 'Lingkup & Biaya Terkunci',
    desc: 'Jasa pengerjaan dipisah jelas dari biaya pihak ketiga (domain/server). Batas revisi dan pengecualian fitur disepakati di awal agar terhindar dari biaya tersembunyi.',
  },
];
