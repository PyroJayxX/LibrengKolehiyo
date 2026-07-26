import type { Metadata } from "next";
import { Baloo_2, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = "https://librengkolehiyoph.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LibrengKolehiyoPH — Find Free College in Luzon",
    template: "%s | LibrengKolehiyoPH",
  },
  description:
    "A free school finder for students in Luzon. No login, no cost — find public and private colleges near you, compare tuition, and check board exam passing rates.",
  keywords: [
    "libreng kolehiyo",
    "free college Philippines",
    "school finder Luzon",
    "state university Luzon",
    "CHED accredited schools",
    "board exam passing rate",
  ],
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: "LibrengKolehiyoPH",
    title: "LibrengKolehiyoPH — Find Free College in Luzon",
    description:
      "A free school finder for students in Luzon. No login, no cost.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "LibrengKolehiyoPH — Find Free College in Luzon",
    description:
      "A free school finder for students in Luzon. No login, no cost.",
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
      className={`${baloo.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
