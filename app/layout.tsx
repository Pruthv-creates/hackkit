import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono, Inter, Outfit, Lora, Space_Mono } from "next/font/google";
import "../styles/globals.css";
import { ThemeManager } from "@/components/providers/ThemeManager";
import { Navbar, Footer, ThemeCustomizer } from "@/ui";

import { Toaster } from "sonner";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Hackathon Starter Kit",
  description: "Built for speed and aesthetics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} ${outfit.variable} ${lora.variable} ${spaceMono.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeManager>
          <Navbar 
            brandName="HACKATHON-KIT" 
            links={[
              { label: 'Showcase', href: '/' },
              { label: 'Documentation', href: '/docs' },
            ]}
            onSearch={(query) => console.log('Searching for:', query)}
          />
          {children}
          <Footer 
            brandName="HACKATHON-KIT" 
            brandDescription="The premium starter kit for elite hackathon projects."
            sections={[
              {
                title: "Product",
                links: [
                  { label: "Features", href: "#" },
                  { label: "Components", href: "#" },
                  { label: "Templates", href: "#" }
                ]
              },
              {
                title: "Company",
                links: [
                  { label: "About", href: "#" },
                  { label: "Privacy", href: "#" },
                  { label: "Terms", href: "#" }
                ]
              }
            ]}
          />
          <Toaster position="top-right" richColors />
          <ThemeCustomizer />
        </ThemeManager>
      </body>
    </html>
  );
}
