'use client';

import dynamic from 'next/dynamic';
import React from 'react';

// ─── Features ────────────────────────────────────────────────────────────────
const AIChatRaw          = dynamic(() => import('@/ui/features/AIChat').then(m => m.AIChat), { ssr: false });
const AIDemoRaw          = dynamic(() => import('@/ui/features/AIDemo').then(m => m.AIDemo), { ssr: false });
const AgentVoiceRaw      = dynamic(() => import('@/ui/features/AgentVoiceControl').then(m => m.AgentVoiceControl), { ssr: false });
const PDFProcessorRaw    = dynamic(() => import('@/ui/features/PDFProcessor').then(m => m.PDFProcessor), { ssr: false });
const ThemeCustomizerRaw = dynamic(() => import('@/ui/features/ThemeCustomizer').then(m => m.ThemeCustomizer), { ssr: false });
const NavbarRaw          = dynamic(() => import('@/ui/features/Navbar').then(m => m.Navbar), { ssr: false });
const FooterRaw          = dynamic(() => import('@/ui/features/Footer').then(m => m.Footer), { ssr: false });
const SearchBarRaw       = dynamic(() => import('@/ui/features/SearchBar').then(m => m.SearchBar), { ssr: false });
const AuthLoginRaw       = dynamic(() => import('@/ui/features/AuthLogin').then(m => m.AuthLogin), { ssr: false });
const AuthRegisterRaw    = dynamic(() => import('@/ui/features/AuthRegister').then(m => m.AuthRegister), { ssr: false });
const TeamChatRaw        = dynamic(() => import('@/ui/features/TeamChat/TeamChat').then(m => m.TeamChat), { ssr: false });
const VoiceCommsRaw      = dynamic(() => import('@/ui/features/VoiceComms/VoiceComms').then(m => m.VoiceComms), { ssr: false });
const RazorpayRaw        = dynamic(() => import('@/ui/features/RazorpayButton').then(m => m.RazorpayButton), { ssr: false });

// ─── Primitives ───────────────────────────────────────────────────────────────
const ButtonRaw          = dynamic(() => import('@/ui/components/Button').then(m => m.Button), { ssr: false });
const CardRaw            = dynamic(() => import('@/ui/components/Card').then(m => m.Card), { ssr: false });
const InputRaw           = dynamic(() => import('@/ui/components/Input').then(m => m.Input), { ssr: false });
const CodeSnippetRaw     = dynamic(() => import('@/ui/components/CodeSnippet').then(m => m.CodeSnippet), { ssr: false });
const WipeTogglerRaw     = dynamic(() => import('@/ui/components/WipeToggler').then(m => m.WipeToggler), { ssr: false });
const PageTransitionRaw  = dynamic(() => import('@/ui/components/PageTransition').then(m => m.PageTransition), { ssr: false });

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
    case 'wipe-toggler':
      return (
        <div className="flex flex-col items-center gap-4">
          <WipeTogglerRaw />
          <p className="text-xs text-muted-foreground">Click to trigger the wipe transition</p>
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

    // ── Layout ────────────────────────────────────────────────────────────────
    case 'navbar':
      return (
        <div className="border border-border rounded-xl overflow-hidden w-full">
          <NavbarRaw
            brandName="PREVIEW-NAV"
            links={[
              { label: 'Home', href: '#' },
              { label: 'Docs', href: '#' },
              { label: 'Blog', href: '#' },
            ]}
          />
        </div>
      );
    case 'footer':
      return (
        <div className="border border-border rounded-xl overflow-hidden w-full">
          <FooterRaw
            brandName="HACKATHON-KIT"
            brandDescription="The premium starter kit."
            sections={[
              {
                title: 'Product',
                links: [
                  { label: 'Features', href: '#' },
                  { label: 'Pricing', href: '#' },
                ],
              },
              {
                title: 'Company',
                links: [
                  { label: 'About', href: '#' },
                  { label: 'Blog', href: '#' },
                ],
              },
            ]}
          />
        </div>
      );

    // ── Auth ──────────────────────────────────────────────────────────────────
    case 'auth-login':
      return (
        <div className="max-w-md mx-auto w-full py-4">
          <AuthLoginRaw />
        </div>
      );
    case 'auth-register':
      return (
        <div className="max-w-md mx-auto w-full py-4">
          <AuthRegisterRaw />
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
        <div className="flex justify-center p-12 bg-secondary/20 rounded-2xl">
          <ThemeCustomizerRaw />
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
