// Reviews shown in the cart drawer, right above Checkout.
//
// Copied from Judge.me reviews (Dec 2026) at Karolina's request, anonymised:
// no names and no dates. The photo is the one the customer attached to their
// review, cropped out of the Judge.me screenshot. Text is the customer's own
// wording, only spelling-tidied where noted.
//
// Shopify's hosted checkout can't show custom content on this plan, so the
// cart drawer is the last page of ours a buyer sees before paying.

export type CartReview = {
  quote: string;
  /** Path under /public. Square images. */
  photo: string;
  photoAlt: string;
};

export const cartReviews: { heading: string; items: CartReview[] } = {
  heading: "What customers say",
  items: [
    {
      quote:
        "The taste and smoothness is amazing! The best ceremonial cacao I have ever tried and it's not bitter or tart!",
      photo: "/assets/reviews/review-4-pouch.jpg",
      photoAlt: "A customer's Surya Ceremonial Cacao pouch",
    },
    {
      quote:
        "Not my first ceremonial cacao, but I think I will make this one my everyday cacao. The best from what I've tried so far.",
      photo: "/assets/reviews/review-1-cacao-pieces.jpg",
      photoAlt: "Chopped Surya cacao pieces on a cutting board",
    },
    {
      quote:
        "I really like that it doesn't come in pastilles or a big block, rather cut blocks. I still keep my morning cutting ritual but it doesn't break my wrist. The taste is great, very dark chocolatey and it's quite thick and fatty, which adds to the taste.",
      photo: "/assets/reviews/review-2-mug.jpg",
      photoAlt: "A ceramic mug of cacao on a wooden table",
    },
    {
      // Last sentence ("I can feel the effects") is vague but could read as
      // a health claim; Karolina may want to end the quote before it.
      quote:
        "Honestly so so nice. I tried it before on a trip in Mexico, but Surya's taste is much easier and the feeling after is so relaxing. Now I drink it every day and I can feel the effects.",
      photo: "/assets/reviews/review-3-cup-outdoors.jpg",
      photoAlt: "A cup of cacao outdoors beside garden chairs",
    },
  ],
};
