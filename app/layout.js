import localFont from "next/font/local";
import "./globals.css";
import { FAQS } from "@/lib/constants";

const cormorant = localFont({
  src: [
    {
      path: "../public/fonts/CormorantGaramond-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/CormorantGaramond-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/CormorantGaramond-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/CormorantGaramond-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = localFont({
  src: [
    {
      path: "../public/fonts/Manrope-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Manrope-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Manrope-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "Merchant's Tranquility Home | 2BHK Private Villa in Wayanad, Kerala",
  description: "Escape to Merchant's Tranquility Home, a peaceful 2BHK private villa in Vythiri, Wayanad. Ideal for families up to 8 guests. Scenic views, modular kitchen, cozy sit-out, and close to top Wayanad attractions. Book your serene stay today.",
  keywords: [
    "homestay in wayanad",
    "2BHK villa in wayanad",
    "private villa in vythiri",
    "family stay in wayanad",
    "homestay near wayanad attractions",
    "merchant's tranquility home",
    "Homestay in Vythiri",
    "Merchants Tranquility Home",
    "Merchants home",
    "Peaceful homestay Kerala"
  ],
  metadataBase: new URL("https://merchantshome.in"),
  alternates: {
    canonical: "https://merchantshome.in",
  },
  icons: {
    icon: "/assets/tab_logo.svg",
    shortcut: "/assets/tab_logo.svg",
    apple: "/assets/tab_logo.svg",
  },
  openGraph: {
    title: "Merchant's Tranquility Home | 2BHK Private Villa in Wayanad, Kerala",
    description: "Escape to Merchant's Tranquility Home, a peaceful 2BHK private villa in Vythiri, Wayanad. Ideal for families up to 8 guests.",
    url: "https://merchantshome.in",
    siteName: "Merchant's Tranquility Home",
    locale: "en_IN",
    type: "website",
    images: ["/assets/tab_logo.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Merchant's Tranquility Home | 2BHK Private Villa in Wayanad, Kerala",
    description: "Escape to Merchant's Tranquility Home, a peaceful 2BHK private villa in Vythiri, Wayanad. Ideal for families up to 8 guests.",
    images: ["/assets/tab_logo.svg"],
  },
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "Wayanad",
    "geo.position": "11.540;76.051",
    "ICBM": "11.540, 76.051",
  },
};

export default function RootLayout({ children }) {
  const lodgingSchema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Merchant's Tranquility Home",
    "image": "https://merchantshome.in/assets/tab_logo.svg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "J293+58 Vythiri",
      "addressLocality": "Vythiri",
      "addressRegion": "Kerala",
      "postalCode": "673575",
      "addressCountry": "IN"
    },
    "telephone": "+91 96633 13928",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "18"
    },
    "priceRange": "₹₹"
  };

  // Safe check for FAQS to avoid build errors if not imported yet (though I will add import next)
  const faqList = (typeof FAQS !== 'undefined' ? FAQS : []);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqList.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": typeof faq.answer === 'string' ? faq.answer : "Please refer to our website for detailed information."
      }
    }))
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body
        className={` font-body antialiased bg-background text-text`}
      >
        {children}
      </body>
    </html>
  );
}
