import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sundae - Your Voice Assistant | Transform Speech to Polished Text Instantly",
  description: "Meet Sundae, the voice assistant that transforms your speech into polished text instantly. With AI personas and lightning-fast commands, go from thought to finished text in seconds.",
  keywords: ["voice assistant", "speech to text", "AI writing", "transcription", "productivity", "voice dictation"],
  authors: [{ name: "Sundae Team" }],
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
    other: [
      {
        rel: 'android-chrome',
        url: '/android-chrome-192x192.png',
      },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: "Sundae - Your Voice Assistant",
    description: "Transform your speech into polished text instantly with AI personas and smart commands.",
    url: "https://sundae.app",
    siteName: "Sundae",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sundae Voice Assistant",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sundae - Your Voice Assistant",
    description: "Transform your speech into polished text instantly with AI personas and smart commands.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}