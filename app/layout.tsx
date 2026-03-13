import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "../styles/globals.css";
import { ThemeManager } from "@/components/providers/ThemeManager";
import { ThemeCustomizer } from "@/components/ui/ThemeCustomizer";
import Navbar from "@/components/layouts/Navbar";

import { Toaster } from "sonner";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakarta.variable} ${geistMono.variable} antialiased`}>
        <ThemeManager>
          <Navbar brandName="HACKATHON-KIT" />
          {children}
          <Toaster position="top-right" richColors />
          <ThemeCustomizer />
        </ThemeManager>
      </body>
    </html>
  );
}
