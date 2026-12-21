// Wholesale page (/wholesale).
//
// Copy as given: the email line leads, then the product list. Each product
// comes in a classic (conventional) grade and an organic grade; the organic
// grade carries the same three certifications across the range.

export const wholesale: {
  pageTitle: string;
  /** First line on the page, with the address linked. */
  intro: { before: string; email: string };
  productsHeading: string;
  certifications: string[];
  products: { name: string; grades: string[] }[];
  photoAlt: string;
} = {
  pageTitle: "Wholesale",

  intro: {
    before: "To explore wholesale opportunities, email",
    email: "karolina@suryacacao.com",
  },

  productsHeading: "Wholesale products",

  certifications: ["USDA Organic", "EU Organic", "CERES"],

  products: [
    { name: "Ceremonial cacao", grades: ["Classic", "Organic"] },
    { name: "Cacao beans", grades: ["Classic", "Organic"] },
    { name: "Cacao butter", grades: ["Classic", "Organic"] },
    { name: "Cacao nibs", grades: ["Classic", "Organic"] },
  ],

  photoAlt:
    "Dried cacao beans poured from a jar into a farmer's open hand in the Dominican Republic",
};
