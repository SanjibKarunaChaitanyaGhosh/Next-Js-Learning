import "./globals.css";
import Navigation from "@/components/Navigation";
import { Metadata } from "next";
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
  title: {
    default: "Learning NEXT.js | Web-Development",
    template: "%s | Sanjib",
  },
  description: "Learning and Enjoying Next.js",
  keywords: ["nextjs", "reactjs", "fullstack"],
  icons: {
    icon: "/icon_Logo.png",
  },
  metadataBase: new URL("https://yourdomain.com"),
  openGraph: {
    title: "Sanjib Technical",
    description: "Join the best web development tutorial",
    url: "https://yourdomain.com",
    siteName: "Sanjib Technical",
    images: [
      {
        url: "/icon_Logo.png",
        width: 1200,
        height: 630,
        alt: "Sanjib Technical Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: " Sanjib Technical Learning ",
    description: " Learning web development from the best",
    creator: "Sanjib Ghosh",
    images: ["//icon_Logo.png"],
  },
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${WorkSans.variable}`}>
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
