import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Panificadora Mauri | Pan Artesanal en San Juan, Argentina",
  description:
    "Panificadora Mauri: 45 años compartiendo nobleza. Pan artesanal, pastas frescas, embutidos y más en 6 sucursales de San Juan y Mendoza, Argentina.",
  keywords: [
    "panadería",
    "pan artesanal",
    "San Juan",
    "pastas frescas",
    "embutidos",
    "Mauri",
    "catering",
    "facturas",
  ],
  openGraph: {
    title: "Panificadora Mauri",
    description: "Compartiendo nobleza por 45 años",
    siteName: "Panificadora Mauri",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${lato.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
