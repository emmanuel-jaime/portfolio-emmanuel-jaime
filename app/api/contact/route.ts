import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/validations";

const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const LIMIT = 4;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 10_000) return NextResponse.json({ error: "Solicitud demasiado grande." }, { status: 413 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const entry = attempts.get(ip);
  if (entry && entry.resetAt > now && entry.count >= LIMIT) return NextResponse.json({ error: "Intentá nuevamente más tarde." }, { status: 429 });

  let input: ContactInput;
  try { input = (await request.json()) as ContactInput; } catch { return NextResponse.json({ error: "Datos inválidos." }, { status: 400 }); }
  const normalized: ContactInput = { name: String(input.name || "").trim(), email: String(input.email || "").trim(), subject: String(input.subject || "").trim(), message: String(input.message || "").trim(), company: String(input.company || "").trim() };
  const errors = validateContact(normalized);
  if (Object.keys(errors).length) return NextResponse.json({ error: "Revisá los campos.", fields: errors }, { status: 400 });
  attempts.set(ip, entry && entry.resetAt > now ? { ...entry, count: entry.count + 1 } : { count: 1, resetAt: now + WINDOW_MS });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  if (!apiKey || !to) return NextResponse.json({ error: "Servicio no configurado.", fallback: true }, { status: 503 });
  const safe = (value: string) => value.replace(/[<>&"']/g, (character) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#039;" })[character] || character);
  const response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to: [to], reply_to: normalized.email, subject: `[Portfolio] ${normalized.subject}`, html: `<h2>Nuevo mensaje del portfolio</h2><p><strong>Nombre:</strong> ${safe(normalized.name)}</p><p><strong>Correo:</strong> ${safe(normalized.email)}</p><p>${safe(normalized.message).replace(/\n/g, "<br>")}</p>` }) });
  if (!response.ok) return NextResponse.json({ error: "No se pudo enviar el mensaje.", fallback: true }, { status: 502 });
  return NextResponse.json({ ok: true });
}
