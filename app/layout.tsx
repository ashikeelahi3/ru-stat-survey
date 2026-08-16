import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display, Source_Serif_4, DM_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import StructuredData from "@/components/shared/StructuredData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://pss-pfas.pro.bd'),
  title: {
    default: "Financial Anxiety & Stress Survey | Rajshahi University",
    template: "%s | RU Stat Survey"
  },
  description: "A research questionnaire on financial anxiety and perceived stress among university students, conducted by the Department of Statistics, Rajshahi University.",
  keywords: ["financial anxiety", "stress survey", "university students", "mental health", "Rajshahi University", "statistics research"],
  authors: [{ name: "Department of Statistics, Rajshahi University" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pss-pfas.pro.bd",
    siteName: "RU Stat Survey",
    title: "Financial Anxiety & Stress Survey",
    description: "Research on financial anxiety and perceived stress among university students.",
    images: ['/icon.png'],
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial Anxiety & Stress Survey",
    description: "Research on financial anxiety and perceived stress among university students.",
    images: ['/icon.png'],
    site: "https://pss-pfas.pro.bd",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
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
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} ${sourceSerif.variable} ${dmMono.variable} h-full antialiased`}
    >
      <head>
        <StructuredData />
        <meta
          name="google-site-verification"
          content="qOtbQxc0rFY1w94JLUujJ-Xu7uf0Le0us2eQcYarrqY"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}
