import ContactIntro from "@/components/sections/ContactIntro";

export const metadata = {
  title: "Contact",
  description: "Questions about Surya ceremonial cacao, an order, or wholesale? Get in touch.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactIntro />;
}
