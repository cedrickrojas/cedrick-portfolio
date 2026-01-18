import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-geist-sans',
});

export const metadata: Metadata = {
  title: "Cedrick - Graphic Designer Portfolio",
  description: "Creating bold visual identities and stunning designs that bring brands to life.",
  keywords: ["Graphic Designer", "Portfolio", "Brand Identity", "Visual Design", "Logo Design"],
  authors: [{ name: "Cedrick" }],
  openGraph: {
    title: "Cedrick - Graphic Designer Portfolio",
    description: "Creating bold visual identities and stunning designs",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
