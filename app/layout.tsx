import type { Metadata, Viewport } from "next";
import { Archivo, Martian_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const martian = Martian_Mono({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-martian",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Orbit Folio | Selected work by the Orbit design studio",
  description:
    "Orbit Folio is a concept portfolio for Orbit, a fictional design studio for identities, products and places. Every client and project shown is invented.",
  applicationName: "Orbit Folio",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#18191c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${martian.variable}`}>
      <body>{children}</body>
    </html>
  );
}
