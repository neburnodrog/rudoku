import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import { APP_NAME, APP_ORIGIN, APP_TAGLINE } from "@/config/app";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(APP_ORIGIN),
  title: APP_NAME,
  description: APP_TAGLINE,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body className="min-h-dvh bg-ground font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
