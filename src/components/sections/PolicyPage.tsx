import type { Policy } from "@content/policies";
import { CONTACT_EMAIL, company } from "@content/policies";
import Section from "@/components/layout/Section";
import Divider from "@/components/ui/Divider";

/**
 * One layout for the three policy pages (/shipping, /returns, /privacy).
 * A dark opener with the only H1 on the route, then the text on the light
 * surface at reading measure. No Reveal animations: this is reference text
 * people come to scan, not a story.
 */
export default function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <>
      <Section
        tone="dark"
        className="pt-[calc(var(--header-h)+var(--banner-h)+var(--space-section))]"
      >
        <h1 className="font-display text-h1 tracking-h1 leading-h1 text-warm-ivory">
          {policy.title}
        </h1>
        <Divider className="my-[var(--space-block)]" />
        <p className="text-caption tracking-caption opacity-70">
          Last updated {policy.updated}
        </p>
      </Section>

      <Section tone="light">
        <div className="max-w-[var(--measure)]">
          <p className="text-body leading-body">{policy.intro}</p>

          {policy.sections.map((section) => (
            <div key={section.heading} className="mt-[var(--space-block)]">
              <h2 className="font-display text-h3 mb-4">{section.heading}</h2>
              <div className="space-y-4">
                {section.paragraphs?.map((para, i) => (
                  <p key={i} className="text-body leading-body">
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="text-body leading-body list-disc space-y-2 pl-6">
                    {section.bullets.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}

          <div className="mt-[var(--space-block)]">
            <h2 className="font-display text-h3 mb-4">Contact us</h2>
            <p className="text-body leading-body">
              Questions about this policy or your order? Email us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <p className="text-body leading-body mt-4">
              {company.legalName}
              <br />
              {company.registered}
              <br />
              {company.madeIn}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
