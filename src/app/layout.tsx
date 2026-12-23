import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://saltandserendipity.co"),
  title: { default: "Salt & Serendipity | Bay Area events and meetups", template: "%s | Salt & Serendipity" },
  description: "A Bay Area community that gets people together in real life for cold plunges, meetups, and plans worth saying yes to.",
  openGraph: { siteName: "Salt & Serendipity", type: "website", images: [{ url: "/images/bay-hero.jpg", alt: "Friends walking toward the water at sunrise with the Golden Gate Bridge behind them" }] },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${montserrat.variable} ${playfair.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
