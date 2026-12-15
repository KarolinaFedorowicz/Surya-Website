import type { Metadata } from "next";
import { Gilda_Display, Marcellus } from "next/font/google";
import Header from "@/components/layout/Header";
import Banner from "@/components/layout/Banner";
import Footer from "@/components/layout/Footer";
import CartProvider from "@/components/cart/CartProvider";
import MetaPixel from "@/components/analytics/MetaPixel";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// Both faces are self-hosted and subset by next/font, with font-display: swap,
// so these display serifs never block first paint. Exposed as CSS variables and
// consumed through --font-display / --font-body in src/styles/tokens.css.
const gildaDisplay = Gilda_Display({
  variable: "--font-gilda-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Defaults for every page. A page sets its own `title` (filled into the
// template) and `alternates.canonical`. The canonical matters here: proxy.ts
// accepts ?country=XX on any URL, and without a canonical Google can treat
// each of those as a separate, duplicate page.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Surya Cacao | Ceremonial Cacao from the Dominican Republic",
    template: "%s | Surya Cacao",
  },
  description:
    "Pure ceremonial cacao from one partner family farm in the Dominican Republic. Made for the first hour of your day. Your morning cup is your ceremony.",
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    images: [
      {
        url: "/assets/photos/shop/01-pouch-front.jpg",
        alt: "Surya Ceremonial Cacao 500g pouch",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${gildaDisplay.variable} ${marcellus.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <Header />
          <Banner />
          {children}
          <Footer />
        </CartProvider>
        <MetaPixel />
      </body>
    </html>
  );
}
