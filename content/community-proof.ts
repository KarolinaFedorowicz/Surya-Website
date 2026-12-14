// Section 7 — Community Proof.
//
// Two kinds of proof, both real and nothing invented:
//   - screenshots: customer messages / DMs / reviews, saved as images in
//     /public/assets/testimonials/. Names, handles and profile pictures are
//     blurred or cropped out before they're added here unless the customer
//     agreed to be shown.
//   - testimonials: typed-out quotes, if any are ever added.
//
// The section renders nothing while both lists are empty.

export type TestimonialScreenshot = {
  /** Path under /public, e.g. "/assets/testimonials/01.jpg". */
  src: string;
  /** Pixel size of the image file, so the layout doesn't jump on load. */
  width: number;
  height: number;
  /** What the message says, for screen readers and SEO. */
  alt: string;
};

export const communityProof: {
  eyebrow: string;
  headline: string;
  screenshots: TestimonialScreenshot[];
  testimonials: { quote: string; attribution: string }[];
} = {
  eyebrow: "Community",
  headline: "You're not doing this alone.",

  // Customer WhatsApp messages and a store review. Profile photos are pixelated.
  screenshots: [
    {
      src: "/assets/testimonials/01-just-got-my-cacao.jpg",
      width: 880,
      height: 1048,
      alt: "Customer message with photos of a Surya pouch and a mug of cacao: \"gm y'all :) just got my cacao and it's so good\"",
    },
    {
      src: "/assets/testimonials/04-so-relaxing.jpg",
      width: 1109,
      height: 450,
      alt: "Customer message: \"Good morning Karolina. I wanted to thank you again for this delicious ceremonial cacao! I absolutely loved the notes, and I find it so relaxing.\"",
    },
    {
      src: "/assets/testimonials/05-fred-review.jpg",
      width: 1070,
      height: 644,
      alt: "Review from Fred: \"The taste and smoothness is amazing! The best ceremonial cacao I have ever tried and it's not bitter or tart!\" with a photo of the 500g Surya pouch",
    },
    {
      src: "/assets/testimonials/02-afternoon-cup.jpg",
      width: 1093,
      height: 1383,
      alt: "Customer photo of two mugs of cacao clinking on a balcony: \"Our afternoon cup\"",
    },
    {
      src: "/assets/testimonials/03-cups-at-home.jpg",
      width: 1100,
      height: 1163,
      alt: "Customer photos of two cups of Surya cacao on a wooden dining table",
    },
  ],

  testimonials: [],
};
