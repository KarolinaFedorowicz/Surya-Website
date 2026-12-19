// "Meet the people who make your cacao" page (/meet-the-people).
//
// Copy is Karolina's own story, edited for flow and grammar only: same facts,
// same voice, first person throughout.
//
// PHOTOS: portraits live in public/assets/photos/people/, cropped to 4:5.
// A person without `photo` gets a monogram plate instead of an empty frame.
//
// PENDING: a person with `pending: true` is not rendered (e.g. a bio still
// being written).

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
  /** Full-width photo banner at the bottom, carrying only the slogan. */
  closing: { slogan: string; image: { src: string; alt: string } };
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
        alt: "Karolina laughing on a sunny beach, holding up a bag of Surya Ceremonial Cacao",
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
      id: "violetta-and-dawid",
      name: "Violetta & Dawid",
      role: "My mom and her husband",
      photo: {
        src: "/assets/photos/people/violetta-and-david.jpg",
        alt: "Dawid and Violetta smiling together in a selfie",
      },
      monogram: "V & D",
      body: [
        "Violetta is my mom, and Dawid is her husband. A couple of years ago they moved from Poland to the Dominican Republic, after falling in love with the island's magical energy and natural beauty.",
        "My mom is an absolute force. Born and raised in Uzbekistan, she built a life in Poland and has now settled in the Dominican Republic. She has spent decades practicing being closer to the source, and that's how she and Dawid met: on a spiritual journey in India.",
        "Dawid practices holistic health. He caught Lyme disease back in Poland, and years of antibiotic therapies left him with more damage than benefit. Like me, he took things into his own hands, and food and herbs helped him recover.",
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
      id: "adriano-and-gualberto",
      name: "Adriano & Gualberto",
      role: "Our cacao partners in Pimentel, Dominican Republic",
      photo: {
        src: "/assets/photos/people/adriano-and-gualberto.jpg",
        alt: "Adriano and Gualberto standing under a cacao tree",
      },
      monogram: "A & G",
      body: [
        "Adriano and Gualberto have worked with cacao for decades, and their families have been part of the craft for generations. Together, they started a local collaboration with cacao farmers in Pimentel, Dominican Republic.",
        "Their standard is simple: top-quality cacao is never rushed. They keep a generous percentage of cacao butter, and they bring the local community into every step, so the work gives back to the people around them and the cacao becomes a true product of love.",
        "Every step is done by local hands. Communities of local farmers and groups of women oversee the hand-picking of the cacao pods, the peeling of the beans, and the making of the paste.",
      ],
    },
  ],

  closing: {
    slogan: "Love your Love. Your morning cup is your ceremony.",
    image: {
      src: "/assets/photos/people/team-under-cacao-tree.jpg",
      alt: "The Surya family and cacao partners waving under a cacao tree in Pimentel",
    },
  },
};
