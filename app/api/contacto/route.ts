import nodemailer from "nodemailer";

export const runtime = "nodejs";

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Petición no válida." }, { status: 400 });

  // Honeypot: los bots rellenan este campo oculto.
  if (clean(body.web, 100)) return Response.json({ ok: true });

  const nombre = clean(body.nombre, 80);
  const telefono = clean(body.telefono, 20);
  const servicio = clean(body.servicio, 80);
  const mensaje = typeof body.mensaje === "string" ? body.mensaje.trim().slice(0, 2000) : "";

  if (!nombre || !telefono || !mensaje || body.privacidad !== "si") {
    return Response.json({ error: "Faltan campos obligatorios." }, { status: 422 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return Response.json(
      { error: "El formulario todavía no está activo." },
      { status: 503 },
    );
  }

  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"Web Alexandro" <${SMTP_USER}>`,
      to: CONTACT_TO || SMTP_USER,
      subject: `Nuevo contacto web: ${nombre}`,
      text: `Nombre: ${nombre}\nTeléfono: ${telefono}\nServicio: ${servicio || "-"}\n\n${mensaje}`,
    });
  } catch {
    return Response.json({ error: "No se ha podido enviar el mensaje." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
