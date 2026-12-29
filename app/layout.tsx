import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import LoadingScreen from "./components/LoadingScreen";
import PixelGridHover from "./components/PixelGridHover";
import RetroCyberBackground from "./components/RetroCyberBackground";
import "./globals.css";

const maus = localFont({
  src: "./fonts/maus.ttf",
  variable: "--font-maus-display",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

const nelratineEmbers = localFont({
  src: "./fonts/Nelratine-Embers.otf",
  variable: "--font-nelratine-display",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

const gotham = localFont({
  src: [
    { path: "./fonts/Gotham-Book.otf", weight: "400", style: "normal" },
    { path: "./fonts/Gotham-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/Gotham-Bold.otf", weight: "700", style: "normal" },
    { path: "./fonts/Gotham-Black.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-gotham",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

export const metadata: Metadata = {
  title: {
    default: "AWSSBG BITS — AWS Student Builder Group",
    template: "%s — AWSSBG BITS",
  },
  description:
    "AWSSBG BITS is a student-led AWS builder community at BIT Sindri — learning cloud skills, building real projects, and growing the next builder.",
};

export const viewport: Viewport = {
  themeColor: "#080808",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${maus.variable} ${nelratineEmbers.variable} ${gotham.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-paper text-ink">
        <LoadingScreen />
        <RetroCyberBackground />
        <PixelGridHover />
        {children}
      </body>
    </html>
  );
}
