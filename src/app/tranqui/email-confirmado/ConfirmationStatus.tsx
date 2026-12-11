"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createClient, type EmailOtpType } from "@supabase/supabase-js";
import { TRANQUI_SUPABASE_PUBLISHABLE_KEY, TRANQUI_SUPABASE_URL } from "@/lib/tranquiSupabase";
import { clearTokensFromAddress, useTranquiLang } from "@/lib/tranquiPageLang";

const APP_STORE_URL = "https://apps.apple.com/us/app/tranqui-bienestar-emocional/id6757107339";

/** Confirmation link types this page accepts (`email` for sign-up, `signup` from older templates, `email_change`). */
const CONFIRM_TYPES: EmailOtpType[] = ["email", "signup", "email_change"];

type Status = "verifying" | "confirmed" | "failed";

const copy = {
  es: {
    verifying: "Confirmando tu email…",
    alt: "Capi, la mascota de Tranqui",
    confirmedTitle: "Email confirmado",
    confirmedBody: "Tu email quedó confirmado. Ya puedes volver a Tranqui y empezar a usarla.",
    failedTitle: "No pudimos confirmar tu email",
    failedBody:
      "El enlace expiró o ya se usó. Abre Tranqui e inicia sesión; si te lo pide, solicita un nuevo email de confirmación.",
    appStore: "Abrir en la App Store",
  },
  en: {
    verifying: "Confirming your email…",
    alt: "Capi, the Tranqui mascot",
    confirmedTitle: "Email confirmed",
    confirmedBody: "Your email is confirmed. You can go back to Tranqui and start using it.",
    failedTitle: "We couldn't confirm your email",
    failedBody:
      "This link has expired or was already used. Open Tranqui and sign in; if asked, request a new confirmation email.",
    appStore: "Open in the App Store",
  },
};


/**
 * The confirmation email links here with ?token_hash=…&type=email. The email is
 * only confirmed once this page calls verifyOtp, so link scanners that merely
 * open the URL do not use up the token. Older links may arrive already verified
 * by Supabase, with tokens or an error in the address instead.
 */
export default function ConfirmationStatus() {
  const [status, setStatus] = useState<Status>("verifying");

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const tokenHash = query.get("token_hash");
    const type = query.get("type") as EmailOtpType | null;
    const hasError = ["error", "error_code"].some((k) => query.has(k) || hash.has(k));
    if (window.location.search || window.location.hash) clearTokensFromAddress();

    const verify = async (): Promise<Status> => {
      if (hasError) return "failed";
      if (!tokenHash) return "confirmed"; // Supabase already verified it and redirected here.
      if (!type || !CONFIRM_TYPES.includes(type)) return "failed";
      // No stored session: confirming the email is all this page does.
      const supabase = createClient(TRANQUI_SUPABASE_URL, TRANQUI_SUPABASE_PUBLISHABLE_KEY, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      });
      const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
      return error ? "failed" : "confirmed";
    };
    verify()
      .then(setStatus)
      .catch(() => setStatus("failed"));
  }, []);

  const lang = useTranquiLang();
  if (!lang) return null;
  const t = copy[lang];

  if (status === "verifying") {
    return (
      <p className="text-navy/70 text-lg" aria-live="polite" translate="no">
        {t.verifying}
      </p>
    );
  }

  const failed = status === "failed";
  return (
    <div aria-live="polite" translate="no">
      <Image
        src="/tranqui-capybara.png"
        alt={t.alt}
        width={160}
        height={160}
        className="mx-auto mb-8"
        priority
      />
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">
        {failed ? t.failedTitle : t.confirmedTitle}
      </h1>
      <p className="text-navy/70 text-lg mb-8">
        {failed ? t.failedBody : t.confirmedBody}
      </p>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-navy text-cream px-5 py-2.5 rounded-lg font-medium hover:bg-navy-light transition-colors text-sm"
      >
        {t.appStore}
      </a>
    </div>
  );
}
