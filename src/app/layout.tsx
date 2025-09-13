import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/providers/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Raksha - Premium Travel & Experiences in Sri Lanka",
  description: "Book chauffeured cars, adventure activities, photographers, and curated tours in Sri Lanka. Your trusted partner for premium travel experiences.",
  keywords: "Sri Lanka travel, chauffeured cars, adventure activities, photographers, tour packages, luxury travel",
  authors: [{ name: "Raksha Team" }],
  openGraph: {
    title: "Raksha - Premium Travel & Experiences in Sri Lanka",
    description: "Book chauffeured cars, adventure activities, photographers, and curated tours in Sri Lanka.",
    type: "website",
    locale: "en_LK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raksha - Premium Travel & Experiences in Sri Lanka",
    description: "Book chauffeured cars, adventure activities, photographers, and curated tours in Sri Lanka.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}