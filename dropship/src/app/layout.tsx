import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "keeksarena — As it shoed be.",
    template: "%s | keeksarena",
  },
  description: "Discover premium shoes — sneakers, boots, heels & more. Fast shipping, easy returns.",
  openGraph: {
    title: "keeksarena",
    description: "As it Shoed Be..",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ background: "var(--soft-cream)" }}>
        {children}
      </body>
    </html>
  );
}
