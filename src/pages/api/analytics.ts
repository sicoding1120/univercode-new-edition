import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json().catch(() => null);
    if (body && typeof body === 'object') {
      console.info(
        JSON.stringify({
          type: 'analytics_event',
          event: body.event ?? 'wa_click',
          sourcePage: body.sourcePage ?? '/',
          label: body.label ?? 'unknown',
          refCode: body.refCode ?? null,
          receivedAt: new Date().toISOString(),
        })
      );
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 202,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
