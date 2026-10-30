import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Black Belt Martial Arts Academy | Islamabad & Rawalpindi",
  description:
    "Professional martial arts training from white belt to black belt in Islamabad and Rawalpindi. Book a free trial class today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
