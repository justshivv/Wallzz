import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import MeshBackground from "@/components/MeshBackground";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wallpix — Beautiful HD Wallpapers",
  description:
    "Discover stunning, high-resolution wallpapers for every screen. Free downloads, curated collections.",
  keywords: ["wallpapers", "HD", "4K", "free wallpapers", "backgrounds"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      {/* Inline script prevents flash-of-wrong-theme before React hydrates */}
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('wallpix-theme') || 'dark';
                document.documentElement.setAttribute('data-theme', t);
              } catch(e) {}
            `,
          }}
        />
      </head>
      {/* suppressHydrationWarning prevents false errors from browser extensions (e.g. Grammarly) that inject attributes */}
      <body suppressHydrationWarning>
        <ThemeProvider>
          <MeshBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
