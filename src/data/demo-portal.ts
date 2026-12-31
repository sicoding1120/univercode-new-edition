/* ==========================================================================
   EPIC 2 — Demo Portal Tanpa Login (US-2.1)
   Data Contoh STATIS — Tidak ada koneksi ke database asli.
   ========================================================================== */

export type MilestoneStatus = 'Selesai' | 'Dikerjakan' | 'Menunggu Persetujuan' | 'Menunggu';
export type BlockerOwner = 'Menunggu Tim Dev' | 'Menunggu Klien';
export type TicketStatus = 'Dilaporkan' | 'Dikerjakan' | 'Menunggu Klien' | 'Perlu Dicek Klien' | 'Selesai';

export interface DemoMilestone {
  id: string;
  phase: string;
  title: string;
  owner: string;
  targetDate: string;
  status: MilestoneStatus;
  version: number;
  lastUpdateWib: string;
  nextScheduleWib: string;
  stagingUrl?: string;
  criteria: string;
  note: string;
}

export interface DemoBlocker {
  id: string;
  title: string;
  milestone: string;
  responsibility: BlockerOwner;
  status: TicketStatus;
  scheduleImpact: string;
  nextStep: string;
  updatedBy: string;
  updatedAtWib: string;
}

export interface DemoDiscussion {
  id: string;
  author: string;
  role: 'Developer' | 'Klien' | 'Admin';
  timestampWib: string;
  visibility: 'Dibagikan ke Klien';
  message: string;
  context: string;
}

export const DEMO_PROJECT = {
  isSampleData: true,
  sampleLabel: 'DATA CONTOH (BACA SAJA)',
  projectCode: 'PRJ-DEMO-2026',
  projectName: 'Portal Pemesanan Mitra B2B — PT Contoh Mandiri',
  clientName: 'Budi Santoso (Contoh)',
  leadDeveloper: 'Raka Pratama',
  currentPhase: 'Development (Tahap 2 dari 4)',
  warrantyUntil: '30 Hari Pasca-Rilis',
  paymentSummary: [
    { label: 'Termin 1 — DP (40%)', status: 'Lunas', dueDate: '10 Des 2026' },
    { label: 'Termin 2 — Pelunasan (60%)', status: 'Belum Dibayar', dueDate: '15 Jan 2027' },
  ],
  revisionQuota: {
    used: 1,
    total: 3,
  },
  milestones: [
    {
      id: 'MS-01',
      phase: 'UI/UX',
      title: 'Arsitektur Alur & Desain Antarmuka Portal Mitra',
      owner: 'Tim Desain & Produk',
      targetDate: '14 Des 2026',
      status: 'Selesai',
      version: 2,
      lastUpdateWib: '14 Des 2026, 16:20 WIB',
      nextScheduleWib: 'Selesai (Disetujui Klien v2)',
      stagingUrl: 'https://staging-contoh.univercode.id/ui-v2',
      criteria: 'Alur order, halaman katalog tier harga, dan mockup mobile disetujui klien.',
      note: 'Disetujui oleh Budi Santoso pada versi 2.',
    },
    {
      id: 'MS-02',
      phase: 'Development',
      title: 'Modul Katalog Tier Harga & Keranjang Order B2B',
      owner: 'Raka Pratama',
      targetDate: '28 Des 2026',
      status: 'Menunggu Persetujuan',
      version: 1,
      lastUpdateWib: '27 Des 2026, 14:15 WIB',
      nextScheduleWib: 'Menunggu tinjauan klien (target 30 Des 2026)',
      stagingUrl: 'https://staging-contoh.univercode.id/order-v1',
      criteria: 'Harga otomatis mengikuti tier toko mitra dan stok tervalidasi sebelum checkout.',
      note: 'Versi 1 telah siap di lingkungan staging untuk dicek oleh tim klien.',
    },
    {
      id: 'MS-03',
      phase: 'Testing',
      title: 'Pengujian UAT, Integrasi Invoice PDF & Notifikasi',
      owner: 'QA & Tim Dev',
      targetDate: '06 Jan 2027',
      status: 'Dikerjakan',
      version: 1,
      lastUpdateWib: '29 Des 2026, 10:00 WIB',
      nextScheduleWib: '31 Des 2026, 15:00 WIB',
      criteria: 'Seluruh skenario checkout, cetak faktur PDF, dan notifikasi email lulus uji.',
      note: 'Sedang menyusun skenario uji beban untuk 50 mitra bersamaan.',
    },
    {
      id: 'MS-04',
      phase: 'Launch',
      title: 'Peluncuran Produksi & Pelatihan Admin Gudang',
      owner: 'Tim Dev & Admin',
      targetDate: '12 Jan 2027',
      status: 'Menunggu',
      version: 1,
      lastUpdateWib: '20 Des 2026, 09:30 WIB',
      nextScheduleWib: '08 Jan 2027, 13:00 WIB',
      criteria: 'Domain produksi aktif, data awal terimpor, dan sesi pelatihan admin selesai.',
      note: 'Menunggu penyelesaian tahap Testing.',
    },
  ] as DemoMilestone[],
  blockers: [
    {
      id: 'TKT-104',
      title: 'Daftar harga tier khusus untuk 15 mitra grosir belum lengkap',
      milestone: 'MS-02 — Modul Katalog Tier Harga',
      responsibility: 'Menunggu Klien',
      status: 'Menunggu Klien',
      scheduleImpact: 'Berpotensi menggeser UAT +2 hari kerja jika belum diterima sebelum 2 Jan.',
      nextStep: 'Tim klien mengunggah file CSV harga terbaru atau mengirim via admin.',
      updatedBy: 'Raka Pratama',
      updatedAtWib: '28 Des 2026, 11:10 WIB',
    },
    {
      id: 'TKT-102',
      title: 'Penyesuaian format nomor faktur pajak pada template PDF',
      milestone: 'MS-03 — Integrasi Invoice PDF',
      responsibility: 'Menunggu Tim Dev',
      status: 'Perlu Dicek Klien',
      scheduleImpact: 'Tidak ada keterlambatan jadwal rilis.',
      nextStep: 'Klien memeriksa contoh PDF terbaru di staging dan klik Terima jika sesuai.',
      updatedBy: 'Raka Pratama',
      updatedAtWib: '29 Des 2026, 16:45 WIB',
    },
  ] as DemoBlocker[],
  discussions: [
    {
      id: 'DSC-01',
      author: 'Raka Pratama',
      role: 'Developer',
      timestampWib: '27 Des 2026, 14:20 WIB',
      visibility: 'Dibagikan ke Klien',
      context: 'MS-02 (Persetujuan v1)',
      message:
        'Halo Pak Budi, modul katalog dan kalkulasi diskon tier sudah kami unggah ke staging v1. Mohon dicoba dengan akun contoh mitra A dan mitra B.',
    },
    {
      id: 'DSC-02',
      author: 'Budi Santoso (Contoh)',
      role: 'Klien',
      timestampWib: '28 Des 2026, 09:05 WIB',
      visibility: 'Dibagikan ke Klien',
      context: 'TKT-104',
      message:
        'Terima kasih Mas Raka. Untuk daftar harga 15 mitra grosir sedang direkap tim finance kami, target besok siang kami kirimkan.',
    },
  ] as DemoDiscussion[],
};
