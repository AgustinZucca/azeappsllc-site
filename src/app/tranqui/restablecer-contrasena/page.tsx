import type { Metadata } from "next";
import Prose from "@/components/Prose";
import ResetPasswordForm from "./ResetPasswordForm";

// The one-time recovery token is in this page's address: keep it out of
// search engines and out of the Referer header. This page must never load
// analytics or third-party scripts.
export const metadata: Metadata = {
  title: "Restablecer contraseña — Tranqui",
  description: "Elige una nueva contraseña para tu cuenta de Tranqui.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function ResetPassword() {
  return (
    <Prose>
      <p className="text-sm font-semibold mb-2">Tranqui</p>
      <h1>Restablecer contraseña</h1>
      <p className="text-navy/60">Elige una nueva contraseña para tu cuenta de Tranqui.</p>
      <ResetPasswordForm />
    </Prose>
  );
}
