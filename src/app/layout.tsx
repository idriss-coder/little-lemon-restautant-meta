import type { Metadata } from "next";
import { Markazi_Text, Karla } from "next/font/google";
import { Header, Footer } from "@/shared/components";
import "./globals.css";

const markaziText = Markazi_Text({
  variable: "--font-markazi",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Little Lemon | Mediterranean Restaurant in Chicago",
  description:
    "Little Lemon is a charming neighborhood restaurant in Chicago, serving traditional Mediterranean cuisine with a modern twist. Book your table now.",
  keywords: [
    "restaurant",
    "mediterranean",
    "Chicago",
    "Little Lemon",
    "cuisine",
    "reservation",
  ],
  authors: [{ name: "Mario & Adrian" }],
  openGraph: {
    title: "Little Lemon | Mediterranean Restaurant in Chicago",
    description:
      "Traditional Mediterranean cuisine with a modern twist",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${markaziText.variable} ${karla.variable} antialiased flex min-h-screen flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
