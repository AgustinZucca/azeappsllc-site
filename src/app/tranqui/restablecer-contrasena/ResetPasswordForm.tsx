"use client";

import { useEffect, useRef, useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { TRANQUI_SUPABASE_PUBLISHABLE_KEY, TRANQUI_SUPABASE_URL } from "@/lib/tranquiSupabase";
import { clearTokensFromAddress, useTranquiLang, type TranquiLang } from "@/lib/tranquiPageLang";

type Status = "loading" | "form" | "success" | "error";

const copy = {
  es: {
    title: "Restablecer contraseña",
    intro: "Elige una nueva contraseña para tu cuenta de Tranqui.",
    verifying: "Verificando tu enlace…",
    newPassword: "Nueva contraseña",
    hint: "Al menos 8 caracteres.",
    repeat: "Repite la contraseña",
    submit: "Cambiar contraseña",
    submitting: "Actualizando…",
    successTitle: "Contraseña actualizada",
    successBody: "Abre Tranqui e inicia sesión con tu nueva contraseña.",
    errorTitle: "No pudimos usar este enlace",
    noLink: "Para restablecer tu contraseña, usa el enlace que te enviamos por email desde la app Tranqui.",
    expired: "El enlace expiró o no es válido. Pide un enlace nuevo desde la app Tranqui con «¿Olvidaste tu contraseña?».",
    sessionExpired: "La sesión expiró. Pide un enlace nuevo desde la app Tranqui.",
    mismatch: "Las contraseñas no coinciden.",
    minLength: "La contraseña debe tener al menos 8 caracteres.",
    samePassword: "La nueva contraseña debe ser diferente a la anterior.",
    generic: "No pudimos actualizar la contraseña. Intenta de nuevo.",
  },
  en: {
    title: "Reset password",
    intro: "Choose a new password for your Tranqui account.",
    verifying: "Checking your link…",
    newPassword: "New password",
    hint: "At least 8 characters.",
    repeat: "Repeat password",
    submit: "Change password",
    submitting: "Updating…",
    successTitle: "Password updated",
    successBody: "Open Tranqui and sign in with your new password.",
    errorTitle: "We couldn't use this link",
    noLink: "To reset your password, use the link we emailed you from the Tranqui app.",
    expired: "This link has expired or isn't valid. Request a new one in the Tranqui app with “Forgot your password?”.",
    sessionExpired: "Your session expired. Request a new link in the Tranqui app.",
    mismatch: "The passwords don't match.",
    minLength: "Your password must be at least 8 characters.",
    samePassword: "Your new password must be different from the old one.",
    generic: "We couldn't update your password. Please try again.",
  },
} satisfies Record<TranquiLang, Record<string, string>>;

type ErrorKey = "noLink" | "expired" | "sessionExpired";
type FormErrorKey = "mismatch" | "minLength" | "samePassword" | "generic";


/** Reads the one-time recovery link Supabase put in the address, then removes it from the address bar. */
function readRecoveryLink() {
  const query = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.slice(1));
  return {
    code: query.get("code"),
    tokenHash: query.get("type") === "recovery" ? query.get("token_hash") : null,
    hasRecoveryToken: hash.get("type") === "recovery" && hash.has("access_token"),
    errorInLink: query.has("error") || hash.has("error"),
  };
}

