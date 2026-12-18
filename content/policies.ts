// Shipping, returns and privacy policy pages (/shipping, /returns, /privacy),
// linked from the footer.
//
// Terms confirmed by Karolina (Dec 18 2026):
//   - Shipping: express 1–2 days, regular 3–5 days, depending on the option
//     chosen at checkout.
//   - Returns: food product, so no returns once delivered. An order can be
//     cancelled within 2 hours of placing it, as long as it has not shipped.
//   - Privacy: a standard policy.
//   - Made in Pimentel, Dominican Republic; Surya Cacao LLC is registered in
//     San Antonio, Texas (Huebner Rd).
// Everything else here is standard wording. Prices and time-limited offers
// are left out on purpose: checkout always shows the live rate.

export type PolicySection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Policy = {
  path: string;
  title: string;
  metaDescription: string;
  updated: string;
  intro: string;
  sections: PolicySection[];
};

export const CONTACT_EMAIL = "karolina@suryacacao.com";

export const company = {
  legalName: "Surya Cacao LLC",
  madeIn: "Made in Pimentel, Dominican Republic",
  registered: "Registered in San Antonio, Texas (Huebner Rd), USA",
};

const UPDATED = "December 18, 2026";

export const shippingPolicy: Policy = {
  path: "/shipping",
  title: "Shipping Policy",
  metaDescription:
    "How Surya ceremonial cacao ships: express delivery in 1–2 days or regular delivery in 3–5 days.",
  updated: UPDATED,
  intro:
    "Every bag of Surya cacao is made in Pimentel, Dominican Republic, and ships from our warehouse. Here is what to expect once you order.",
  sections: [
    {
      heading: "Delivery times",
      paragraphs: [
        "How fast your order arrives depends on the shipping option you choose at checkout:",
      ],
      bullets: [
        "Express shipping: 1–2 business days",
        "Regular shipping: 3–5 business days",
      ],
    },
    {
      heading: "Shipping costs",
      paragraphs: [
        "Shipping options and their costs are calculated at checkout, based on your address and what is in your cart. Any shipping offer we are running is shown on the site and applied at checkout automatically.",
      ],
    },
    {
      heading: "Where we ship",
      paragraphs: [
        "We ship to the countries available at checkout. Orders outside the United States can take longer, and depending on your country, local import duties or taxes may apply. These are set by your country and are the buyer's responsibility.",
      ],
    },
    {
      heading: "Tracking your order",
      paragraphs: [
        "When your order ships, you will get an email with a tracking number so you can follow it to your door.",
      ],
    },
    {
      heading: "Address and delivery problems",
      paragraphs: [
        "Please double-check your shipping address at checkout. If you spot a mistake, email us as soon as possible and we will fix it if the order has not shipped yet.",
        `If your package is late, lost or arrives damaged, email us at ${CONTACT_EMAIL} with your order number and we will sort it out with you.`,
      ],
    },
  ],
};

export const returnsPolicy: Policy = {
  path: "/returns",
  title: "Returns & Cancellations",
  metaDescription:
    "Surya cacao is a food product, so it can't be returned after delivery. Orders can be cancelled within 2 hours of purchase.",
  updated: UPDATED,
  intro:
    "Surya ceremonial cacao is a food product. For your safety and the safety of every other customer, we can't take back cacao once it has left our hands.",
  sections: [
    {
      heading: "No returns after delivery",
      paragraphs: [
        "Because cacao is food, we do not accept returns or exchanges once your order has been delivered.",
      ],
    },
    {
      heading: "Cancelling an order",
      paragraphs: [
        `Changed your mind? You can cancel your order within 2 hours of placing it, as long as it has not shipped yet. Email us at ${CONTACT_EMAIL} with your order number and we will cancel it and refund you in full to your original payment method.`,
        "After 2 hours, or once your order has shipped, it can no longer be cancelled.",
      ],
    },
    {
      heading: "Damaged or wrong items",
      paragraphs: [
        `If your order arrives damaged, or you received the wrong item, email us at ${CONTACT_EMAIL} within 7 days of delivery with your order number and a photo. We will send a replacement or refund you.`,
      ],
    },
    {
      heading: "Subscriptions",
      paragraphs: [
        `You can cancel a subscription at any time before your next order is billed: email us at ${CONTACT_EMAIL}. Orders that have already been billed follow the cancellation rules above.`,
      ],
    },
  ],
};

export const privacyPolicy: Policy = {
  path: "/privacy",
  title: "Privacy Policy",
  metaDescription:
    "How Surya Cacao collects, uses and protects your personal information.",
  updated: UPDATED,
  intro: `This policy explains how ${company.legalName} ("Surya Cacao", "we", "us") collects, uses and protects your personal information when you visit suryacacao.com, buy from us, or contact us.`,
  sections: [
    {
      heading: "Information we collect",
      bullets: [
        "Order information: your name, email, phone number, shipping and billing address, and what you bought. Payments are handled by Shopify and its payment partners; we never see or store your full card details.",
        "Information you send us: your name, email and message when you use our contact or retreat forms, or join a waitlist.",
        "Device and usage information: your IP address, browser, device, the pages you visit and how you got to our site, collected through cookies and similar technologies.",
      ],
    },
    {
      heading: "How we use it",
      bullets: [
        "To process, ship and support your orders and subscriptions",
        "To answer your messages and enquiries",
        "To send you emails about our products and offers, if you agreed to receive them. You can unsubscribe at any time with the link in every email.",
        "To understand how our site is used and improve it",
        "To show you relevant ads and measure how they perform",
        "To prevent fraud and meet our legal obligations",
      ],
    },
    {
      heading: "Cookies, analytics and advertising",
      paragraphs: [
        "We use cookies to remember your cart and your country, and to keep the site working. We also use the Meta (Facebook and Instagram) pixel and similar tools from advertising partners, which tell us when someone views a product, adds to cart or starts checkout, so we can measure and improve our ads. These partners may use the data under their own privacy policies.",
        "You can block or delete cookies in your browser settings, and you can manage ad preferences in your Facebook and Instagram settings.",
      ],
    },
    {
      heading: "Who we share it with",
      paragraphs: [
        "We do not sell your personal information. We share it only with service providers who help us run our business, such as:",
      ],
      bullets: [
        "Shopify, which hosts our store and checkout",
        "Payment processors",
        "Shipping carriers and our fulfilment warehouse",
        "Email providers and Google Workspace, for messages and sign-ups",
        "Meta and other advertising partners, as described above",
        "Our website host and our product review provider",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "We keep order records for as long as needed for accounting, tax and legal reasons, and other information only for as long as we need it for the purposes above.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        `Depending on where you live (for example in the European Union, the UK or California), you may have the right to access, correct, delete or get a copy of your personal information, to object to or limit how we use it, and to opt out of targeted advertising. To make a request, email us at ${CONTACT_EMAIL}. We will not treat you differently for using these rights.`,
      ],
    },
    {
      heading: "International transfers",
      paragraphs: [
        "We are based in the United States, and our service providers may process your information in the United States and other countries. When we transfer data from the EU or UK, we rely on our providers' legal safeguards, such as standard contractual clauses.",
      ],
    },
    {
      heading: "Children",
      paragraphs: [
        "Our site is not meant for children under 16, and we do not knowingly collect their personal information.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "We may update this policy from time to time. The date at the top shows when it last changed.",
      ],
    },
  ],
};

export const policies = [shippingPolicy, returnsPolicy, privacyPolicy];
