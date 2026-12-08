import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
const pinyon = Pinyon_Script({ variable: "--font-pinyon", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Nysa Beauty and Wellness Spa · Massage & Spa in Chanda Nagar, Hyderabad",
  description:
    "Oil, aroma, deep tissue and four-hands massages at Nysa Beauty and Wellness Spa, PJR Enclave Road, Chanda Nagar, Hyderabad. Open 10 AM – 8 PM. Call 9573092612.",
  openGraph: {
    title: "Nysa Beauty and Wellness Spa",
    description: "Relax · Rejuvenate · Reconnect. Massage services in Chanda Nagar, Hyderabad.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = { themeColor: "#1a0815" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DaySpa",
  name: "Nysa Beauty and Wellness Spa",
  telephone: "+919573092612",
  address: {
    "@type": "PostalAddress",
    streetAddress: "PJR Enclave Road, Deepthisri Nagar, Chanda Nagar",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500050",
    addressCountry: "IN",
  },
  priceRange: "₹1200 – ₹3000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} ${pinyon.variable} antialiased`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
