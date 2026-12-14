// Site-wide announcement bar, fixed below the header on every page.

export const announcement: {
  /** Shown to US shoppers (the Christmas deal and free shipping are US-only). */
  message: string;
  /** Shown everywhere else, so no one outside the US sees the US-only deal. */
  otherCountriesMessage: string;
  /** Optional — makes the whole bar a link. */
  href?: string;
} = {
  message: "Christmas Gift Deal: 2 bags for $116 with free shipping in US",
  otherCountriesMessage:
    "100% pure ceremonial cacao, family-made with Dominican farmers",
  href: "/shop",
};
