import { useEffect, useState } from 'preact/hooks';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';

type StylePref = 'awam' | 'alur' | 'teknis';
type Readiness = 'ide' | 'fitur' | 'brief';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface StoredState {
  step: 1 | 2 | 3;
  stylePref: StylePref | null;
  readiness: Readiness | null;
  refCode: string;
  messages: ChatMessage[];
}

const MAX_GUEST_MESSAGES = 6;
const STORAGE_KEY = 'wtow_kompas_v1';

function generateRefCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'REF-';
  for (let i = 0; i < 4; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

const STYLE_LABELS: Record<StylePref, string> = {
  awam: 'Saya awam, jelaskan dari sisi bisnis saja',
  alur: 'Paham dasarnya, fokus ke alur dan fitur',
  teknis: 'Paham teknis, siap bahas arsitektur & integrasi',
};

const READINESS_LABELS: Record<Readiness, string> = {
  ide: 'Baru punya masalah atau ide kasar',
  fitur: 'Sudah ada gambaran fitur utama',
  brief: 'Sudah punya brief atau sistem lama yang ingin dikembangkan',
};

const STARTER_PROMPTS = [
  'Masalah utama kami masih rekap manual via WhatsApp & Excel',
  'Kami butuh portal klien agar progres & revisi tidak tercecer',
  'Bagaimana tahapan diagnosa awal sebelum mulai coding?',
];

function buildDraftReply(prompt: string, style: StylePref | null): string {
  const tone =
    style === 'teknis'
      ? 'Secara arsitektur, kami biasanya memetakan model data, isolasi hak akses, dan jalur notifikasi terlebih dahulu.'
      : style === 'alur'
      ? 'Dari sisi alur kerja, langkah pertama adalah mengunci siapa melakukan apa agar tidak ada proses yang terputus.'
      : 'Dari sisi bisnis, fokus utamanya adalah mengurangi kerja manual berulang dan memperjelas tanggung jawab tim.';

  return `[Draf Rekomendasi Awal — Belum Final] ${tone} Untuk kebutuhan "${prompt}", kami sarankan memulai dengan sesi diagnosa singkat agar lingkup kerja, estimasi biaya, dan jadwal rilis dapat disepakati bersama tim kami via WhatsApp.`;
}

export default function KompasIsland() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [stylePref, setStylePref] = useState<StylePref | null>(null);
  const [readiness, setReadiness] = useState<Readiness | null>(null);
  const [refCode, setRefCode] = useState<string>('REF-W2W1');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showAiForBrief, setShowAiForBrief] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredState>;
        if (parsed.step === 1 || parsed.step === 2 || parsed.step === 3) setStep(parsed.step);
        if (parsed.stylePref) setStylePref(parsed.stylePref);
        if (parsed.readiness) setReadiness(parsed.readiness);
        if (parsed.refCode) setRefCode(parsed.refCode);
        if (Array.isArray(parsed.messages)) setMessages(parsed.messages);
      } else {
        setRefCode(generateRefCode());
      }
    } catch {
      setRefCode(generateRefCode());
    }
  }, []);

  useEffect(() => {
    try {
      const state: StoredState = { step, stylePref, readiness, refCode, messages };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Abaikan jika penyimpanan browser penuh
    }
  }, [step, stylePref, readiness, refCode, messages]);

  const userMsgCount = messages.filter((m) => m.role === 'user').length;
  const remainingQuota = Math.max(0, MAX_GUEST_MESSAGES - userMsgCount);

  function handleSend(textToSend?: string) {
    const trimmed = (textToSend ?? input).trim();
    if (remainingQuota <= 0) {
      setErrorMsg('Kuota simulasi tamu sudah habis. Lanjutkan diskusi melalui WhatsApp agar tim kami dapat membantu.');
      return;
    }
    if (!trimmed) {
      setErrorMsg('Tuliskan kendala bisnis Anda terlebih dahulu sebelum mengirim pesan.');
      return;
    }
    setErrorMsg('');
    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: buildDraftReply(trimmed, stylePref) },
    ];
    setMessages(nextMessages);
    if (!textToSend) setInput('');
  }

  function handleReset() {
    setStep(1);
    setStylePref(null);
    setReadiness(null);
    setMessages([]);
    setErrorMsg('');
    setShowAiForBrief(false);
    setRefCode(generateRefCode());
  }

  const waMessage = `Halo tim Univercode Indonesia, saya baru mengisi Kompas 3-Step (${refCode}). Gaya: ${
    stylePref ? STYLE_LABELS[stylePref] : '-'
  }. Kesiapan: ${readiness ? READINESS_LABELS[readiness] : '-'}. Ingin konsultasi lebih lanjut.`;

  const waHref = buildWhatsAppUrl(waMessage);

  return (
    <div class="card" aria-label="Kompas 3-Step Interaktif">
      <div class="kompas-header">
        <div>
          <span class="meta tabular" style={{ display: 'block', marginBottom: '4px' }}>
            Kompas kebutuhan — langkah {step} dari 3
          </span>
          <h2 style={{ marginBottom: 0 }}>Petakan kebutuhan Anda secara mandiri</h2>
        </div>
        <div class="kompas-header-actions">
          {step > 1 && (
            <button type="button" class="btn btn-secondary btn-sm" onClick={handleReset}>
              Mulai ulang
            </button>
          )}
          <a href="#profil-solusi" class="meta" style={{ fontWeight: 500 }}>
            Kembali ke atas
          </a>
        </div>
      </div>

      {step === 1 && (
        <div>
          <p class="meta" style={{ marginBottom: '12px' }}>
            Pilih gaya penjelasan yang paling nyaman untuk Anda:
          </p>
          <div class="kompas-options">
            {(['awam', 'alur', 'teknis'] as StylePref[]).map((key) => (
              <button
                key={key}
                type="button"
                class={`kompas-option ${stylePref === key ? 'is-selected' : ''}`}
                onClick={() => {
                  setStylePref(key);
                  setStep(2);
                }}
              >
                <span>{STYLE_LABELS[key]}</span>
                <span class="meta">Pilih</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <p class="meta" style={{ marginBottom: '12px' }}>
            Di tahap mana kesiapan proyek Anda saat ini?
          </p>
          <div class="kompas-options">
            {(['ide', 'fitur', 'brief'] as Readiness[]).map((key) => (
              <button
                key={key}
                type="button"
                class={`kompas-option ${readiness === key ? 'is-selected' : ''}`}
                onClick={() => {
                  setReadiness(key);
                  setStep(3);
                }}
              >
                <span>{READINESS_LABELS[key]}</span>
                <span class="meta">Lanjut</span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: '16px' }}>
            <button type="button" class="btn btn-secondary btn-sm" onClick={() => setStep(1)}>
              Kembali ke langkah 1
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <div class="kompas-summary">
            <span class="badge badge-info tabular">{refCode}</span>
            <span class="meta">
              {stylePref ? STYLE_LABELS[stylePref] : ''} ·{' '}
              {readiness ? READINESS_LABELS[readiness] : ''}
            </span>
          </div>

          {readiness === 'brief' && !showAiForBrief ? (
            <div class="kompas-brief-block">
              <p class="prose">
                Karena Anda sudah memiliki brief atau sistem lama, jalur tercepat adalah langsung
                membahas ruang lingkup dan arsitektur bersama tim kami.
              </p>
              <div class="kompas-cta-row">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="pill-btn pill-btn-accent"
                  onClick={() => trackWhatsAppClick(window.location.pathname, 'kompas_brief_wa', refCode)}
                >
                  <span>Lanjut WhatsApp ({refCode})</span>
                  <span class="pill-btn-circle" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M7 17 17 7"></path>
                      <path d="M7 7h10v10"></path>
                    </svg>
                  </span>
                </a>
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  onClick={() => setShowAiForBrief(true)}
                >
                  Buka simulasi draf awal
                </button>
              </div>
            </div>
          ) : (
            <div class="kompas-ai-box">
              <div class="kompas-ai-banner">
                <span class="badge badge-warn">Draf rekomendasi awal (belum final)</span>
                <span class="meta tabular">Sisa kuota tamu: {remainingQuota}/{MAX_GUEST_MESSAGES}</span>
              </div>
              <p class="meta" style={{ margin: '12px 0 16px' }}>
                Asisten ini membantu merumuskan ringkasan awal. Harga pasti, jadwal rilis, dan
                kesepakatan final hanya ditetapkan bersama tim kami via WhatsApp.
              </p>

              <div class="kompas-starters">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    class="btn btn-secondary btn-sm"
                    disabled={remainingQuota <= 0}
                    onClick={() => handleSend(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {messages.length > 0 && (
                <div class="kompas-chat-log" aria-live="polite">
                  {messages.map((m, idx) => (
                    <div key={idx} class="kompas-msg">
                      <span class="kompas-msg-author">
                        {m.role === 'user' ? 'Anda' : 'Asisten draf'}
                      </span>
                      <span>{m.text}</span>
                    </div>
                  ))}
                </div>
              )}

              <form
                class="kompas-input-row"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
              >
                <input
                  type="text"
                  class="kompas-input"
                  value={input}
                  onInput={(e) => {
                    setInput((e.target as HTMLInputElement).value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder={
                    remainingQuota > 0
                      ? 'Ceritakan singkat kendala bisnis Anda'
                      : 'Batas sesi tamu tercapai. Lanjutkan ke WhatsApp.'
                  }
                  disabled={remainingQuota <= 0}
                  aria-label="Pertanyaan draf awal"
                  aria-invalid={errorMsg ? 'true' : undefined}
                />
                <button
                  type="submit"
                  class="btn btn-secondary"
                  disabled={remainingQuota <= 0}
                >
                  Kirim pesan
                </button>
              </form>
              {errorMsg && (
                <p class="field-error" role="alert">
                  {errorMsg}
                </p>
              )}

              <div class="kompas-cta-row" style={{ marginTop: '16px' }}>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="pill-btn pill-btn-accent"
                  onClick={() => trackWhatsAppClick(window.location.pathname, 'kompas_ai_wa', refCode)}
                >
                  <span>Bawa {refCode} ke WhatsApp</span>
                  <span class="pill-btn-circle" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M7 17 17 7"></path>
                      <path d="M7 7h10v10"></path>
                    </svg>
                  </span>
                </a>
                <button type="button" class="btn btn-secondary btn-sm" onClick={() => setStep(2)}>
                  Ubah kesiapan
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
