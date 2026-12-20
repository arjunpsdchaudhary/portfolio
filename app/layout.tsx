import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Arjun Chaudhary — Full-stack Developer",
  description:
    "Portfolio of Arjun Chaudhary, a full-stack developer and BTech IT student based in Butwal, Nepal.",
  openGraph: {
    title: "Arjun Chaudhary — Full-stack Developer",
    description: "Selected projects and work by Arjun Chaudhary.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
