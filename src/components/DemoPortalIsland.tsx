import { useState } from 'preact/hooks';
import { DEMO_PROJECT, type BlockerOwner, type MilestoneStatus } from '../data/demo-portal';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';
import logoPlanet from '../assets/logo-planet-unicode.png';

type TabKey = 'milestone' | 'kendala' | 'diskusi' | 'ringkasan';

function statusPillClasses(status: MilestoneStatus | string, onLight: boolean): string {
  if (status === 'Selesai' || status === 'Lunas') {
    return onLight
      ? 'bg-emerald-100 text-emerald-800'
      : 'bg-lavender-50 text-navy-950';
  }
  if (status === 'Menunggu Persetujuan' || status === 'Perlu Dicek Klien' || status === 'Menunggu Klien') {
    return onLight
      ? 'bg-purple-vivid text-white'
      : 'bg-white/20 text-white';
  }
  if (status === 'Belum Dibayar') {
    return 'bg-rose-100 text-rose-800';
  }
  return onLight ? 'bg-navy-950/10 text-navy-950' : 'bg-white/15 text-lavender-50';
}

export default function DemoPortalIsland() {
  const [activeTab, setActiveTab] = useState<TabKey>('milestone');
  const [blockerFilter, setBlockerFilter] = useState<'ALL' | BlockerOwner>('ALL');

  const filteredBlockers =
    blockerFilter === 'ALL'
      ? DEMO_PROJECT.blockers
      : DEMO_PROJECT.blockers.filter((b) => b.responsibility === blockerFilter);

  const waHref = buildWhatsAppUrl(
    'Halo UNIVERSE CODE, saya sudah melihat Demo Portal (data contoh) dan tertarik berdiskusi mengenai sistem serupa.'
  );

  return (
    <div class="flex flex-col gap-2">
      {/* Sample Data Bento Strip */}
      <div
        class="rounded-[16px] bg-white border border-navy-950/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        role="note"
        aria-label="Informasi Data Contoh"
      >
        <div class="flex flex-wrap items-center gap-3">
          <span class="px-3 py-1 rounded-full bg-lavender-50 text-purple-vivid text-[11px] font-medium">
            {DEMO_PROJECT.sampleLabel}
          </span>
          <span class="text-xs font-light text-slate-cool">
            Seluruh data statis (baca saja) dan tidak terhubung ke database produksi.
          </span>
        </div>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          class="uc-pill-btn uc-pill-purple shrink-0"
          onClick={() => trackWhatsAppClick(window.location.pathname, 'demo_banner_wa')}
        >
          <span>Konsultasi</span>
          <span class="uc-pill-circle" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 17 17 7"></path>
              <path d="M7 7h10v10"></path>
            </svg>
          </span>
        </a>
      </div>

      {/* Asymmetric 4-Column Project Summary Bento Header */}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
        <div class="md:col-span-2 lg:col-span-2 rounded-[16px] bg-white border border-navy-950/10 text-navy-950 p-5 md:p-6 flex flex-col justify-between gap-5 min-h-[168px]">
          <span class="text-xs font-medium tabular text-slate-cool">
            {DEMO_PROJECT.projectCode} · {DEMO_PROJECT.currentPhase}
          </span>
          <div class="flex flex-col gap-1">
            <h2 class="text-2xl font-medium tracking-[-0.03em] leading-[1.05] text-navy-950 m-0">
              {DEMO_PROJECT.projectName}
            </h2>
            <p class="text-xs font-light text-slate-cool m-0">
              Klien: {DEMO_PROJECT.clientName} · Lead: {DEMO_PROJECT.leadDeveloper}
            </p>
          </div>
        </div>

        <div class="rounded-[16px] bg-purple-vivid text-white p-5 flex flex-col justify-between min-h-[168px]">
          <span class="text-xs font-medium text-lavender-50/80">Kuota revisi</span>
          <div class="flex flex-col gap-1">
            <span class="text-3xl font-medium tracking-[-0.04em] leading-none tabular">
              {DEMO_PROJECT.revisionQuota.used} / {DEMO_PROJECT.revisionQuota.total}
            </span>
            <span class="text-xs font-light text-lavender-50/80">Sesi terpakai</span>
          </div>
        </div>

        <div class="rounded-[16px] bg-blue-deep text-white p-5 flex flex-col justify-between min-h-[168px]">
          <span class="text-xs font-medium text-lavender-50/80">Masa garansi</span>
          <div class="flex flex-col gap-1">
            <span class="text-2xl font-medium tracking-[-0.03em] leading-tight">
              {DEMO_PROJECT.warrantyUntil}
            </span>
            <span class="text-xs font-light text-lavender-50/80">Perbaikan bug pasca-rilis</span>
          </div>
        </div>
      </div>

      {/* Pill Navigation Tabs */}
      <div
        class="flex flex-wrap items-center gap-2 py-3"
        role="tablist"
        aria-label="Area Portal Klien Contoh"
      >
        {(
          [
            { key: 'milestone', label: `Milestone (${DEMO_PROJECT.milestones.length})` },
            { key: 'kendala', label: `Kendala (${DEMO_PROJECT.blockers.length})` },
            { key: 'diskusi', label: `Diskusi (${DEMO_PROJECT.discussions.length})` },
            { key: 'ringkasan', label: 'Pembayaran & Arsip' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            class={`px-4 py-2 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
              activeTab === tab.key
                ? 'bg-navy-950 text-white border-navy-950'
                : 'bg-white text-slate-cool border-navy-950/15 hover:text-navy-950'
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content — Bento Grid */}
      {activeTab === 'milestone' && (
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          {DEMO_PROJECT.milestones.map((ms, idx) => {
            const isLight = idx === 0 || idx === 3;
            const isPurple = idx === 1;
            const cls = isLight
              ? 'bg-white border border-navy-950/10 text-navy-950'
              : isPurple
              ? 'bg-purple-vivid text-white'
              : 'bg-navy-950 text-white';
            const mutedCls = isLight ? 'text-slate-cool' : 'text-lavender-50/80';

            return (
              <article
                key={ms.id}
                class={`rounded-[16px] p-5 flex flex-col justify-between gap-6 min-h-[260px] ${cls}`}
              >
                <div class="flex items-start justify-between gap-2">
                  <span class={`text-xs font-medium tabular ${mutedCls}`}>
                    {ms.id} · v{ms.version}
                  </span>
                  <span class={`px-2.5 py-1 rounded-full text-[11px] font-medium ${statusPillClasses(ms.status, isLight)}`}>
                    {ms.status}
                  </span>
                </div>

                <div class="flex flex-col gap-2">
                  <h3 class="text-xl font-medium tracking-[-0.03em] leading-[1.08] m-0">
                    {ms.title}
                  </h3>
                  <p class={`text-xs font-light leading-relaxed m-0 ${mutedCls}`}>
                    {ms.note}
                  </p>
                  <div class={`pt-3 mt-1 border-t border-current/15 text-[11px] font-light tabular ${mutedCls}`}>
                    {ms.lastUpdateWib}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {activeTab === 'kendala' && (
        <div class="flex flex-col gap-2">
          <div class="flex flex-wrap items-center gap-2 pb-1">
            <span class="text-xs font-light text-slate-cool">Filter tanggung jawab:</span>
            {(['ALL', 'Menunggu Klien', 'Menunggu Tim Dev'] as const).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={blockerFilter === f}
                class={`px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                  blockerFilter === f
                    ? 'bg-purple-vivid text-white border-purple-vivid'
                    : 'bg-white text-slate-cool border-navy-950/15 hover:text-navy-950'
                }`}
                onClick={() => setBlockerFilter(f)}
              >
                {f === 'ALL' ? 'Semua' : f}
              </button>
            ))}
          </div>

          {filteredBlockers.length === 0 ? (
            <div class="rounded-[16px] bg-white border border-navy-950/10 p-10 flex flex-col items-center text-center gap-4">
              <div class="p-4 rounded-[16px] bg-navy-950">
                <img
                  src={logoPlanet.src}
                  alt="Logo planet UNIVERSE CODE"
                  width="106"
                  height="76"
                  decoding="async"
                />
              </div>
              <h3 class="text-xl font-medium text-navy-950 m-0">Tidak ada kendala pada filter ini</h3>
              <button
                type="button"
                class="uc-pill-btn uc-pill-navy"
                onClick={() => setBlockerFilter('ALL')}
              >
                <span>Tampilkan semua</span>
              </button>
            </div>
          ) : (
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
              {filteredBlockers.map((item, idx) => {
                const isLight = idx % 2 === 0;
                const cls = isLight
                  ? 'bg-white border border-navy-950/10 text-navy-950'
                  : 'bg-navy-950 text-white';
                const mutedCls = isLight ? 'text-slate-cool' : 'text-lavender-50/80';

                return (
                  <article
                    key={item.id}
                    class={`rounded-[16px] p-5 md:p-6 flex flex-col justify-between gap-5 min-h-[240px] ${cls}`}
                  >
                    <div class="flex flex-wrap items-start justify-between gap-2">
                      <span class={`text-xs font-medium tabular ${mutedCls}`}>
                        {item.id} · {item.milestone}
                      </span>
                      <div class="flex flex-wrap gap-1.5">
                        <span class={`px-2.5 py-1 rounded-full text-[11px] font-medium ${statusPillClasses(item.responsibility, isLight)}`}>
                          {item.responsibility}
                        </span>
                        <span class={`px-2.5 py-1 rounded-full text-[11px] font-medium ${statusPillClasses(item.status, isLight)}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>

                    <div class="flex flex-col gap-2">
                      <h3 class="text-xl font-medium tracking-[-0.03em] leading-[1.08] m-0">
                        {item.title}
                      </h3>
                      <p class={`text-xs font-light m-0 ${mutedCls}`}>
                        Dampak: {item.scheduleImpact}
                      </p>
                      <p class={`text-xs font-light m-0 ${mutedCls}`}>
                        Langkah berikut: {item.nextStep}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'diskusi' && (
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
          {DEMO_PROJECT.discussions.map((d, idx) => {
            const isLight = idx % 2 === 0;
            const cls = isLight
              ? 'bg-white border border-navy-950/10 text-navy-950'
              : 'bg-blue-deep text-white';
            const mutedCls = isLight ? 'text-slate-cool' : 'text-lavender-50/80';

            return (
              <article key={d.id} class={`rounded-[16px] p-5 md:p-6 flex flex-col justify-between gap-4 min-h-[200px] ${cls}`}>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="text-sm font-medium">{d.author}</span>
                    <span class={`px-2 py-0.5 rounded-full text-[11px] font-medium ${isLight ? 'bg-navy-950 text-lavender-50' : 'bg-lavender-50 text-navy-950'}`}>
                      {d.role}
                    </span>
                  </div>
                  <span class={`text-[11px] tabular ${mutedCls}`}>{d.context}</span>
                </div>
                <p class={`text-sm font-light leading-relaxed m-0 ${isLight ? 'text-navy-950/85' : 'text-lavender-50/90'}`}>
                  {d.message}
                </p>
                <span class={`text-[11px] tabular ${mutedCls}`}>{d.timestampWib}</span>
              </article>
            );
          })}
          <div class="md:col-span-2 rounded-[16px] bg-lavender-50 border border-navy-950/10 px-5 py-3 text-xs font-light text-slate-cool">
            Mode baca saja (data contoh): pengiriman komentar baru hanya tersedia untuk akun klien aktif.
          </div>
        </div>
      )}

      {activeTab === 'ringkasan' && (
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-2">
          <div class="lg:col-span-2 rounded-[16px] bg-white border border-navy-950/10 p-5 md:p-6">
            <h3 class="text-xl font-medium tracking-[-0.03em] text-navy-950 mb-4 mt-0">
              Status pembayaran (contoh)
            </h3>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead>
                  <tr class="border-b border-navy-950/10 text-slate-cool">
                    <th class="py-2 pr-4 font-medium">Termin</th>
                    <th class="py-2 pr-4 font-medium">Status</th>
                    <th class="py-2 font-medium">Jatuh tempo</th>
                  </tr>
                </thead>
                <tbody>
                  {DEMO_PROJECT.paymentSummary.map((p) => (
                    <tr class="border-b border-navy-950/10 last:border-none">
                      <td class="py-3 pr-4 text-navy-950">{p.label}</td>
                      <td class="py-3 pr-4">
                        <span class={`px-2.5 py-1 rounded-full text-[11px] font-medium ${statusPillClasses(p.status, true)}`}>
                          {p.status}
                        </span>
                      </td>
                      <td class="py-3 text-slate-cool tabular">{p.dueDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div class="lg:col-span-2 rounded-[16px] bg-navy-950 text-white p-5 md:p-6 flex flex-col justify-between gap-4">
            <h3 class="text-xl font-medium tracking-[-0.03em] text-white m-0">
              Arsip kesepakatan (contoh)
            </h3>
            <ul class="list-none p-0 m-0 flex flex-col gap-3">
              <li class="pb-3 border-b border-white/15 flex flex-col gap-0.5">
                <span class="text-sm font-medium">Scope of Work (Final v1.2)</span>
                <span class="text-xs font-light text-lavender-50/70">Terkunci sebelum pengembangan</span>
              </li>
              <li class="pb-3 border-b border-white/15 flex flex-col gap-0.5">
                <span class="text-sm font-medium">Ringkasan kebutuhan awal (REF-84K2)</span>
                <span class="text-xs font-light text-lavender-50/70">Hasil Kompas &amp; WhatsApp handover</span>
              </li>
              <li class="flex flex-col gap-0.5">
                <span class="text-sm font-medium">Panduan admin &amp; checklist UAT</span>
                <span class="text-xs font-light text-lavender-50/70">Tersedia saat fase pengujian</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
