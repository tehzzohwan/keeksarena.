import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/ui/Providers";

export const metadata: Metadata = {
  title: {
    default: "keeksarena — Just As It Shoed Be.",
    template: "%s | keeksarena",
  },
  description: "Nigeria's premium shoe store. Nike, Adidas, Gucci, Louboutin & more. Authentic footwear delivered to your door.",
  openGraph: {
    title: "keeksarena",
    description: "Just As It Shoed Be",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        {/* Prevent dark mode flash */}
        <script dangerouslySetInnerHTML={{
          __html: `
            try {
              const saved = localStorage.getItem('keeksarena-theme');
              const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
              const theme = saved || preferred;
              if (theme === 'dark') document.documentElement.classList.add('dark');
            } catch(e) {}
          `
        }} />
      </head>
      <body style={{ background: "var(--page-bg)" }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
