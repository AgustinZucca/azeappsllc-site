/** Long-form text pages (privacy, support) in the site's navy-on-cream style. */
export default function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="py-16 md:py-24">
      <article
        className="max-w-3xl mx-auto px-4 text-navy/80 text-lg leading-relaxed
          [&_h1]:font-serif [&_h1]:text-3xl [&_h1]:md:text-4xl [&_h1]:font-bold [&_h1]:text-navy [&_h1]:mb-2
          [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-navy [&_h2]:mt-12 [&_h2]:mb-3
          [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-2
          [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-navy"
      >
        {children}
      </article>
    </div>
  );
}

export const supportEmail = "support@azeappsllc.com";
