import { SITE } from '../data/site';

export function buildWhatsAppUrl(customMessage?: string): string {
  const msg = customMessage?.trim() || SITE.defaultWaMessage;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function trackWhatsAppClick(sourcePage: string, label: string, refCode?: string): void {
  try {
    const payload = JSON.stringify({
      event: 'wa_click',
      sourcePage,
      label,
      refCode: refCode ?? null,
      timestamp: new Date().toISOString(),
    });

    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      const queued = navigator.sendBeacon('/api/analytics', blob);
      if (queued) return;
    }

    if (typeof fetch === 'function') {
      void fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {
        // Analitik gagal tidak boleh menghalangi WhatsApp terbuka (EPIC 1)
      });
    }
  } catch {
    // Analitik gagal tidak boleh menghalangi WhatsApp terbuka (EPIC 1)
  }
}
