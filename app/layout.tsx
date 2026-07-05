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
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..500&family=Spline+Sans:wght@300;400;500;600&family=Spline+Sans+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
