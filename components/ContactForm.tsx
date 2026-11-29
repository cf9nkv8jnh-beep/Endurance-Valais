"use client";

import type { FormEvent } from "react";
import { t } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Petit formulaire de contact. Sans serveur d'envoi d'e-mails pour l'instant :
 * il ouvre la messagerie du visiteur avec le message déjà rempli.
 */
export default function ContactForm({ email, labels }: { email: string; labels: Dictionary["contact"] }) {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name"));
    const subject = t(labels.subject, { name });
    const body = `${data.get("message")}\n\n— ${name} (${data.get("email")})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const fieldClass =
    "mt-2 w-full rounded-md border border-gray-300 bg-white px-4 py-3 font-light outline-none transition-colors duration-200 focus:border-black";
  const labelClass = "block text-xs uppercase tracking-[0.2em] text-gray-600";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className={labelClass}>
          {labels.name}
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className={labelClass}>
          {labels.email}
          <input name="email" type="email" required autoComplete="email" className={fieldClass} />
        </label>
      </div>
      <label className={labelClass}>
        {labels.message}
        <textarea name="message" required rows={6} className={`${fieldClass} resize-y`} />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <button
          type="submit"
          className="btn btn-noir"
        >
          {labels.send}
        </button>
        <p className="text-xs text-gray-500">{labels.sendNote}</p>
      </div>
    </form>
  );
}
