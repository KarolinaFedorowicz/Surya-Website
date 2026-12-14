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

  // PLACEHOLDER: add Karolina's customer screenshots here.
  screenshots: [],

  testimonials: [],
};
