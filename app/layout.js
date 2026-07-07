import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/ThemeProvider";
import { LangProvider } from "@/lib/LangProvider";
import PageLoader from "@/components/PageLoader";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-mono",
});

export const metadata = {
  title: "Ahmad Sabili | Portofolio",
  description:
    "Ahmad Sabili Alghifari — Web Developer berbasis di Tangerang, Indonesia. Front-End & Full-Stack development dengan React, Next.js, PHP (Laravel, CodeIgniter), dan MySQL.",
  keywords: "HTML,CSS,JAVASCRIPT, PORTOFOLIO",
  icons: {
    icon:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%238B5CF6'/%3E%3Cstop offset='1' stop-color='%23FF9F5A'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100' height='100' rx='26' fill='%23121218'/%3E%3Ccircle cx='50' cy='50' r='30' fill='url(%23g)'/%3E%3C/svg%3E",
  },
  openGraph: {
    type: "website",
    title: "Ahmad Sabili Alghifari | Web Developer",
    description:
      "Portofolio Ahmad Sabili Alghifari — Web Developer yang membangun antarmuka responsif dan interaktif dengan React, PHP, dan MySQL.",
    images: ["/images/profile.png"],
  },
  twitter: {
    card: "summary",
    title: "Ahmad Sabili Alghifari | Web Developer",
    description: "Portofolio Ahmad Sabili Alghifari — Web Developer berbasis di Tangerang, Indonesia.",
    images: ["/images/profile.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#F5F4FA" id="metaThemeColor" />
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable} font-body`}>
        <PageLoader />
        <ThemeProvider>
          <LangProvider>{children}</LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
