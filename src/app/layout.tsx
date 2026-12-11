import type { Metadata } from "next";
import { Caveat, Manrope, Noto_Serif_Gurmukhi, Playfair_Display } from "next/font/google";
import "./globals.css";

const editorial = Playfair_Display({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const ui = Manrope({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-ui",
  display: "swap",
});

const handwritten = Caveat({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-script",
  display: "swap",
});

const punjabi = Noto_Serif_Gurmukhi({
  subsets: ["gurmukhi"],
  weight: "variable",
  variable: "--font-punjabi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Us, On Repeat. — A little piece of my heart",
  description: "A little universe, made with love by Simran for Parneet.",
  robots: { index: false, follow: false, noarchive: true, nosnippet: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en" className={`${editorial.variable} ${ui.variable} ${handwritten.variable} ${punjabi.variable}`}><body>{children}</body></html>;
}
