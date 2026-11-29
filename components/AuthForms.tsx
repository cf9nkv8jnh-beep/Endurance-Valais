"use client";

import { useSearchParams } from "next/navigation";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

// ============================================================================
//  Connexion / création de compte : VERSION VISUELLE UNIQUEMENT.
//  Aucune donnée n'est envoyée ni enregistrée (pas de base de données, pas de
//  stockage de mot de passe). La validation se fait seulement dans le navigateur,
//  puis un message « bientôt disponible » s'affiche.
// ============================================================================

type Labels = Dictionary["account"];
type Tab = "signin" | "signup";
type Errors = Record<string, string>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthForms({ labels }: { labels: Labels }) {
  // ?mode=inscription ouvre directement l'onglet « Créer un compte »
  const initialTab: Tab = useSearchParams().get("mode") === "inscription" ? "signup" : "signin";
  const [tab, setTab] = useState<Tab>(initialTab);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  const switchTab = (next: Tab) => {
    setTab(next);
    setErrors({});
    setDone(false);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const found: Errors = {};

    // Champs obligatoires
    const required = tab === "signin" ? ["email", "password"] : ["firstName", "lastName", "email", "password", "confirmPassword"];
    for (const field of required) if (!data[field]?.trim()) found[field] = labels.required;

    // Format de l'e-mail
    if (data.email && !EMAIL_PATTERN.test(data.email.trim())) found.email = labels.invalidEmail;

    if (tab === "signup") {
      if (data.password && data.confirmPassword && data.password !== data.confirmPassword) {
        found.confirmPassword = labels.mismatch;
      }
      if (!data.terms) found.terms = labels.termsRequired;
    }

    setErrors(found);
    // Rien n'est envoyé : on affiche seulement le message provisoire
    setDone(Object.keys(found).length === 0);
  };

  const tabClass = (active: boolean) =>
    `flex-1 border-b-2 pb-3 text-xs uppercase tracking-[0.2em] transition ${
      active ? "border-black font-semibold text-black" : "border-gray-200 font-light text-gray-500 hover:text-black"
    }`;

  return (
    <div>
      <div role="tablist" className="mb-8 flex">
        <button type="button" role="tab" aria-selected={tab === "signin"} onClick={() => switchTab("signin")} className={tabClass(tab === "signin")}>
          {labels.tabSignIn}
        </button>
        <button type="button" role="tab" aria-selected={tab === "signup"} onClick={() => switchTab("signup")} className={tabClass(tab === "signup")}>
          {labels.tabSignUp}
        </button>
      </div>

      <form key={tab} onSubmit={onSubmit} noValidate className="space-y-5">
        {tab === "signup" && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="firstName" label={labels.firstName} error={errors.firstName} autoComplete="given-name" />
            <Field name="lastName" label={labels.lastName} error={errors.lastName} autoComplete="family-name" />
          </div>
        )}
        <Field name="email" type="email" label={labels.email} error={errors.email} autoComplete="email" />
        <PasswordField
          name="password"
          label={labels.password}
          error={errors.password}
          labels={labels}
          autoComplete={tab === "signin" ? "current-password" : "new-password"}
        />

        {tab === "signin" ? (
          // « Mot de passe oublié ? » : sans action pour l'instant
          <button type="button" className="text-sm text-gray-600 underline underline-offset-4 hover:text-black">
            {labels.forgot}
          </button>
        ) : (
          <>
            <PasswordField
              name="confirmPassword"
              label={labels.confirmPassword}
              error={errors.confirmPassword}
              labels={labels}
              autoComplete="new-password"
            />
            <div>
              <label className="flex items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  name="terms"
                  aria-invalid={!!errors.terms}
                  className="mt-0.5 h-4 w-4 accent-black"
                />
                {labels.terms}
              </label>
              {errors.terms && <p className="mt-1 text-xs text-rouge">{errors.terms}</p>}
            </div>
          </>
        )}

        <button
          type="submit"
          className="btn btn-noir w-full"
        >
          {tab === "signin" ? labels.signInButton : labels.signUpButton}
        </button>

        {done && (
          <p role="status" className="rounded-md border border-rouge bg-rouge-clair px-4 py-3 text-center text-sm">
            {labels.comingSoon}
          </p>
        )}
      </form>
    </div>
  );
}

const inputClass =
  "mt-2 w-full rounded-md border bg-white px-4 py-3 font-light outline-none transition-colors duration-200 focus:border-black aria-[invalid=true]:border-rouge";

/** Champ texte avec libellé et message d'erreur. */
function Field({
  name,
  label,
  error,
  type = "text",
  autoComplete,
  trailing,
}: {
  name: string;
  label: string;
  error?: string;
  type?: string;
  autoComplete?: string;
  trailing?: ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-xs uppercase tracking-[0.2em] text-gray-600">
        {label} <span aria-hidden>*</span>
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputClass} border-gray-300 ${trailing ? "pr-12" : ""}`}
        />
        {trailing}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-rouge">
          {error}
        </p>
      )}
    </div>
  );
}

/** Champ mot de passe masqué, avec un bouton pour l'afficher ou le cacher. */
function PasswordField({
  labels,
  ...props
}: {
  name: string;
  label: string;
  error?: string;
  autoComplete: string;
  labels: Labels;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <Field
      {...props}
      type={visible ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? labels.hidePassword : labels.showPassword}
          aria-pressed={visible}
          className="absolute bottom-0 right-0 top-2 flex w-12 items-center justify-center text-gray-500 hover:text-black"
        >
          {visible ? <EyeOff aria-hidden className="h-5 w-5" strokeWidth={1.5} /> : <Eye aria-hidden className="h-5 w-5" strokeWidth={1.5} />}
        </button>
      }
    />
  );
}
