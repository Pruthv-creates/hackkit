'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Palette } from 'lucide-react';

// ─── Features ────────────────────────────────────────────────────────────────
const AIChatRaw          = dynamic(() => import('@/ui/features/AIChat').then(m => m.AIChat), { ssr: false });
const AIDemoRaw          = dynamic(() => import('@/ui/features/AIDemo').then(m => m.AIDemo), { ssr: false });
const AgentVoiceRaw      = dynamic(() => import('@/ui/features/AgentVoiceControl').then(m => m.AgentVoiceControl), { ssr: false });
const PDFProcessorRaw    = dynamic(() => import('@/ui/features/PDFProcessor').then(m => m.PDFProcessor), { ssr: false });
const ThemeCustomizerRaw = dynamic(() => import('@/ui/features/ThemeCustomizer').then(m => m.ThemeCustomizer), { ssr: false });
const NavbarRaw          = dynamic(() => import('@/ui/features/Navbar').then(m => m.Navbar), { ssr: false });
const FooterRaw          = dynamic(() => import('@/ui/features/Footer').then(m => m.Footer), { ssr: false });
const SearchBarRaw       = dynamic(() => import('@/ui/features/SearchBar').then(m => m.SearchBar), { ssr: false });
const LogInRaw           = dynamic(() => import('@/ui/features/LogIn').then(m => m.LogIn), { ssr: false });
const TeamChatRaw        = dynamic(() => import('@/ui/features/TeamChat/TeamChat').then(m => m.TeamChat), { ssr: false });
const VoiceCommsRaw      = dynamic(() => import('@/ui/features/VoiceComms/VoiceComms').then(m => m.VoiceComms), { ssr: false });
const RazorpayRaw        = dynamic(() => import('@/ui/features/RazorpayButton').then(m => m.RazorpayButton), { ssr: false });

// ─── Primitives ───────────────────────────────────────────────────────────────
const ButtonRaw          = dynamic(() => import('@/ui/components/Button').then(m => m.Button), { ssr: false });
const CardRaw            = dynamic(() => import('@/ui/components/Card').then(m => m.Card), { ssr: false });
const InputRaw           = dynamic(() => import('@/ui/components/Input').then(m => m.Input), { ssr: false });
const CodeSnippetRaw     = dynamic(() => import('@/ui/components/CodeSnippet').then(m => m.CodeSnippet), { ssr: false });
const ThemeTogglerRaw     = dynamic(() => import('@/ui/components/ThemeToggler').then(m => m.ThemeToggler), { ssr: false });
const UserProfileRaw      = dynamic(() => import('@/ui/components/UserProfile').then(m => m.UserProfile), { ssr: false });
const PageTransitionRaw  = dynamic(() => import('@/ui/components/PageTransition').then(m => m.PageTransition), { ssr: false });
const LogoRaw            = dynamic(() => import('@/ui/components/Logo').then(m => m.Logo), { ssr: false });

const DEMO_CODE = `async function askAI(prompt: string) {
  const res = await fetch('/api/ai', {
    method: 'POST',
    body: JSON.stringify({ prompt }),
  });
  return res.json();
}`;

