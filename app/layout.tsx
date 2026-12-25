import Footer from "./components/sections/Footer";
import Navbar from "./components/sections/Navbar";
import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const heading = Cormorant_Garamond({
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  subsets: ["latin"],
});

const body = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saga of Souls | Architectural Symmetry",
  description: "An architectural study of concrete, natural light, and symmetry.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Footer />
        <Navbar />
      </body>
    </html>
  );
}
