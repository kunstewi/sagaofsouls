import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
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
  title: "Saga of Souls | Wedding Photography",
  description: "Capturing the essence of love and commitment through timeless wedding photography. Explore our portfolio and let us tell your unique story.",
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
