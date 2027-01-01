import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import { Roboto } from "next/font/google";
import { Work_Sans } from "next/font/google";

const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable : "--font--roboto",
});

const WorkSans = Work_Sans({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font--work_sans",
});

export const metadata: Metadata = {
  title: "My Website",
  description: "Learning Next.js",
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${WorkSans.variable}`}>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
