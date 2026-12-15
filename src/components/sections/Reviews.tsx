import Image from "next/image";
import { reviews as copy } from "@content/reviews";
import Section from "@/components/layout/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import Stars from "@/components/ui/Stars";
import type { ReviewSummary } from "@/lib/shopify";
import { buttonBase, buttonSize, buttonSkin } from "@/components/ui/buttonStyles";

/**
 * Judge.me reviews on /shop: the average, the count and the latest reviews,
 * typed out (unlike CommunityProof's screenshots) so each shows its stars,
 * its date and whether Judge.me verified the buyer.
 *
 * Renders nothing when there's no review data (see getReviews), so a store
 * without the metafield exposed looks exactly as it did before.
 */
export default function Reviews({ summary }: { summary: ReviewSummary | null }) {
  if (!summary) return null;

  const { count, average } = summary;
  const list = summary.reviews.slice(0, copy.initiallyShown);
  const date = new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <Section id="customer-reviews">
      <Reveal index={0}>
        <Eyebrow>{copy.eyebrow}</Eyebrow>
      </Reveal>

      <Reveal index={1}>
        <h2 className="font-display text-h2 tracking-h2 leading-h2 mt-4">
          {copy.headline}
        </h2>
      </Reveal>

      <Reveal index={2}>
        <p className="text-body mt-5 flex flex-wrap items-center gap-3">
          <Stars rating={average} className="text-h3" />
          <span>
            {average.toFixed(1)} out of 5 · {count}{" "}
            {count === 1 ? "review" : "reviews"}
          </span>
        </p>
      </Reveal>

      {list.length > 0 && (
        <ul className="mt-[var(--space-block)] grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((r, i) => (
            <Reveal as="li" key={r.id} index={Math.min(i, 5) + 3}>
              <article className="bg-warm-ivory border-gilded-gold/45 h-full rounded-xl border p-7">
                <Stars rating={r.rating} />
                <span className="sr-only">{r.rating} out of 5 stars</span>
                {r.title && (
                  <h3 className="text-h3 tracking-h3 leading-h3 mt-3">
                    {r.title}
                  </h3>
                )}
                <p className="text-body leading-body mt-3">{r.body}</p>
                {r.photos.length > 0 && (
                  <div className="mt-4 flex gap-3">
                    {r.photos.slice(0, 3).map((src) => (
                      <Image
                        key={src}
                        src={src}
                        alt={`Photo from ${r.reviewer}'s review`}
                        width={96}
                        height={96}
                        className="h-24 w-24 rounded-lg object-cover"
                      />
                    ))}
                  </div>
                )}
                <footer className="text-caption tracking-caption mt-5 uppercase opacity-70">
                  {r.reviewer}
                  {r.verified && " · Verified buyer"}
                  {r.createdAt && ` · ${date.format(new Date(r.createdAt))}`}
                </footer>
              </article>
            </Reveal>
          ))}
        </ul>
      )}

      {copy.writeReviewUrl && (
        <Reveal index={9}>
          <a
            href={copy.writeReviewUrl}
            target="_blank"
            rel="noopener"
            className={`${buttonBase} ${buttonSize.default} ${buttonSkin("ghost", false)} mt-[var(--space-block)]`}
          >
            Bought a bag? Write a review
          </a>
        </Reveal>
      )}
    </Section>
  );
}
