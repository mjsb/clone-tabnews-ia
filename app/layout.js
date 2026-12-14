import { Outfit, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  preload: false,
});

export const metadata = {
  title: "TabNews — Quebrado de propósito",
  description:
    "Estamos neste exato momento reconstruindo o TabNews, um lugar na internet para quem trabalha com tecnologia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${sourceSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
