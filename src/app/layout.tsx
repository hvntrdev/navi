import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const figtree = localFont({
  src: "../../public/figtree.woff2",
  weight: "300 900",
  display: "swap",
});
export const metadata: Metadata = {
  title: "Navi — An AI salesperson for your online store",
  description:
    "Navi helps shoppers compare products, get answers, and choose what to buy.",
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
