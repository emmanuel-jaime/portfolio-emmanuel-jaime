"use client";

import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { validateContact, type ContactErrors, type ContactInput } from "@/lib/validations";

const initial: ContactInput = { name: "", email: "", subject: "", message: "", company: "" };

export function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [state, setState] = useState<"idle" | "loading" | "success" | "fallback">("idle");

  function update(field: keyof ContactInput, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setState("loading");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      if (!response.ok) throw new Error("Contact service unavailable");
      setValues(initial); setState("success");
    } catch {
      setState("fallback");
      const body = `Hola Enrique,\n\n${values.message}\n\nContacto: ${values.name} (${values.email})`;
      window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    }
  }

  if (state === "success") {
    return <div className="form-success" role="status"><CheckCircle2 size={32} /><h3>Mensaje enviado</h3><p>Gracias por escribir. Te responderé a la brevedad.</p><button className="text-link" type="button" onClick={() => setState("idle")}>Enviar otro mensaje</button></div>;
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-row">
        <Field label="Nombre" name="name" value={values.name} error={errors.name} onChange={update} autoComplete="name" />
        <Field label="Correo" name="email" type="email" value={values.email} error={errors.email} onChange={update} autoComplete="email" />
      </div>
      <Field label="Asunto" name="subject" value={values.subject} error={errors.subject} onChange={update} />
      <div className="field">
        <label htmlFor="message">Mensaje</label>
        <textarea id="message" value={values.message} onChange={(event) => update("message", event.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} placeholder="Contame sobre la oportunidad, proyecto o idea…" rows={6} />
        {errors.message ? <span className="field-error" id="message-error">{errors.message}</span> : null}
      </div>
      <div className="honeypot" aria-hidden="true"><label htmlFor="company">Empresa</label><input id="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={(event) => update("company", event.target.value)} /></div>
      <button className="button button-primary submit-button" disabled={state === "loading"} type="submit">
        {state === "loading" ? <><LoaderCircle className="spin" size={18} /> Enviando…</> : <>Enviar mensaje <ArrowUpRight size={18} /></>}
      </button>
      <p className="form-note">Sin credenciales en el navegador. Si el servicio no está configurado, se abrirá tu aplicación de correo.</p>
    </form>
  );
}

type FieldProps = { label: string; name: keyof ContactInput; value: string; error?: string; type?: string; autoComplete?: string; onChange: (field: keyof ContactInput, value: string) => void };
function Field({ label, name, value, error, type = "text", autoComplete, onChange }: FieldProps) {
  return <div className="field"><label htmlFor={name}>{label}</label><input id={name} name={name} type={type} value={value} autoComplete={autoComplete} onChange={(event) => onChange(name, event.target.value)} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} placeholder={name === "name" ? "Tu nombre" : name === "email" ? "nombre@empresa.com" : "¿Sobre qué te gustaría conversar?"} />{error ? <span className="field-error" id={`${name}-error`}>{error}</span> : null}</div>;
}
