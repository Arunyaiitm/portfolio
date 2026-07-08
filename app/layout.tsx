import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ananya — Researcher of Unreliable Narrators",
  description:
    "Predoctoral Research Fellow at Stanford GSB. I build systems that read what organizations and language models do, not what they say.",
  openGraph: {
    title: "Ananya — Researcher of Unreliable Narrators",
    description:
      "Every résumé is a self-report. This one lets you cross-examine the evidence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Fonts via <link> (not next/font) so builds work offline; swap keeps CLS low. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Caveat:wght@500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
