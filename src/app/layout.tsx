import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-plex"
});

const SITE_URL = "https://nikitaberezhnyj.github.io";
const title = "QuickCV: free CV builder with real text PDF export";
const description =
  "Build a one-page CV in your browser and download it as a real text PDF with selectable text and clickable links. Free, no sign-up, Latin and Cyrillic.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/QuickCV/" },
  openGraph: { title, description, url: "/QuickCV/", siteName: "QuickCV", type: "website" },
  twitter: { card: "summary_large_image", title, description }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={plex.variable}>{children}</body>
    </html>
  );
}
