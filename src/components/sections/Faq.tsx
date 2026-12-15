import { faq } from "@content/faq";
import Section from "@/components/layout/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

/**
 * FAQ — the questions a first-time buyer has right before paying (taste,
 * serving size, caffeine, shipping). Used at the bottom of the home page and
 * of /shop. Native <details>, so it opens and closes with no JavaScript and
 * every answer is in the HTML for search engines.
 */
export default function Faq() {
  return (
    <Section id="faq">
      <Reveal index={0}>
        <Eyebrow>{faq.eyebrow}</Eyebrow>
      </Reveal>

      <Reveal index={1}>
        <h2 className="font-display text-h2 tracking-h2 leading-h2 mt-4">
          {faq.headline}
        </h2>
      </Reveal>

      <div className="mt-[var(--space-block)] max-w-[48rem]">
        {faq.items.map((item, i) => (
          <Reveal key={item.question} index={Math.min(i, 5) + 2}>
            <details className="group border-gilded-gold/60 border-b py-5 first:border-t">
              <summary className="text-h3 tracking-h3 leading-h3 flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="text-gilded-gold shrink-0 text-2xl leading-none transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="text-body leading-body mt-3 max-w-[var(--measure)]">
                {item.answer}
              </p>
            </details>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
