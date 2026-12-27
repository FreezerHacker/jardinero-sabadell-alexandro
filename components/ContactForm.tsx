"use client";

import Link from "next/link";
import { useState } from "react";
import { site, telHref } from "@/lib/site";
import { services } from "@/lib/services";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "No se ha podido enviar el mensaje.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se ha podido enviar el mensaje.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" role="status">
        <h2 className="h3">Mensaje enviado</h2>
        <p>Te contestamos lo antes posible. Si es urgente, llama al <a href={telHref}>{site.phoneDisplay}</a>.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
      <div className="field">
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" autoComplete="name" required maxLength={80} />
      </div>
      <div className="field">
        <label htmlFor="telefono">Teléfono</label>
        <input id="telefono" name="telefono" type="tel" autoComplete="tel" inputMode="tel" required maxLength={20} />
      </div>
      <div className="field">
        <label htmlFor="servicio">¿Qué necesitas?</label>
        <select id="servicio" name="servicio" defaultValue={defaultService}>
          <option value="">Elige una opción</option>
          {services.map((s) => (<option key={s.slug} value={s.menuName}>{s.menuName}</option>))}
          <option value="Otro">Otro trabajo</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="mensaje">Cuéntanos un poco más</label>
        <textarea id="mensaje" name="mensaje" rows={5} required maxLength={2000} />
      </div>
      <div className="field-hp" aria-hidden="true">
        <label htmlFor="web">No rellenar</label>
        <input id="web" name="web" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="field field-check">
        <input id="privacidad" name="privacidad" type="checkbox" required value="si" />
        <label htmlFor="privacidad">
          He leído la <Link href="/privacidad">política de privacidad</Link> y acepto que me
          contactéis para responder a mi consulta.
        </label>
      </div>
      {status === "error" && (
        <p className="form-error" role="alert">
          {error} Puedes llamarnos al <a href={telHref}>{site.phoneDisplay}</a>.
        </p>
      )}
      <button className="btn btn-mustard btn-block" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Enviando…" : "Enviar y que me llamen"}
      </button>
    </form>
  );
}
