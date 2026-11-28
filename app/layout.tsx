import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const font = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Websites for small businesses | Frontend Developer",
  description: "Mobile-friendly websites built with Next.js.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={font.className}>{children}</body>
    </html>
  );
}