import type { Metadata } from "next";
import { Fraunces, Outfit, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Arts & Cakes — Tortas Artesanales",
  description:
    "Tortas artesanales únicas para cada ocasión. Ganache, fondant y tortas talladas elaboradas en Palermo, Buenos Aires.",
  openGraph: {
    title: "Arts & Cakes — Tortas Artesanales",
    description:
      "Tortas artesanales únicas para cada ocasión. Pedidos con calendario.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${outfit.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-linen text-ink font-body antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
