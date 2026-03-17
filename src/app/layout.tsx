import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Unity Pilling | Professional Pilling & Foundation Services",
  description: "Expert pilling services in Ahmedabad, Gujarat. 5+ years experience in Pile Chipping, Pile Cap, Auger Pile, Under Reamer Pile, and more.",
  keywords: "Unity Pilling, Ahmedabad pilling services, pile chipping, pile cap making, auguar pile, under reamer pile, truck mounted pile, tractor mounted pile, DMC pile, hydraulic machine pile",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
