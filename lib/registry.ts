import { 
  Bot, Layout, Search, Mail, Type, 
  Palette, MousePointer2, FileText, 
  Settings, CreditCard, MessageSquare, 
  Mic, User, CheckSquare 
} from 'lucide-react';
import React from 'react';

export type ComponentCategory = 'Layout' | 'AI & Tools' | 'Search & Data' | 'Base UI';

export interface ModularFile {
  name: string;
  type: 'file' | 'directory';
  path: string;
}

export interface ComponentMetadata {
  id: string;
  name: string;
  description: string;
  category: ComponentCategory;
  icon: any;
  difficulty: 'Simple' | 'Modular' | 'Advanced';
  modularStructure: ModularFile[];
}

export const COMPONENT_REGISTRY: ComponentMetadata[] = [
  // --- BASE UI ---
  {
    id: 'button',
    name: 'Button',
    description: 'Animated primitive with multiple variants, sizes, and loading states.',
    category: 'Base UI',
    icon: MousePointer2,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'Button.tsx', type: 'file', path: 'Button.tsx' },
      { name: 'Button.types.ts', type: 'file', path: 'Button.types.ts' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'card',
    name: 'Card',
    description: 'Structural container for grouping related content and actions.',
    category: 'Base UI',
    icon: Layout,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'Card.tsx', type: 'file', path: 'Card.tsx' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'input',
    name: 'Input',
    description: 'Form primitive with label support, error states, and focus animations.',
    category: 'Base UI',
    icon: Type,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'Input.tsx', type: 'file', path: 'Input.tsx' },
      { name: 'Input.types.ts', type: 'file', path: 'Input.types.ts' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },

  // --- FEATURES & AGENTS ---
  {
    id: 'ai-chat',
    name: 'AIChat',
    description: 'A comprehensive AI chat interface with file support, voice, and media generation.',
    category: 'AI & Tools',
    icon: MessageSquare,
    difficulty: 'Advanced',
    modularStructure: [
      { name: 'AIChat.tsx', type: 'file', path: 'AIChat.tsx' },
      { name: 'hooks/useAIChat.ts', type: 'file', path: 'hooks/useAIChat.ts' },
      { name: 'components/', type: 'directory', path: 'components/' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'pdf-processor',
    name: 'PDFProcessor',
    description: 'Autonomous PDF agent that extracts text and answers questions via AI.',
    category: 'AI & Tools',
    icon: FileText,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'PDFProcessor.tsx', type: 'file', path: 'PDFProcessor.tsx' },
      { name: 'hooks/usePDFProcessor.ts', type: 'file', path: 'hooks/usePDFProcessor.ts' },
      { name: 'components/', type: 'directory', path: 'components/' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'search-autocomplete',
    name: 'SearchAutocomplete',
    description: 'Debounced search system with real-time results dropdown and keyboard navigation.',
    category: 'Search & Data',
    icon: Search,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'SearchAutocomplete.tsx', type: 'file', path: 'SearchAutocomplete.tsx' },
      { name: 'hooks/useSearch.ts', type: 'file', path: 'hooks/useSearch.ts' },
      { name: 'components/', type: 'directory', path: 'components/' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'theme-customizer',
    name: 'ThemeCustomizer',
    description: 'Advanced real-time theme engine for controlling HSL colors and typography tokens.',
    category: 'AI & Tools',
    icon: Palette,
    difficulty: 'Advanced',
    modularStructure: [
      { name: 'ThemeCustomizer.tsx', type: 'file', path: 'ThemeCustomizer.tsx' },
      { name: 'components/', type: 'directory', path: 'components/' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'auth-login',
    name: 'AuthLogin',
    description: 'Authentication layout for email/password with optional social sign-in entrypoint.',
    category: 'Layout',
    icon: User,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'AuthLogin.tsx', type: 'file', path: 'AuthLogin/AuthLogin.tsx' },
      { name: 'index.ts', type: 'file', path: 'AuthLogin/index.ts' },
    ]
  },
  {
    id: 'team-chat',
    name: 'TeamChat',
    description: 'Real-time collaborative chat with group channels and instant message broadcasting.',
    category: 'AI & Tools',
    icon: MessageSquare,
    difficulty: 'Advanced',
    modularStructure: [
      { name: 'TeamChat.tsx', type: 'file', path: 'TeamChat/TeamChat.tsx' },
      { name: 'lib/hooks/useTeamChat.ts', type: 'file', path: 'lib/hooks/useTeamChat.ts' },
      { name: 'lib/supabase.ts', type: 'file', path: 'lib/supabase.ts' },
    ]
  },
  {
    id: 'voice-comms',
    name: 'VoiceComms',
    description: 'High-fidelity WebRTC voice communication layer with P2P mesh networking and encryption.',
    category: 'AI & Tools',
    icon: Mic,
    difficulty: 'Advanced',
    modularStructure: [
      { name: 'VoiceComms.tsx', type: 'file', path: 'VoiceComms/VoiceComms.tsx' },
      { name: 'PeerAudioPlayer.tsx', type: 'file', path: 'VoiceComms/PeerAudioPlayer.tsx' },
      { name: 'lib/hooks/useVoiceComms.ts', type: 'file', path: 'lib/hooks/useVoiceComms.ts' },
    ]
  }
];
