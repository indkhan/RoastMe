import type {Metadata, Viewport} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

/** Canonical URL for OG/metadata; override with NEXT_PUBLIC_SITE_URL in any environment. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ||
  (process.env.NODE_ENV === 'production'
    ? 'https://roastedme.vercel.app'
    : undefined);

export const metadata: Metadata = {
  title: 'RoastMe | Get Roasted by AI',
  description: 'Find out what your friends really think of you. Get a savage AI-generated roast and share it.',
  ...(siteUrl ? {metadataBase: new URL(siteUrl)} : {}),
};

/** Chrome / Safari UI tint; favicon from `app/icon.svg`, touch icon from `app/apple-icon.tsx`. */
export const viewport: Viewport = {
  themeColor: '#2A2422',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <main className="min-h-screen flex flex-col">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}
