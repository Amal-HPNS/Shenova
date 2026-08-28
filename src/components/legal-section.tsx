/**
 * Shared block renderer for /terms and /privacy — both are long,
 * numbered legal documents with the same shape (a heading per
 * section, then a mix of short paragraphs and the occasional bullet
 * list), so one small component keeps both pages' markup consistent
 * and readable instead of duplicating the same heading/spacing
 * classes 20+ times across two files.
 */
export interface LegalBlock {
  p?: string;
  ul?: string[];
}

export interface LegalSectionData {
  heading: string;
  blocks: LegalBlock[];
}

export function LegalSection({
  index,
  heading,
  blocks,
}: {
  index: number;
  heading: string;
  blocks: LegalBlock[];
}) {
  return (
    <section className="mt-10 border-t border-border pt-8 first:mt-8 first:border-t-0 first:pt-0 sm:mt-12 sm:pt-10">
      <h2 className="text-lg font-bold leading-snug text-ink sm:text-xl">
        {index}. {heading}
      </h2>
      <div className="mt-3 space-y-3">
        {blocks.map((block, i) =>
          block.ul ? (
            <ul
              key={i}
              className="list-disc space-y-1.5 pl-5 text-pretty leading-relaxed text-ink-muted"
            >
              {block.ul.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p key={i} className="text-pretty leading-relaxed text-ink-muted">
              {block.p}
            </p>
          )
        )}
      </div>
    </section>
  );
}
