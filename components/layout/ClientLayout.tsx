'use client';

import { Navbar, Footer, ThemeCustomizer } from "@/ui";
import { ThemeManager } from "@/components/providers/ThemeManager";
import { Toaster } from "sonner";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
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
  );
}
