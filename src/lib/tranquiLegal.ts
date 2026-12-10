import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

/**
 * Tranqui's legal documents, copied from the tranqui-site repo
 * (src/content/legal). Each document exists in English and Spanish and shares
 * a `pathKey` across both, which is the Spanish slug.
 */
export type Locale = "en" | "es";

/** pathKey -> slug per locale. */
const docs: Record<string, Record<Locale, string>> = {
  "/terminos": { en: "terms", es: "terminos" },
  "/privacidad": { en: "privacy", es: "privacidad" },
  "/datos-de-salud": { en: "consumer-health-data", es: "datos-de-salud" },
  "/tus-opciones-de-privacidad": { en: "your-privacy-choices", es: "tus-opciones-de-privacidad" },
};

export function tranquiLegalHref(locale: Locale, slug: string) {
  return locale === "en" ? `/tranqui/${slug}` : `/tranqui/es/${slug}`;
}

export function tranquiLegalSlugs(locale: Locale) {
  return Object.values(docs).map((d) => d[locale]);
}

export type LegalDoc = {
  title: string;
  seoTitle: string;
  seoDescription: string;
  effectiveDate: string;
  lastUpdated: string;
  html: string;
  /** Same document in the other language. */
  alternateHref: string;
};

function parseFrontmatter(source: string) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) throw new Error("Missing frontmatter");
  const data: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const m = line.match(/^(\w+):\s*"?(.*?)"?\s*$/);
    if (m) data[m[1]] = m[2];
  }
  return { data, body: source.slice(match[0].length) };
}

/** Point the original site's links (/privacidad, /en/privacy) at this site's routes. */
function rewriteLinks(body: string) {
  return body.replace(/\]\((\/[^)\s]*)\)/g, (whole, href: string) => {
    const en = href.match(/^\/en\/([\w-]+)$/);
    if (en) return `](${tranquiLegalHref("en", en[1])})`;
    const es = href.match(/^\/([\w-]+)$/);
    if (es) return `](${tranquiLegalHref("es", es[1])})`;
    return whole;
  });
}

export function getTranquiLegalDoc(locale: Locale, slug: string): LegalDoc | null {
  if (!tranquiLegalSlugs(locale).includes(slug)) return null;
  const file = path.join(process.cwd(), "src/content/tranqui", locale, `${slug}.md`);
  const { data, body } = parseFrontmatter(fs.readFileSync(file, "utf8"));
  const other: Locale = locale === "en" ? "es" : "en";
  return {
    title: `${data.title} ${data.titleAccent}`,
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    effectiveDate: data.effectiveDate,
    lastUpdated: data.lastUpdated,
    // HTML comments hold owner notes (TODO(owner)); never ship them in the page.
    html: marked.parse(rewriteLinks(body.replace(/<!--[\s\S]*?-->\n*/g, "")), { async: false, gfm: true }),
    alternateHref: tranquiLegalHref(other, docs[data.pathKey][other]),
  };
}

export function formatDate(iso: string, locale: Locale) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale === "en" ? "en-US" : "es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
