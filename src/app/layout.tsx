import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tonewalk Records – Direct Sales",
  description: "New & sealed vinyl, CDs and box sets. Buy direct and save vs eBay. Contact tony.tonewalk@outlook.com or 07717 547488.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
