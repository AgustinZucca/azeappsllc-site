import type { Metadata } from "next";
import Prose from "@/components/Prose";
import ResetPasswordForm from "./ResetPasswordForm";

// The one-time recovery token is in this page's address: keep it out of
// search engines and out of the Referer header. This page must never load
// analytics or third-party scripts.
export const metadata: Metadata = {
  title: "Tranqui — Restablecer contraseña · Reset password",
  description: "Elige una nueva contraseña para tu cuenta de Tranqui. Choose a new password for your Tranqui account.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function ResetPassword() {
  return (
    <Prose>
      <ResetPasswordForm />
    </Prose>
  );
}
