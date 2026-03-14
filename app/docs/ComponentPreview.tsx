'use client';

import dynamic from 'next/dynamic';
import React from 'react';

// Dynamically import components to avoid SSR issues and keep library fast
const AIChatRaw = dynamic(() => import('@/ui/features/AIChat').then(mod => mod.AIChat), { ssr: false });
const PDFProcessorRaw = dynamic(() => import('@/ui/features/PDFProcessor').then(mod => mod.PDFProcessor), { ssr: false });
const ThemeCustomizerRaw = dynamic(() => import('@/ui/features/ThemeCustomizer').then(mod => mod.ThemeCustomizer), { ssr: false });
const NavbarRaw = dynamic(() => import('@/ui/features/Navbar').then(mod => mod.Navbar), { ssr: false });
const SearchAutocompleteRaw = dynamic(() => import('@/ui/features/SearchAutocomplete').then(mod => mod.SearchAutocomplete), { ssr: false });
const AuthLoginRaw = dynamic(() => import('@/ui/features/AuthLogin').then(mod => mod.AuthLogin), { ssr: false });
const ButtonRaw = dynamic(() => import('@/ui/components/Button').then(mod => mod.Button), { ssr: false });
const CardRaw = dynamic(() => import('@/ui/components/Card').then(mod => mod.Card), { ssr: false });
const InputRaw = dynamic(() => import('@/ui/components/Input').then(mod => mod.Input), { ssr: false });
const TeamChatRaw = dynamic(() => import('@/ui/features/TeamChat/TeamChat').then(mod => mod.TeamChat), { ssr: false });
const VoiceCommsRaw = dynamic(() => import('@/ui/features/VoiceComms/VoiceComms').then(mod => mod.VoiceComms), { ssr: false });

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
    case 'auth-login':
      return (
        <div className="max-w-md mx-auto py-8">
          <AuthLoginRaw />
        </div>
      );
    case 'button':
      return <div className="flex flex-wrap gap-4 items-center justify-center"><ButtonRaw>Primary</ButtonRaw><ButtonRaw variant="outline">Outline</ButtonRaw><ButtonRaw loading>Loading</ButtonRaw></div>;
    case 'card':
      return <CardRaw className="max-w-sm"><div className="p-6">This is a card primitive.</div></CardRaw>;
    case 'input':
      return <div className="max-w-sm mx-auto"><InputRaw label="Email" placeholder="Enter your email" /></div>;
    case 'team-chat':
      return <div className="w-full max-w-4xl mx-auto"><TeamChatRaw /></div>;
    case 'voice-comms':
      return (
        <div className="w-full max-w-2xl mx-auto">
          <VoiceCommsRaw 
            caseId="demo-case" 
            currentUser={{ id: 'user-1', name: 'Commander PR' }} 
          />
        </div>
      );
    default:
      return (
        <div className="p-12 text-center bg-muted/20 border border-dashed border-border rounded-2xl">
          <p className="text-muted-foreground italic">Preview not available for this component ID.</p>
        </div>
      );
  }
};