export const ComponentPreview: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    // ── Base UI ────────────────────────────────────────────────────────────────
    case 'button':
      return (
        <div className="flex flex-wrap gap-4 items-center justify-center">
          <ButtonRaw>Primary</ButtonRaw>
          <ButtonRaw variant="outline">Outline</ButtonRaw>
          <ButtonRaw variant="ghost">Ghost</ButtonRaw>
          <ButtonRaw loading>Loading</ButtonRaw>
          <ButtonRaw disabled>Disabled</ButtonRaw>
        </div>
      );
    case 'card':
      return (
        <CardRaw className="max-w-sm w-full">
          <div className="p-6 space-y-2">
            <h3 className="font-heading text-base font-bold">Card Component</h3>
            <p className="text-sm text-muted-foreground">A clean container for grouping related content and actions.</p>
          </div>
        </CardRaw>
      );
    case 'input':
      return (
        <div className="max-w-sm mx-auto w-full space-y-4">
          <InputRaw label="Email" placeholder="you@example.com" />
          <InputRaw label="Password" type="password" placeholder="••••••••" />
          <InputRaw label="Error state" placeholder="Invalid value" error="This field is required." />
        </div>
      );
    case 'code-snippet':
      return (
        <div className="w-full max-w-xl mx-auto space-y-3">
          <CodeSnippetRaw code={DEMO_CODE} language="typescript" />
          <p className="text-sm text-muted-foreground text-center">
            Inline: <CodeSnippetRaw code="npm install @hackathon/ui" inline />
          </p>
        </div>
      );
    case 'theme-toggler':
      return (
        <div className="flex flex-col items-center gap-4">
          <ThemeTogglerRaw />
          <p className="text-xs text-muted-foreground">Click to trigger the wipe transition</p>
        </div>
      );
    case 'user-profile':
      return (
        <div className="flex justify-center p-12 bg-secondary/20 rounded-2xl min-h-[400px]">
          {(() => {
            const [isOpen, setIsOpen] = React.useState(false);
            return (
              <UserProfileRaw 
                user={{
                  name: 'Elon Musk',
                  email: 'elon@x.com',
                  avatar: 'https://github.com/shadcn.png'
                }}
                isProfileOpen={isOpen}
                setIsProfileOpen={setIsOpen}
                onLogout={() => alert('Logged out!')}
              />
            );
          })()}
        </div>
      );
    case 'page-transition':
      return (
        <PageTransitionRaw>
          <div className="max-w-sm mx-auto p-6 rounded-2xl bg-card border border-border text-center space-y-2">
            <p className="font-heading font-bold">Page Transition</p>
            <p className="text-sm text-muted-foreground">This content faded &amp; slid in via Framer Motion.</p>
          </div>
        </PageTransitionRaw>
      );
    case 'logo':
      return (
        <div className="flex flex-col items-center gap-12 py-12">
          <div className="space-y-4 text-center">
            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground/50">Default Variant</p>
            <LogoRaw />
          </div>
          <div className="space-y-4 text-center">
            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground/50">Minimal Variant (No text)</p>
            <LogoRaw showText={false} size={48} />
          </div>
          <div className="space-y-4 text-center">
            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground/50">Small Variant</p>
            <LogoRaw size={20} />
          </div>
        </div>
      );

    // ── Layout ────────────────────────────────────────────────────────────────
    case 'navbar':
      return (
        <div className="border border-border rounded-xl overflow-hidden w-full">
          {(() => {
            const [mockPath, setMockPath] = React.useState('#');
            return (
              <NavbarRaw
                brandName="HACKATHON KIT"
                logoHref="#"
                pathname={mockPath}
                layoutId="preview-nav-pill"
                links={[
                  { label: 'Showcase', href: '#' },
                  { label: 'Components', href: '#components' },
                  { label: 'Templates', href: '#templates' },
                ]}
                onLinkClick={(href) => setMockPath(href)}
              />
            );
          })()}
        </div>
      );
    case 'footer':
      return (
        <div className="border border-border rounded-xl overflow-hidden w-full">
          <FooterRaw
            brandName="HACKATHON KIT"
            brandDescription="Empowering developers to build beautiful projects."
            sections={[
              {
                title: 'Product',
                links: [
                  { label: 'Features', href: '#' },
                  { label: 'Pricing', href: '#' },
                ],
              },
              {
                title: 'Legal',
                links: [
                  { label: 'Privacy', href: '#' },
                  { label: 'Terms', href: '#' },
                ],
              },
            ]}
          />
        </div>
      );

    // ── Auth ──────────────────────────────────────────────────────────────────
    case 'log-in':
      return (
        <div className="max-w-md mx-auto w-full py-4">
          <LogInRaw />
        </div>
      );

    // ── AI & Tools ────────────────────────────────────────────────────────────
    case 'ai-chat':
      return <div className="max-w-md mx-auto w-full"><AIChatRaw /></div>;
    case 'ai-demo':
      return (
        <div className="max-w-md mx-auto w-full p-4 rounded-2xl bg-card border border-border">
          <AIDemoRaw />
        </div>
      );
    case 'agent-voice-control':
      return (
        <div className="flex flex-col items-center gap-4">
          <AgentVoiceRaw />
          <p className="text-xs text-muted-foreground">Mic: Web Speech API · Speaker: TTS API</p>
        </div>
      );
    case 'pdf-processor':
      return <div className="max-w-md mx-auto w-full"><PDFProcessorRaw /></div>;
    case 'team-chat':
      return <div className="w-full max-w-4xl mx-auto"><TeamChatRaw /></div>;
    case 'voice-comms':
      return (
        <div className="w-full max-w-2xl mx-auto">
          <VoiceCommsRaw caseId="demo-case" currentUser={{ id: 'user-1', name: 'Commander PR' }} />
        </div>
      );
    case 'theme-customizer':
      return (
        <div className="flex items-center justify-center w-full py-12">
          <button 
            onClick={() => {
              const toggle = document.querySelector('[data-testid="customizer-toggle"]') as HTMLButtonElement;
              toggle?.click();
            }}
            className="group relative flex items-center justify-center w-24 h-24 rounded-full bg-primary text-primary-foreground shadow-2xl hover:shadow-primary/20 transition-all duration-500 hover:scale-110 active:scale-95 border-b-4 border-primary/20"
          >
            <Palette size={40} className="group-hover:rotate-12 transition-transform duration-500" />
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </button>
        </div>
      );

    // ── Search & Data ─────────────────────────────────────────────────────────
    case 'search-bar':
      return <div className="max-w-lg mx-auto py-12 w-full"><SearchBarRaw placeholder="Search components..." /></div>;

    // ── Payment ───────────────────────────────────────────────────────────────
    case 'razorpay-button':
      return (
        <div className="flex flex-col items-center gap-4">
          <RazorpayRaw amount={499} name="Hackathon Kit" description="Premium starter kit license" />
          <p className="text-xs text-muted-foreground">Uses Razorpay SDK · Requires API keys in .env</p>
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
