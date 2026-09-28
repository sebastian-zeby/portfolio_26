import type { Metadata } from "next";
import { Manrope, PT_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  weight: ["300", "400", "500"],
  subsets: ["latin"],
});

const ptMono = PT_Mono({
  variable: "--font-pt-mono",
  weight: "400",
  subsets: ["latin"],
});

const serifAccent = localFont({
  variable: "--font-serif-accent",
  src: "./fonts/NyghtSerif-LightItalic.otf",
  weight: "300",
  style: "italic",
});

export const metadata: Metadata = {
  title: "Sebastian Becker — Product Design",
  description: "Product design portfolio of Sebastian Becker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${ptMono.variable} ${serifAccent.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
