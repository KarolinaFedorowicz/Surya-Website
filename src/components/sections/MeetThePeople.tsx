import Image from "next/image";
import { people } from "@content/people";
import type { Person } from "@content/people";
import Section from "@/components/layout/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import Divider from "@/components/ui/Divider";
import Reveal from "@/components/ui/Reveal";

/**
 * /meet-the-people — one block per person, portrait beside the story.
 *
 * Portraits alternate sides from lg up so the page reads as a sequence of
 * people rather than a list. Below lg the portrait sits above the copy.
 *
 * A person with no photo yet gets a monogram plate in the same frame, so the
 * layout doesn't shift when the real portrait is dropped in. People marked
 * `pending` in content/people.ts are skipped entirely.
 */

const plate =
  "border-gilded-gold/45 relative aspect-[4/5] w-full overflow-hidden border";

function Portrait({ person }: { person: Person }) {
  if (person.photo) {
    return (
      <div className={`${plate} ken-burns`}>
        <Image
          src={person.photo.src}
          alt={person.photo.alt}
          fill
          sizes="(max-width: 1024px) 90vw, 22rem"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div
      className={`${plate} bg-warm-ivory flex items-center justify-center`}
      aria-hidden="true"
    >
      <span className="font-display text-h2 text-aubergine-ink/60">
        {person.monogram}
      </span>
    </div>
  );
}

export default function MeetThePeople() {
  const shown = people.people.filter((p) => !p.pending);

  return (
    <>
      <Section
        tone="dark"
        className="pt-[calc(var(--header-h)+var(--banner-h)+var(--space-section))]"
      >
        <Reveal index={0}>
          <h1 className="font-display text-h2 tracking-h2 leading-h2 text-warm-ivory max-w-[20ch]">
            {people.pageTitle}
          </h1>
        </Reveal>
        <Reveal index={1}>
          <Divider className="my-[var(--space-block)]" />
        </Reveal>
        <Reveal index={2}>
          <p className="text-body leading-body max-w-[var(--measure)]">
            {people.intro}
          </p>
        </Reveal>
      </Section>

      {shown.map((person, n) => (
        <Section key={person.id} id={person.id}>
          <div
            className={`grid items-start gap-[var(--space-block)] ${
              n % 2 === 1
                ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]"
                : "lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]"
            } lg:gap-16`}
          >
            <Reveal
              index={0}
              className={`lg:sticky lg:top-[calc(var(--header-h)+var(--banner-h)+2rem)] ${
                n % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <div className="mx-auto w-full max-w-[22rem]">
                <Portrait person={person} />
              </div>
            </Reveal>

            <div className={n % 2 === 1 ? "lg:order-1" : ""}>
              <Reveal index={1}>
                <Eyebrow>{person.role}</Eyebrow>
              </Reveal>
              <Reveal index={2}>
                <h2 className="font-display text-h2 tracking-h2 leading-h2 mt-4">
                  {person.name}
                </h2>
              </Reveal>
              <Reveal index={3}>
                <Divider className="my-[var(--space-block)]" />
              </Reveal>
              <div className="max-w-[var(--measure)] space-y-6">
                {person.body.map((para, i) => (
                  <Reveal key={i} index={i + 4}>
                    <p className="text-body leading-body">{para}</p>
                  </Reveal>
                ))}
                {person.link?.href && (
                  <Reveal index={person.body.length + 4}>
                    <a
                      href={person.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-draw text-body leading-body underline"
                    >
                      {person.link.label}
                    </a>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </Section>
      ))}

      {/* Bottom banner: the whole team under a cacao tree, slogan only.
          The photo is portrait, so it is cropped to a wide band around the
          faces (object-position) and darkened enough to carry the type. */}
      <section className="relative isolate flex min-h-[70svh] items-start overflow-hidden lg:min-h-[80svh]">
        <Image
          src={people.closing.image.src}
          alt={people.closing.image.alt}
          fill
          sizes="100vw"
          className="-z-10 object-cover object-[50%_48%] lg:object-[50%_36%]"
        />
        <div
          aria-hidden="true"
          className="from-deep-cacao-night/85 via-deep-cacao-night/20 absolute inset-0 -z-10 bg-gradient-to-b to-transparent"
        />
        <div className="w-full px-[var(--gutter)] pt-[var(--space-section)] text-center">
          <Reveal index={0}>
            <p className="font-display text-h2 tracking-h2 leading-h2 text-warm-ivory mx-auto max-w-[22ch]">
              {people.closing.slogan}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
