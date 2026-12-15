// ROUTE STUB — home page ("/").
// Section order comes straight from the site content draft. Every child is an
// empty shell at this stage, so this route renders nothing on purpose.

import Hero from "@/components/sections/Hero";
import RitualMeaning from "@/components/sections/RitualMeaning";
import TreeToCup from "@/components/sections/TreeToCup";
import RitualSteps from "@/components/sections/RitualSteps";
import About from "@/components/sections/About";
import Product from "@/components/sections/Product";
import JoinTheTribe from "@/components/sections/JoinTheTribe";
import StockPopup from "@/components/marketing/StockPopup";
import { SITE_NAME, SITE_URL, jsonLd } from "@/lib/site";
import { footer } from "@content/footer";

// Community Proof (customer screenshots) lives on /shop only, by Karolina's
// choice. It is not on the home page.

export const metadata = {
  // No `title` here: the home page uses the layout's default title.
  alternates: { canonical: "/" },
};

// Tells Google who runs the site and which social profiles belong to it, so
// "Surya Cacao" searches can tie the site, Instagram and TikTok together.
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logos/Surya_Logo_vector.png`,
  sameAs: footer.socials.map((s) => s.href).filter((h) => h.startsWith("http")),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(ORGANIZATION) }}
      />
      <Hero />
      <RitualMeaning />
      <TreeToCup />
      <RitualSteps />
      <About />
      <Product />
      <JoinTheTribe />
      <StockPopup />
    </>
  );
}
