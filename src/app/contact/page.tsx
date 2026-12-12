import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact - AZE Apps",
  description:
    "Get in touch with Aze Apps LLC about app support, privacy and data requests, legal notices, partnerships and press.",
};

const addresses = [
  { label: "General and business", email: "admin@azeappsllc.com" },
  { label: "Tranqui support", email: "tranquiapp@azeappsllc.com" },
  { label: "Nightlog support", email: "support@azeappsllc.com" },
  { label: "Privacy and data requests", email: "privacidad@azeappsllc.com" },
  { label: "Legal notices", email: "legal@azeappsllc.com" },
];

export default function Contact() {
  return (
    <div className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4">
        <div className="max-w-2xl mb-12">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">Contact us</h1>
          <p className="text-navy/70 text-lg leading-relaxed">
            Questions, feedback or an idea to work on together? Write to us. A person reads every message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div>
            <h2 className="font-serif text-xl font-bold text-navy mb-6">Email us directly</h2>
            <dl className="space-y-5">
              {addresses.map((a) => (
                <div key={a.email}>
                  <dt className="text-xs font-semibold text-navy/50 uppercase tracking-wide mb-1">{a.label}</dt>
                  <dd>
                    <a
                      href={`mailto:${a.email}`}
                      className="text-navy hover:text-navy-light underline underline-offset-2 break-all"
                    >
                      {a.email}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-navy/60 mt-6 leading-relaxed">
              Please send privacy and legal requests to the addresses above rather than through the form.
            </p>
          </div>

          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
