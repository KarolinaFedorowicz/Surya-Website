// ROUTE STUB — home page ("/").
// Section order comes straight from the site content draft. Every child is an
// empty shell at this stage, so this route renders nothing on purpose.

import Hero from "@/components/sections/Hero";
import RitualMeaning from "@/components/sections/RitualMeaning";
import TreeToCup from "@/components/sections/TreeToCup";
import RitualSteps from "@/components/sections/RitualSteps";
import About from "@/components/sections/About";
import Product from "@/components/sections/Product";
import CommunityProof from "@/components/sections/CommunityProof";
import JoinTheTribe from "@/components/sections/JoinTheTribe";
import StockPopup from "@/components/marketing/StockPopup";

// Community Proof (section 7) sits right after the product panel, so the
// reader sees real customer messages at the moment they're deciding. It renders
// nothing until content/community-proof.ts has screenshots or quotes.

export default function HomePage() {
  return (
    <>
      <Hero />
      <RitualMeaning />
      <TreeToCup />
      <RitualSteps />
      <About />
      <Product />
      <CommunityProof />
      <JoinTheTribe />
      <StockPopup />
    </>
  );
}
