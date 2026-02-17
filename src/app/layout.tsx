import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "6ixCamp | Los Angeles — April 2026",
  description:
    "A 2-day development camp with 6ix. Los Angeles, April 2026. 15 spots only.",
  openGraph: {
    title: "6ixCamp | Los Angeles — April 2026",
    description:
      "A 2-day development camp for artists and producers. 15 spots. No fluff, just work.",
    images: [
      {
        url: "/images/6ix-producer.jpg",
        width: 1200,
        height: 630,
        alt: "6ixCamp",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "6ixCamp | Los Angeles — April 2026",
    description:
      "A 2-day development camp for artists and producers. 15 spots. No fluff, just work.",
    images: ["/images/6ix-producer.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.className} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
