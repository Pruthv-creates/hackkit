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
  {
    id: 'ai-chat',
    name: 'AIChat',
    description: 'A comprehensive AI chat interface with file support, voice, and media generation.',
    category: 'AI & Tools',
    icon: MessageSquare,
    difficulty: 'Advanced',
    modularStructure: [
      { name: 'hooks/useAIChat.ts', type: 'file', path: 'hooks/useAIChat.ts' },
      { name: 'MessageList.tsx', type: 'file', path: 'MessageList.tsx' },
      { name: 'MessageItem.tsx', type: 'file', path: 'MessageItem.tsx' },
      { name: 'ChatInput.tsx', type: 'file', path: 'ChatInput.tsx' },
      { name: 'index.tsx', type: 'file', path: 'index.tsx' },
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
      { name: 'hooks/usePDFProcessor.ts', type: 'file', path: 'hooks/usePDFProcessor.ts' },
      { name: 'FileUpload.tsx', type: 'file', path: 'FileUpload.tsx' },
      { name: 'QueryInput.tsx', type: 'file', path: 'QueryInput.tsx' },
      { name: 'index.tsx', type: 'file', path: 'index.tsx' },
    ]
  },
  {
    id: 'navbar',
    name: 'Navbar',
    description: 'Modular enterprise-level navigation with search, user profiles, and mobile support.',
    category: 'Layout',
    icon: Layout,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'hooks/useNavbar.ts', type: 'file', path: 'hooks/useNavbar.ts' },
      { name: 'components/NavLogo.tsx', type: 'file', path: 'components/NavLogo.tsx' },
      { name: 'components/UserProfile.tsx', type: 'file', path: 'components/UserProfile.tsx' },
      { name: 'index.tsx', type: 'file', path: 'index.tsx' },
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
      { name: 'hooks/useSearch.ts', type: 'file', path: 'hooks/useSearch.ts' },
      { name: 'SearchInput.tsx', type: 'file', path: 'SearchInput.tsx' },
      { name: 'ResultsDropdown.tsx', type: 'file', path: 'ResultsDropdown.tsx' },
      { name: 'index.tsx', type: 'file', path: 'index.tsx' },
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
      { name: 'useThemeEngine.ts', type: 'file', path: 'useThemeEngine.ts' },
      { name: 'colors/', type: 'directory', path: 'colors/' },
      { name: 'typography/', type: 'directory', path: 'typography/' },
      { name: 'index.tsx', type: 'file', path: 'index.tsx' },
    ]
  }
];
