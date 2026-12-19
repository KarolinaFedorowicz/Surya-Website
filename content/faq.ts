// FAQ — shown at the bottom of the home page and of /shop.
//
// Facts here come from the pouch (serving size, servings per bag, ingredients)
// and from content/product.ts (shipping timeline). Caffeine and shipping
// wording confirmed by Karolina on Dec 15, 2026.
//
// No health claims on purpose: describe the drink, not what it does to you.

export type FaqItem = { question: string; answer: string };

export const faq: {
  eyebrow: string;
  headline: string;
  items: FaqItem[];
} = {
  eyebrow: "Questions",
  headline: "Before your first cup.",
  items: [
    {
      question: "What does it taste like?",
      answer:
        "Deep, smooth and chocolatey, without the bitterness people expect from pure cacao. There's no sugar in it, so it tastes like real chocolate rather than candy. Add honey or plant milk if you like it sweeter.",
    },
    {
      question: "How much do I use per cup?",
      answer:
        "About 1 oz (30g) per cup, so each 500g bag makes around 17 cups. New to cacao? Start with half a serving and work up.",
    },
    {
      question: "How do I make it?",
      answer:
        "Chop or shave about 30g, melt it in warm water and bring it to a light simmer without boiling. Whisk or blend until smooth, then add plant milk or honey if you like.",
    },
    {
      // Wording approved by Karolina (Dec 15). No lab number for Surya yet;
      // 30g of pure cacao typically has roughly 20–40mg.
      question: "Does it have caffeine?",
      answer:
        "A little. A cup has far less caffeine than a cup of coffee. Cacao's main natural stimulant is theobromine, which most people find gentler. If you're sensitive to caffeine, start with a smaller serving.",
    },
    {
      question: "What's in it?",
      answer:
        "Only cacao beans: 100% pure ceremonial cacao, single-origin from partner families in Pimentel, Dominican Republic. Vegan, gluten-free and unsweetened.",
    },
    {
      // Confirmed by Karolina (Dec 15): free US shipping ends with the
      // deal on Dec 31 (extended from Dec 27 on Dec 18); after that US orders pay the carrier rate
      // at 30% off. Remove the first sentence's date once it has passed.
      question: "How fast does it ship, and what does it cost?",
      answer:
        "Orders ship within 2–3 days from our US warehouse in Florida. US shipping is free through December 31. After that, you pay the carrier's rate with 30% off, shown at checkout.",
    },
    {
      question: "How should I store it?",
      answer:
        "In a cool, dry place away from direct sunlight. Keep the pouch sealed between cups.",
    },
  ],
};
