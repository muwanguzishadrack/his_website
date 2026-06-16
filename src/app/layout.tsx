import type { Metadata } from "next";
import { Instrument_Sans, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Harvest International School — Harnessing Greatness, Raising Leaders",
  description:
    "A Life-Giving Nursery to Secondary International Christian School dedicated to harnessing greatness and raising leaders.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

        {/* Neexa chat widget */}
        <Script id="neexa-config" strategy="afterInteractive">
          {`var neexa_xgmx_cc_wpq_ms = "a1e33338-ef12-47e8-b055-bcdd772b6772";`}
        </Script>
        <Script
          src="https://chat-widget.neexa.ai/main.js?nonce=1779973852532.6372"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
