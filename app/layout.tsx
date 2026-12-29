import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import LoadingScreen from "./components/LoadingScreen";
import PixelGridHover from "./components/PixelGridHover";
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
  title: {
    default: "AWSSBG BITS — AWS Student Builder Group",
    template: "%s — AWSSBG BITS",
  },
  description:
    "AWSSBG BITS is a student-led AWS builder community at BIT Sindri — learning cloud skills, building real projects, and growing the next builder.",
};

export const viewport: Viewport = {
  themeColor: "#0b0d11",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-paper bg-blueprint text-ink">
        <LoadingScreen />
        <PixelGridHover />
        {children}
      </body>
    </html>
  );
}