export default function ResetPasswordForm() {
  const [status, setStatus] = useState<Status>("loading");
  const [errorKey, setErrorKey] = useState<ErrorKey>("expired");
  const [formError, setFormError] = useState<FormErrorKey | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const supabaseRef = useRef<SupabaseClient | null>(null);

  useEffect(() => {
    const link = readRecoveryLink();
    if (link.errorInLink) {
      setErrorKey("expired");
      setStatus("error");
      return;
    }
    if (!link.code && !link.tokenHash && !link.hasRecoveryToken) {
      setErrorKey("noLink");
      setStatus("error");
      return;
    }

    const supabase = createClient(TRANQUI_SUPABASE_URL, TRANQUI_SUPABASE_PUBLISHABLE_KEY, {
      auth: { flowType: "implicit", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
    supabaseRef.current = supabase;

    let settled = false;
    const succeed = () => {
      if (settled) return;
      settled = true;
      setStatus("form");
    };
    const fail = () => {
      if (settled) return;
      settled = true;
      setErrorKey("expired");
      setStatus("error");
    };
    const clearAddress = clearTokensFromAddress;

    const timeout = setTimeout(fail, 8000);
    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") succeed();
    });

    (async () => {
      try {
        if (link.tokenHash) {
          const { error } = await supabase.auth.verifyOtp({ token_hash: link.tokenHash, type: "recovery" });
          clearAddress();
          return error ? fail() : succeed();
        }
        if (link.code) {
          const { data, error } = await supabase.auth.exchangeCodeForSession(link.code);
          clearAddress();
          return error || !data.session ? fail() : succeed();
        }
        // Token in the address fragment: supabase-js reads it and fires PASSWORD_RECOVERY.
      } catch {
        fail();
      }
    })();

    return () => {
      clearTimeout(timeout);
      listener.subscription.unsubscribe();
    };
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password") ?? "");
    const confirm = String(form.get("confirm") ?? "");
    if (password.length < 8) return setFormError("minLength");
    if (password !== confirm) return setFormError("mismatch");

    const supabase = supabaseRef.current;
    if (!supabase) return setFormError("generic");
    setSubmitting(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        const msg = error.message.toLowerCase();
        if (msg.includes("same") || msg.includes("different")) setFormError("samePassword");
        else if (msg.includes("session") || msg.includes("expired") || msg.includes("not authenticated")) {
          setErrorKey("sessionExpired");
          setStatus("error");
        } else setFormError("generic");
        return;
      }
      setStatus("success");
      await supabase.auth.signOut();
    } catch {
      setFormError("generic");
    } finally {
      setSubmitting(false);
    }
  }

  const lang = useTranquiLang();
  if (!lang) return null;
  const t = copy[lang];

  const input =
    "w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-navy text-base focus:outline-none focus:ring-2 focus:ring-navy/40";

  return (
    <div translate="no">
      <p className="text-sm font-semibold mb-2">Tranqui</p>
      <h1>{t.title}</h1>
      <p className="text-navy/60">{t.intro}</p>
    <div className="bg-white rounded-2xl border border-navy/10 p-6 md:p-8" aria-live="polite">
      {status === "loading" && <p className="text-navy/70 mb-0">{t.verifying}</p>}

      {status === "form" && (
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="password" className="block text-navy font-medium mb-1 text-base">
              {t.newPassword}
            </label>
            <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required className={input} />
            <p className="text-navy/50 text-sm mt-1 mb-0">{t.hint}</p>
          </div>
          <div>
            <label htmlFor="confirm" className="block text-navy font-medium mb-1 text-base">
              {t.repeat}
            </label>
            <input id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={8} required className={input} />
          </div>
          {formError && (
            <p role="alert" className="text-red-700 text-base mb-0">
              {t[formError]}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="bg-navy text-cream px-5 py-3 rounded-lg font-medium hover:bg-navy-light transition-colors text-base disabled:opacity-60"
          >
            {submitting ? t.submitting : t.submit}
          </button>
        </form>
      )}

      {status === "success" && (
        <>
          <p className="font-serif text-2xl font-bold text-navy mb-2">{t.successTitle}</p>
          <p className="mb-0">{t.successBody}</p>
        </>
      )}

      {status === "error" && (
        <>
          <p className="font-serif text-2xl font-bold text-navy mb-2">{t.errorTitle}</p>
          <p className="mb-0">{t[errorKey]}</p>
        </>
      )}
    </div>
    </div>
  );
}
