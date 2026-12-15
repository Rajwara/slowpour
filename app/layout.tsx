import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { CSSProperties, ReactNode } from "react";
import { BURST } from "@/lib/burst";
import "./globals.css";

const boldonse = localFont({ src: "./fonts/boldonse-latin-400-normal.woff2", weight: "400", variable: "--font-boldonse", fallback: ["Impact", "sans-serif"] });
const bayon = localFont({ src: "./fonts/bayon-latin-400-normal.woff2", weight: "400", variable: "--font-bayon", fallback: ["Impact", "sans-serif"] });
const manrope = localFont({ src: "./fonts/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--font-manrope", fallback: ["system-ui", "sans-serif"] });

export const metadata: Metadata = {
  title: "Kavora Coffee",
  description: "Slow-brewed iced coffee, cold brew and frappés.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${boldonse.variable} ${bayon.variable} ${manrope.variable}`} style={{ "--burst": BURST } as CSSProperties}>
      <body id="top">{children}</body>
    </html>
  );
}
