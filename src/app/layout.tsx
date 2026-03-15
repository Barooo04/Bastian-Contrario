import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bastiancontrariosteria.it"),
  title: "Osteria Bastian Contrario | Cucina Tradizionale Italiana",
  description:
    "Scopri Osteria Bastian Contrario: pasta fresca, forno a legna, menu stagionali e ingredienti locali. Prenota il tuo tavolo online.",
  keywords: [
    "osteria",
    "ristorante italiano",
    "cucina tradizionale",
    "menu stagionale",
    "prenotazione tavolo",
    "ristorante locale",
  ],
  openGraph: {
    title: "Osteria Bastian Contrario",
    description:
      "Tradizione, ingredienti locali e cucina autentica in un ambiente elegante e familiare.",
    url: "https://www.bastiancontrariosteria.it",
    siteName: "Osteria Bastian Contrario",
    locale: "it_IT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
