import { 
  Bot, Layout, Search, Mail, Type, 
  Palette, MousePointer2, FileText, 
  Settings, CreditCard, MessageSquare, 
  Mic, User, CheckSquare, Navigation,
  Code2, Moon, Sparkles, Zap, ChevronsUpDown,
  Activity, Globe
} from 'lucide-react';
import React from 'react';

export type ComponentCategory = 'Layout' | 'AI & Tools' | 'Search & Data' | 'Base UI' | 'Auth' | 'Payment' | 'Real-Time';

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
  // ─── BASE UI ─────────────────────────────────────────────────────────────────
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
  {
    id: 'code-snippet',
    name: 'CodeSnippet',
    description: 'Syntax-highlighted code block with inline variant. Powered by react-syntax-highlighter.',
    category: 'Base UI',
    icon: Code2,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'CodeSnippet.tsx', type: 'file', path: 'CodeSnippet.tsx' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'theme-toggler',
    name: 'ThemeToggler',
    description: 'Dark/light mode toggle with a cinematic View Transitions API wipe animation.',
    category: 'Base UI',
    icon: Moon,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'ThemeToggler.tsx', type: 'file', path: 'ThemeToggler.tsx' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'user-profile',
    name: 'UserProfile',
    description: 'Premium user profile dropdown with animated transitions, sectioned actions, and status badges.',
    category: 'Base UI',
    icon: User,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'UserProfile.tsx', type: 'file', path: 'UserProfile.tsx' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'page-transition',
    name: 'PageTransition',
    description: 'Framer Motion wrapper that adds a smooth fade-slide animation to any page or section.',
    category: 'Base UI',
    icon: ChevronsUpDown,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'PageTransition.tsx', type: 'file', path: 'PageTransition.tsx' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'logo',
    name: 'Logo',
    description: 'Elite SVG logo with abstract geometric symbols, upward momentum themes, and interactive glow effects.',
    category: 'Base UI',
    icon: Zap,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'Logo.tsx', type: 'file', path: 'Logo.tsx' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'scrollbar',
    name: 'ScrollBar',
    description: 'Theme-aware custom scrollbar that automatically matches every color scheme and dark/light mode via CSS variables.',
    category: 'Base UI',
    icon: ChevronsUpDown,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'scrollbar.css', type: 'file', path: 'styles/scrollbar.css' },
    ]
  },

  // ─── LAYOUT ──────────────────────────────────────────────────────────────────
  {
    id: 'navbar',
    name: 'Navbar',
    description: 'Responsive navigation bar with search, user profile, mobile menu, and theme toggle.',
    category: 'Layout',
    icon: Navigation,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'Navbar.tsx', type: 'file', path: 'Navbar.tsx' },
      { name: 'hooks/useNavbar.ts', type: 'file', path: 'hooks/useNavbar.ts' },
      { name: 'components/', type: 'directory', path: 'components/' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'footer',
    name: 'Footer',
    description: 'Composable footer with brand section, multi-column link groups, and copyright.',
    category: 'Layout',
    icon: Layout,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'Footer.tsx', type: 'file', path: 'Footer.tsx' },
      { name: 'hooks/useFooter.ts', type: 'file', path: 'hooks/useFooter.ts' },
      { name: 'components/', type: 'directory', path: 'components/' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },

  // ─── AUTH ────────────────────────────────────────────────────────────────────
  {
    id: 'log-in',
    name: 'LogIn',
    description: 'Unified auth card that toggles between login & register modes with animated transitions and a switch link.',
    category: 'Auth',
    icon: User,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'LogIn.tsx', type: 'file', path: 'LogIn/LogIn.tsx' },
      { name: 'index.ts',  type: 'file', path: 'LogIn/index.ts'  },
    ]
  },

  // ─── AI & TOOLS ──────────────────────────────────────────────────────────────
  {
    id: 'ai-chat',
    name: 'AIChat',
    description: 'Comprehensive AI chat interface with file upload, voice dictation, and media generation.',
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
    id: 'ai-demo',
    name: 'AIDemo',
    description: 'Minimal prompt-response widget for quickly testing AI model integrations.',
    category: 'AI & Tools',
    icon: Sparkles,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'AIDemo.tsx', type: 'file', path: 'AIDemo.tsx' },
      { name: 'hooks/useAIDemo.ts', type: 'file', path: 'hooks/useAIDemo.ts' },
      { name: 'components/', type: 'directory', path: 'components/' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
  {
    id: 'agent-voice-control',
    name: 'AgentVoiceControl',
    description: 'Voice-input and text-to-speech widget for AI agents using Web Speech API.',
    category: 'AI & Tools',
    icon: Mic,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'AgentVoiceControl.tsx', type: 'file', path: 'AgentVoiceControl.tsx' },
      { name: 'hooks/useAgentVoice.ts', type: 'file', path: 'hooks/useAgentVoice.ts' },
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
    id: 'scraper-service',
    name: 'ScraperService',
    description: 'Modular high-performance Python scraper with specialized extractors for News, Finance, and generic sites.',
    category: 'AI & Tools',
    icon: Globe,
    difficulty: 'Advanced',
    modularStructure: [
      { name: 'api/main.py', type: 'file', path: 'scraper-service/api/main.py' },
      { name: 'crawler/crawler.py', type: 'file', path: 'scraper-service/crawler/crawler.py' },
      { name: 'scrapers/', type: 'directory', path: 'scraper-service/scrapers/' },
      { name: 'utils/', type: 'directory', path: 'scraper-service/utils/' },
      { name: 'models/page_data.py', type: 'file', path: 'scraper-service/models/page_data.py' },
      { name: 'requirements.txt', type: 'file', path: 'scraper-service/requirements.txt' },
    ]
  },
  {
    id: 'team-chat',
    name: 'TeamChat',
    description: 'Real-time collaborative chat with group channels and instant message broadcasting.',
    category: 'Real-Time',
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
    category: 'Real-Time',
    icon: Mic,
    difficulty: 'Advanced',
    modularStructure: [
      { name: 'VoiceComms.tsx', type: 'file', path: 'VoiceComms/VoiceComms.tsx' },
      { name: 'PeerAudioPlayer.tsx', type: 'file', path: 'VoiceComms/PeerAudioPlayer.tsx' },
      { name: 'lib/hooks/useVoiceComms.ts', type: 'file', path: 'lib/hooks/useVoiceComms.ts' },
    ]
  },
  {
    id: 'presence-indicator',
    name: 'PresenceIndicator',
    description: 'Animated multi-user presence tracking with absolute status visualization and tooltips.',
    category: 'Real-Time',
    icon: User,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'PresenceIndicator.tsx', type: 'file', path: 'Collaboration/PresenceIndicator.tsx' },
      { name: 'lib/hooks/usePresence.ts', type: 'file', path: 'lib/hooks/usePresence.ts' },
    ]
  },
  {
    id: 'typing-indicator',
    name: 'TypingIndicator',
    description: 'Dynamic typing occupancy indicator with pulse animations and name clustering.',
    category: 'Real-Time',
    icon: MessageSquare,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'TypingIndicator.tsx', type: 'file', path: 'Collaboration/TypingIndicator.tsx' },
    ]
  },
  {
    id: 'realtime-cursor',
    name: 'RealtimeCursor',
    description: 'Infinite-canvas cursor tracking with spring physics and unique user coloring.',
    category: 'Real-Time',
    icon: MousePointer2,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'RealtimeCursor.tsx', type: 'file', path: 'Collaboration/RealtimeCursor.tsx' },
      { name: 'lib/hooks/useCursors.ts', type: 'file', path: 'lib/hooks/useCursors.ts' },
    ]
  },
  {
    id: 'live-notifications',
    name: 'LiveNotifications',
    description: 'Global notification system for real-time broadcast events with priority styling.',
    category: 'Real-Time',
    icon: Sparkles,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'LiveNotifications.tsx', type: 'file', path: 'Collaboration/LiveNotifications.tsx' },
    ]
  },
  {
    id: 'activity-feed',
    name: 'ActivityFeed',
    description: 'Live event stream with action-specific iconography and glassmorphism styling.',
    category: 'Real-Time',
    icon: Activity,
    difficulty: 'Simple',
    modularStructure: [
      { name: 'ActivityFeed.tsx', type: 'file', path: 'Collaboration/ActivityFeed.tsx' },
    ]
  },
  {
    id: 'collaborative-editor',
    name: 'CollaborativeEditor',
    description: 'Multi-user text synchronization with broadcast edit layers and typing presence.',
    category: 'Real-Time',
    icon: FileText,
    difficulty: 'Advanced',
    modularStructure: [
      { name: 'CollaborativeEditor.tsx', type: 'file', path: 'Collaboration/CollaborativeEditor.tsx' },
      { name: 'lib/hooks/useCollaborativeText.ts', type: 'file', path: 'lib/hooks/useCollaborativeText.ts' },
    ]
  },
  {
    id: 'theme-customizer',
    name: 'ThemeCustomizer',
    description: 'Real-time theme engine for controlling HSL colors, typography, and custom theme generation.',
    category: 'AI & Tools',
    icon: Palette,
    difficulty: 'Advanced',
    modularStructure: [
      { name: 'ThemeCustomizer.tsx', type: 'file', path: 'ThemeCustomizer.tsx' },
      { name: 'useThemeEngine.ts', type: 'file', path: 'useThemeEngine.ts' },
      { name: 'typography/', type: 'directory', path: 'typography/' },
      { name: 'colors/', type: 'directory', path: 'colors/' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },

  // ─── SEARCH & DATA ────────────────────────────────────────────────────────────
  {
    id: 'search-bar',
    name: 'SearchBar',
    description: 'Fuzzy search system with real-time results dropdown and keyboard navigation.',
    category: 'Search & Data',
    icon: Search,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'SearchBar.tsx', type: 'file', path: 'SearchBar.tsx' },
      { name: 'hooks/useSearch.ts', type: 'file', path: 'hooks/useSearch.ts' },
      { name: 'components/', type: 'directory', path: 'components/' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },

  // ─── PAYMENT ─────────────────────────────────────────────────────────────────
  {
    id: 'razorpay-button',
    name: 'RazorpayButton',
    description: 'One-click Razorpay payment button with server-side order creation and signature verification.',
    category: 'Payment',
    icon: CreditCard,
    difficulty: 'Modular',
    modularStructure: [
      { name: 'RazorpayButton.tsx', type: 'file', path: 'RazorpayButton.tsx' },
      { name: 'hooks/useRazorpay.ts', type: 'file', path: 'hooks/useRazorpay.ts' },
      { name: 'index.ts', type: 'file', path: 'index.ts' },
    ]
  },
];
