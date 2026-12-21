import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const figtree = localFont({
  src: "./fonts/latin.woff2",
  weight: "300 900",
  display: "swap",
});
export const metadata: Metadata = {
  title: "Navi — Your best salesperson. Always on.",
  description:
    "Meet the AI sales associate that helps your customers find the right product on your website.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={figtree.className} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
