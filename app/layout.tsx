import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Load the font bundled with this project instead of downloading Google Fonts
// during the Vercel build. This keeps production builds independent of the
// Google Fonts CSS response and network availability.
const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "A Little Reminder of You",
  description:
    "A personal appreciation — some flowers, some words, and a few things noticed about you.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="bg-ivory text-charcoal antialiased paper-texture min-h-screen">
        {children}
      </body>
    </html>
  );
}
