import Link from "next/link";
import Prose from "@/components/Prose";
import { formatDate, type LegalDoc, type Locale } from "@/lib/tranquiLegal";

const labels = {
  en: { effective: "Effective", updated: "Last updated", other: "Leer en español" },
  es: { effective: "Vigente desde", updated: "Última actualización", other: "Read in English" },
};

export default function TranquiLegalPage({ doc, locale }: { doc: LegalDoc; locale: Locale }) {
  const t = labels[locale];
  return (
    <Prose>
      <div className="flex justify-between items-baseline gap-4">
        <Link href="/apps" className="text-sm font-semibold no-underline">Tranqui</Link>
        <Link href={doc.alternateHref} className="text-sm" hrefLang={locale === "en" ? "es" : "en"}>
          {t.other}
        </Link>
      </div>
      <h1>{doc.title}</h1>
      <p className="text-navy/50 text-base">
        {t.effective} {formatDate(doc.effectiveDate, locale)} · {t.updated}{" "}
        {formatDate(doc.lastUpdated, locale)}
      </p>
      <div className="legal" lang={locale} dangerouslySetInnerHTML={{ __html: doc.html }} />
    </Prose>
  );
}
