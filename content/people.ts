// "Meet the people who make your cacao" page (/meet-the-people).
//
// Copy is Karolina's own story, edited for flow and grammar only: same facts,
// same voice, first person throughout.
//
// PHOTOS: portraits live in public/assets/photos/people/, cropped to 4:5.
// A person without `photo` gets a monogram plate instead of an empty frame.
//
// PENDING: a person with `pending: true` is not rendered. The farm partners
// are waiting on their own words, so they stay hidden until their bios arrive.

export type Person = {
  /** Anchor id on the page, e.g. /meet-the-people#karolina. */
  id: string;
  name: string;
  /** Short line under the name: who they are in the story. */
  role: string;
  photo?: { src: string; alt: string };
  /** Letters on the placeholder plate while there is no photo. */
  monogram: string;
  body: string[];
  /** Optional link set under the bio (e.g. the Substack article). */
  link?: { label: string; href: string };
  pending?: boolean;
};

export const people: {
  pageTitle: string;
  intro: string;
  people: Person[];
  closing: { text: string; cta: { label: string; href: string } };
} = {
  pageTitle: "Meet the people who make your cacao",
  intro:
    "Surya is a family business, made by hand with two local families in the Dominican Republic. These are the people behind every bag.",

  people: [
    {
      id: "karolina",
      name: "Karolina",
      role: "Founder",
      photo: {
        src: "/assets/photos/people/karolina.jpg",
        alt: "Karolina in a white dress on the beach at dusk, holding a cup of cacao",
      },
      monogram: "K",
      body: [
        "Hi friend! I'm Karolina. Together with my family and two local families in the Dominican Republic, we created Surya Cacao.",
        "My family and I have been drinking ceremonial cacao for over 15 years. We shared it with our loved ones and friends, and slowly our tribe of Cacaoholics grew around the world. Again and again, people told us how cacao changed their lives for the better: calmer mornings, finally letting go of coffee after decades, and feeling a real difference in the balance of their hormones and nervous system.",
        "For me, it's personal. After years in the fast-paced corporate world, and an even faster journey as a tech entrepreneur, I had wrecked my body and burned out to the point of having no energy left. For years, doctors around the world misdiagnosed me, then brushed me off with birth control, paracetamol, or worse, the idea of statins.",
        "So I went deeper into holistic health myself. I was living with hair loss, acne and closed comedones, severe bloating and stomach aches (round after round of elimination diets did not help), fatigue, brain fog, and eventually the loss of my cycle. With the help of herbs and food, I put myself back on track.",
        "Ceremonial cacao is the superfood I hold closest to my heart, and it became my everyday ceremony.",
        "I've tried cacao from more than 30 makers and countries. When I found the work of Adriano and Gualberto, I fell in love with their craft. That's where our partnership began. Since then, we make cacao together under the Surya name, protecting both the quality you receive and the wellbeing of the people who make it locally.",
      ],
      // TODO: add her Substack article URL, then this link renders.
      link: {
        label: "Read my free Substack article on the other herbs I use",
        href: "",
      },
    },
    {
      id: "violetta-and-david",
      name: "Violetta & David",
      role: "My mom and her husband",
      photo: {
        src: "/assets/photos/people/violetta-and-david.jpg",
        alt: "David and Violetta smiling together in a selfie",
      },
      monogram: "V & D",
      body: [
        "Violetta is my mom, and David is her husband. A couple of years ago they moved from Poland to the Dominican Republic, after falling in love with the island's magical energy and natural beauty.",
        "My mom is an absolute force. Born and raised in Uzbekistan, she built a life in Poland and has now settled in the Dominican Republic. She has spent decades practicing being closer to the source, and that's how she and David met: on a spiritual journey in India.",
        "David practices holistic health. He caught Lyme disease back in Poland, and years of antibiotic therapies left him with more damage than benefit. Like me, he took things into his own hands, and food and herbs helped him recover.",
        "Cacao has been part of my mom's journey all along. After years of sharing it with her circle in Poland, she decided to make it herself, with the same love cacao has always filled her with.",
      ],
    },
    {
      id: "bruno",
      name: "Bruno",
      role: "My younger brother, a.k.a. Big Boss",
      photo: {
        src: "/assets/photos/people/bruno.jpg",
        alt: "Bruno smiling at a table in front of two giant pastries",
      },
      monogram: "B",
      body: [
        "Bruno is my younger brother, the one I call \u201cBig Boss\u201d in some of my Instagram videos. He's 17, with typical teenage priorities, but he has made big shifts in his life that brought him into our family business.",
        "After recognizing how toxic the school system in Poland was for him, he joined our family in the Dominican Republic, where he found out that learning and healing don't have to come with negative pressure.",
        "Bruno (even if he's too cool for us) has been passionately involved in every step of packing, and he still helps me record the videos and content you see on our socials.",
      ],
    },
    {
      id: "alberto",
      name: "Alberto & family",
      role: "Our cacao partners in the Dominican Republic",
      monogram: "A",
      body: [],
      pending: true,
    },
    {
      id: "gualberto",
      name: "Gualberto",
      role: "Our cacao partner in the Dominican Republic",
      monogram: "G",
      body: [],
      pending: true,
    },
  ],

  closing: {
    text: "Every bag is made by these hands, and shared with yours.",
    cta: { label: "Shop Cacao", href: "/shop" },
  },
};
