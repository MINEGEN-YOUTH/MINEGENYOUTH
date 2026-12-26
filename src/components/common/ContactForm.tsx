"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Check, AlertCircle, Send } from "lucide-react";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const SUBJECTS = [
  "Partnership / collaboration",
  "Geological consulting",
  "Mining supplies & services",
  "Membership enquiry",
  "Community enquiry",
  "General enquiry",
];

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    organisation: "",
    subject: SUBJECTS[0],
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function validate(): Errors {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.email.trim()) e.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email address.";
    if (!form.subject) e.subject = "Please select a subject.";
    if (!form.message.trim()) e.message = "Please enter a message.";
    else if (form.message.trim().length < 20)
      e.message = "Message must be at least 20 characters.";
    return e;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    if (!form.consent) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    // Simulated submission — wire to real endpoint or email service in production.
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", organisation: "", subject: SUBJECTS[0], message: "", consent: false });
    }, 900);
  }

  if (status === "success") {
    return (
      <div className="bg-ink-850 border border-copper-700 rounded-[18px] p-10 text-center">
        <div className="w-14 h-14 mx-auto rounded-[14px] border border-copper-500 flex items-center justify-center text-copper-400 mb-5">
          <Check className="w-7 h-7" />
        </div>
        <h3 className="font-display text-2xl text-fg-light">Message received</h3>
        <p className="body-text mt-3 max-w-md mx-auto">
          Thank you for reaching out. A member of the relevant team will respond
          within two business days. For urgent operational or community matters,
          please use the phone numbers listed alongside this form.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-copper-400 hover:text-copper-300 transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="bg-ink-850 border border-ink-700 rounded-[18px] p-7 md:p-9">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field
          label="Full name"
          required
          error={errors.name}
        >
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="ngm-input"
            placeholder="Amina Hassan"
            aria-invalid={!!errors.name}
          />
        </Field>
        <Field label="Email" required error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="ngm-input"
            placeholder="amina@example.com"
            aria-invalid={!!errors.email}
          />
        </Field>
        <Field label="Organisation">
          <input
            type="text"
            value={form.organisation}
            onChange={(e) => setForm({ ...form, organisation: e.target.value })}
            className="ngm-input"
            placeholder="Company / community / agency"
          />
        </Field>
        <Field label="Subject" required error={errors.subject}>
          <select
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="ngm-input"
            aria-invalid={!!errors.subject}
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s} className="bg-ink-850">
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Message" required error={errors.message}>
          <textarea
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="ngm-input min-h-[160px] resize-y"
            placeholder="Tell us a bit about what you are working on or what you need…"
            aria-invalid={!!errors.message}
          />
        </Field>
      </div>

      <label className="mt-6 flex items-start gap-3 cursor-pointer group">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          className="mt-1 w-4 h-4 accent-copper-500"
        />
        <span className="text-xs text-fg-muted leading-relaxed">
          I consent to MINEGEN YOUTH processing the information above to respond
          to this enquiry, in line with the privacy notice. I understand this is
          a demo form and no data is transmitted or stored.
        </span>
      </label>

      {status === "error" && !form.consent && (
        <div className="mt-4 flex items-center gap-2 text-sm text-oxide-500">
          <AlertCircle className="w-4 h-4" />
          Please consent before submitting.
        </div>
      )}

      <div className="mt-7">
        <Button type="submit" variant="primary" size="lg" className="w-full md:w-auto">
          {status === "submitting" ? "Sending…" : "Send message"}
          <Send className="w-4 h-4" />
        </Button>
      </div>

      <style>{`
        .ngm-input {
          width: 100%;
          background: var(--color-ink-900);
          border: 1px solid var(--color-ink-600);
          color: var(--color-fg-light);
          padding: 0.75rem 0.9rem;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          transition: border-color 0.2s, background 0.2s;
          border-radius: 2px;
        }
        .ngm-input::placeholder { color: var(--color-fg-muted); opacity: 0.6; }
        .ngm-input:focus {
          outline: none;
          border-color: var(--color-copper-500);
          background: var(--color-ink-950);
        }
        .ngm-input[aria-invalid="true"] {
          border-color: var(--color-oxide-500);
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-fg-soft mb-2">
        {label} {required && <span className="text-copper-400">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-oxide-500 flex items-center gap-1.5">
          <AlertCircle className="w-3 h-3" /> {error}
        </p>
      )}
    </div>
  );
}
