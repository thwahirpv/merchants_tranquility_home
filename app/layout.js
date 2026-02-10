
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "Merchant's Tranquility Homestay",
  description: "A serene homestay in the heart of Wayanad.",
};

export default function RootLayout({ children }) {
  return (
    <html 
    lang="en"
    className={`${cormorant.variable} ${manrope.variable}`}
    >
      <body
        className={` font-body antialiased bg-background text-text`}
      >
        {children}
      </body>
    </html>
  );
}
