import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Navi — AI chat widget for websites",
  description:
    "Embed an AI guide on your website. Navi learns from your content and answers visitor questions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen">
        {children}
        
        {/* Navi Chat Widget Embed */}
        <Script 
          src="http://naviaibot.netlify.app/navi-widget.js" 
          data-business-id="e4ccaf54-407e-4b40-9acf-63c4104553c9"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}