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
import Faq from "@/components/sections/Faq";
import StockPopup from "@/components/marketing/StockPopup";

// Community Proof (customer screenshots) lives on /shop only, by Karolina's
// choice. It is not on the home page.

export default function HomePage() {
  return (
    <>
      <Hero />
      <RitualMeaning />
      <TreeToCup />
      <RitualSteps />
      <About />
      <Product />
      <JoinTheTribe />
      <Faq />
      <StockPopup />
    </>
  );
}
