'use client';

import dynamic from 'next/dynamic';
import React from 'react';

// Dynamically import components to avoid SSR issues and keep library fast
const AIChatRaw = dynamic(() => import('@/components/ui/AIChat').then(mod => mod.AIChat), { ssr: false });
const PDFProcessorRaw = dynamic(() => import('@/components/ui/PDFProcessor').then(mod => mod.PDFProcessor), { ssr: false });
const NavbarRaw = dynamic(() => import('@/components/layouts/Navbar'), { ssr: false });
const ThemeCustomizerRaw = dynamic(() => import('@/components/ui/ThemeCustomizer').then(mod => mod.ThemeCustomizer), { ssr: false });
const SearchAutocompleteRaw = dynamic(() => import('@/components/templates/SearchAutocomplete'), { ssr: false });

export const ComponentPreview: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'ai-chat':
      return <div className="max-w-md mx-auto"><AIChatRaw /></div>;
    case 'pdf-processor':
      return <div className="max-w-md mx-auto"><PDFProcessorRaw /></div>;
    case 'navbar':
      return <div className="border border-border rounded-xl overflow-hidden"><NavbarRaw brandName="PREVIEW-NAV" /></div>;
    case 'theme-customizer':
      return <div className="flex justify-center p-12 bg-secondary/20 rounded-2xl"><ThemeCustomizerRaw /></div>;
    case 'search-autocomplete':
      return <div className="max-w-lg mx-auto py-12"><SearchAutocompleteRaw placeholder="Search components..." /></div>;
    default:
      return (
        <div className="p-12 text-center bg-muted/20 border border-dashed border-border rounded-2xl">
          <p className="text-muted-foreground italic">Preview not available for this component ID.</p>
        </div>
      );
  }
};
