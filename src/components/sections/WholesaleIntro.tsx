import Image from "next/image";
import { wholesale } from "@content/wholesale";
import Section from "@/components/layout/Section";
import Divider from "@/components/ui/Divider";
import Reveal from "@/components/ui/Reveal";

/**
 * /wholesale — one dark section, same opener recipe as /retreats.
 *
 * Text column on the left (email line first, then the product list), the
 * farm photograph on the right from lg up and below the list on mobile.
 */
export default function WholesaleIntro() {
  const { intro } = wholesale;

  return (
    <Section
      tone="dark"
      className="pt-[calc(var(--header-h)+var(--banner-h)+var(--space-section))]"
    >
      <div className="grid gap-[var(--space-block)] lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-16">
        <div>
          <Reveal index={0}>
            <h1 className="font-display text-h1 tracking-h1 leading-h1 text-warm-ivory">
              {wholesale.pageTitle}
            </h1>
          </Reveal>

          <Reveal index={1}>
            <Divider className="my-[var(--space-block)]" />
          </Reveal>

          <Reveal index={2}>
            <p className="text-body leading-body max-w-[var(--measure)]">
              {intro.before}{" "}
              <a
                href={`mailto:${intro.email}`}
                className="link-draw text-gilded-gold"
              >
                {intro.email}
              </a>
            </p>
          </Reveal>

          <Reveal index={3}>
            <h2 className="font-display text-h3 text-warm-ivory mt-[var(--space-block)]">
              {wholesale.productsHeading}
            </h2>
          </Reveal>

          <ul className="mt-6 max-w-[var(--measure)]">
            {wholesale.products.map((product, i) => (
              <Reveal
                key={product.name}
                index={i + 4}
                as="li"
                className="border-gilded-gold/30 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b py-5"
              >
                  <span className="font-display text-h3 text-warm-ivory">
                    {product.name}
                  </span>
                  <span className="text-caption tracking-caption text-gilded-gold uppercase">
                    {product.grades.join(" · ")}
                  </span>
              </Reveal>
            ))}
          </ul>

          <Reveal index={wholesale.products.length + 4}>
            <p className="text-body leading-body mt-6 max-w-[var(--measure)]">
              Organic grades are certified{" "}
              {wholesale.certifications.slice(0, -1).join(", ")} and{" "}
              {wholesale.certifications.at(-1)}.
            </p>
          </Reveal>
        </div>

        <Reveal index={2}>
          <div className="border-gilded-gold/45 relative aspect-[3/4] overflow-hidden border lg:sticky lg:top-[calc(var(--header-h)+var(--banner-h)+2rem)]">
            <Image
              src="/assets/photos/wholesale-cacao-beans.jpg"
              alt={wholesale.photoAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 26rem"
              className="object-cover"
              priority
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
