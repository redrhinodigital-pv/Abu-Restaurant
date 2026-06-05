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
  title: "New Abu Restaurant | Premium Dining & Ordering",
  description: "Authentic Multi Cuisine Restaurant in Chennai. Experience rich flavors of Mughalai, Tandoori, Chinese & Shawarma dishes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-abu-black text-white selection:bg-abu-gold selection:text-black">
        {children}
      </body>
    </html>
  );
}
