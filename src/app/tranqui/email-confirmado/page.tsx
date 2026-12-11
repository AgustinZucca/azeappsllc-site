import type { Metadata } from "next";
import ConfirmationStatus from "./ConfirmationStatus";

// Supabase may append session tokens to this page's address after confirming
// an email. Keep the page out of search engines and the Referer header, and
// never load analytics or third-party scripts here.
export const metadata: Metadata = {
  title: "Tranqui — Email confirmado · Email confirmed",
  description: "Confirmación de email de tu cuenta de Tranqui.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function EmailConfirmed() {
  return (
    <div className="py-16 md:py-24">
      <div className="max-w-md mx-auto px-4 text-center">
        <ConfirmationStatus />
      </div>
    </div>
  );
}
