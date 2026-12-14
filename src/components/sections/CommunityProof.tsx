import Image from "next/image";
import { communityProof } from "@content/community-proof";
import Section from "@/components/layout/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

/**
 * Section 7 — Community Proof. Used on the home page and on /shop.
 *
 * Real customer messages, shown as the screenshots they arrived as. A
 * screenshot reads as more believable than a retyped quote, which is the
 * point of the section. They sit in a masonry column layout because phone
 * screenshots come in every height; each one carries the gold hairline so it
 * reads as a framed plate on Sand Paper, the same as the photographs elsewhere.
 *
 * Typed quotes (communityProof.testimonials) still render below, if any exist.
 *
 * The section renders nothing at all while both lists are empty, rather than
 * shipping a headline with a void under it.
 */
export default function CommunityProof() {
  const { screenshots, testimonials } = communityProof;
  if (screenshots.length === 0 && testimonials.length === 0) return null;

  return (
    <Section id="reviews">
      <Reveal index={0}>
        <Eyebrow>{communityProof.eyebrow}</Eyebrow>
      </Reveal>

      <Reveal index={1}>
        <h2 className="font-display text-h2 tracking-h2 leading-h2 mt-4">
          {communityProof.headline}
        </h2>
      </Reveal>

      {screenshots.length > 0 && (
        <ul className="mt-[var(--space-block)] columns-1 gap-6 sm:columns-2 lg:columns-3">
          {screenshots.map((s, i) => (
            <Reveal
              as="li"
              key={s.src}
              index={Math.min(i, 5) + 2}
              className="mb-6 break-inside-avoid"
            >
              <figure className="border-gilded-gold/45 bg-warm-ivory overflow-hidden rounded-xl border">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={s.width}
                  height={s.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full"
                />
              </figure>
            </Reveal>
          ))}
        </ul>
      )}

      {testimonials.length > 0 && (
        <ul className="mt-[var(--space-block)] grid gap-8 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={i} index={i + 2}>
              <blockquote className="bg-warm-ivory border-gilded-gold border p-7">
                <p className="text-body leading-body">{t.quote}</p>
                <footer className="text-caption tracking-caption mt-4 uppercase opacity-70">
                  {t.attribution}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </ul>
      )}
    </Section>
  );
}
