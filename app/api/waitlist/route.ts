export const runtime = "nodejs";

function isValidEmail(email: unknown) {
  if (typeof email !== "string") return false;
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export async function POST(req: Request) {
  const formId = process.env.FORMSPREE_FORM_ID;
  const endpoint =
    process.env.FORMSPREE_ENDPOINT ||
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ||
    (formId ? `https://formspree.io/f/${formId}` : null);

  if (!endpoint) {
    return Response.json(
      { ok: false, error: "Missing FORMSPREE_FORM_ID or FORMSPREE_ENDPOINT" },
      { status: 500 },
    );
  }

  let body: any = null;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const email = body?.email;
  const pricing = body?.pricing;

  if (!isValidEmail(email)) {
    return Response.json({ ok: false, error: "Invalid email" }, { status: 400 });
  }

  // Forward to Formspree for storage/notifications. This stays server-side (no client secret exposure).
  const resp = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      email,
      pricing_preference: pricing ?? null,
      source: "receiptiq-mvp",
    }),
  });

  if (!resp.ok) {
    let details: string | null = null;
    try {
      details = await resp.text();
    } catch {
      // ignore
    }
    return Response.json(
      { ok: false, error: "Upstream error", status: resp.status, details },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}

