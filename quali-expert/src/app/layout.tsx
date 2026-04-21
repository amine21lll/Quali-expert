import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quali-Expert | Conseil ISO & Management de la Qualité au Maroc",
  description:
    "Quali-Expert accompagne les entreprises dans la mise en place de systèmes de management ISO (9001, 14001, 45001, 22000, 27001), la structuration organisationnelle et l'amélioration continue.",
  keywords: [
    "ISO 9001 Maroc",
    "certification ISO",
    "management qualité",
    "conseil ISO",
    "audit interne",
    "amélioration continue",
    "Quali-Expert",
  ],
  openGraph: {
    title: "Quali-Expert | Conseil ISO & Management de la Qualité",
    description:
      "Des systèmes qualité conçus pour être utilisés, pas pour être ignorés.",
    type: "website",
    locale: "fr_MA",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
