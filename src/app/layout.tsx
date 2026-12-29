import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Self-hosted by next/font, so there is no extra request to Google at runtime.
const font = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

// Runs before the page is drawn, so a saved dark choice never flashes light. Light unless dark was chosen (ThemeToggle).
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export const metadata: Metadata = { title: "Furnace & AC Experts", description: "Business manager" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The script may add data-theme before React loads, hence suppressHydrationWarning (it covers this element only).
    <html lang="en" className={font.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
