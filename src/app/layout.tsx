import type { Metadata } from "next";
import { Familjen_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import CookieBanner from "@/components/layout/CookieBanner";
import ToastContainer from "@/components/ui/ToastContainer";

const familjenGrotesk = Familjen_Grotesk({
  variable: "--font-familjen-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://voyageer.com"),
  title: {
    default: "Voyageer — Premium Travel Organization",
    template: "%s | Voyageer",
  },
  description:
    "Premium travel organization systems. Packing cubes, shoe bags, toiletry organizers, and more. Travel smarter, pack better.",
  openGraph: {
    title: "Voyageer — Premium Travel Organization",
    description:
      "Premium travel organization systems. Packing cubes, shoe bags, toiletry organizers, and more.",
    type: "website",
    siteName: "Voyageer",
    images: [
      {
        url: "/images/products/p0347.jpg",
        width: 1200,
        height: 630,
        alt: "Voyageer Premium Travel Organization",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Voyageer — Premium Travel Organization",
    description:
      "Premium travel organization systems. Travel smarter, pack better.",
    images: ["/images/products/p0347.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${familjenGrotesk.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <CookieBanner />
        <ToastContainer />
      </body>
    </html>
  );
}
