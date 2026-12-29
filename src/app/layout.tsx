import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import StructuredData from "@/components/seo/StructuredData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chandlerpruett.com"),

  applicationName: "Chandler Pruett Portfolio",

  title: {
    default: "Chandler Pruett | Software Engineer",
    template: "%s | Chandler Pruett",
  },

  description:
    "Florida Atlantic University Computer Science graduate, magna cum laude, with minors in Artificial Intelligence and Cybersecurity. Seeking full-time software engineering, systems engineering, AI/ML, and cybersecurity roles.",

  keywords: [
    "Chandler Pruett",
    "Software Engineer",
    "Artificial Intelligence",
    "Machine Learning",
    "Python",
    "Next.js",
    "React",
    "TypeScript",
    "Backend Development",
    "Flask",
    "SQL",
    "Software Architecture",
    "Cybersecurity",
    "Systems Engineering",
    "Swift",
    "AI",
    "JARVIS",
    "Portfolio",
  ],

  authors: [
    {
      name: "Chandler Pruett",
      url: "https://chandlerpruett.com",
    },
  ],

  creator: "Chandler Pruett",

  publisher: "Chandler Pruett",

  category: "Technology",

  classification: "Software Engineering Portfolio",

  alternates: {
    canonical: "/",
  },

  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://chandlerpruett.com",

    siteName: "Chandler Pruett",

    title: "Chandler Pruett | Software Engineer",

    description:
      "Computer Science graduate magna cum laude focused on software and systems engineering, AI and machine learning, and cybersecurity.",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Chandler Pruett Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Chandler Pruett | Software Engineer",

    description:
      "Computer Science graduate magna cum laude seeking full-time engineering opportunities in software, systems, AI/ML, and cybersecurity.",

    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },

  manifest: "/site.webmanifest",

  appleWebApp: {
    capable: true,
    title: "Chandler Pruett",
    statusBarStyle: "default",
  },

  verification: {
    google: "81Roh30rapjwkhY-gT9YTuiiWpGY1qpiS5ezkD_vIME",
    // Add Bing verification here later if desired.
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Skip link for keyboard users */}
        <a
          href="#main-content"
          className="
            sr-only
            focus:not-sr-only
            focus:absolute
            focus:left-6
            focus:top-6
            focus:z-[100]
            focus:rounded-xl
            focus:bg-cyan-500
            focus:px-5
            focus:py-3
            focus:font-semibold
            focus:text-white
            focus:outline-none
            focus:ring-2
            focus:ring-white
          "
        >
          Skip to main content
        </a>

        <StructuredData />

        {children}
      </body>
    </html>
  );
}
