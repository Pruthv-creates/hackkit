'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Palette, Sparkles, Lock, Bot, Home, Settings, Users } from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { cn } from '@/ui/utils/cn';
import { toast } from 'sonner';
import Link from 'next/link';
import { Button } from '@/ui';
import { AppNavbar, AppFooter } from '@/components/layout/ClientLayout';
import { LibrarySidebar } from './Sidebar';

// ─── Features ────────────────────────────────────────────────────────────────
const AIChatRaw          = dynamic(() => import('@/ui/features/AIChat').then(m => m.AIChat), { ssr: false });
const AIDemoRaw          = dynamic(() => import('@/ui/features/AIDemo').then(m => m.AIDemo), { ssr: false });
const AgentVoiceRaw      = dynamic(() => import('@/ui/features/AgentVoiceControl').then(m => m.AgentVoiceControl), { ssr: false });
const PDFProcessorRaw    = dynamic(() => import('@/ui/features/PDFProcessor').then(m => m.PDFProcessor), { ssr: false });
const ThemeCustomizerRaw = dynamic(() => import('@/ui/features/ThemeCustomizer').then(m => m.ThemeCustomizer), { ssr: false });
const NavbarRaw          = dynamic(() => import('@/ui/features/Navbar').then(m => m.Navbar), { ssr: false });
const SidebarRaw         = dynamic(() => import('@/ui/features/Sidebar').then(m => m.Sidebar), { ssr: false });
const SidebarItemRaw     = dynamic(() => import('@/ui/features/Sidebar').then(m => m.SidebarItem), { ssr: false });
const SidebarGroupRaw    = dynamic(() => import('@/ui/features/Sidebar').then(m => m.SidebarGroup), { ssr: false });
const FooterRaw          = dynamic(() => import('@/ui/features/Footer').then(m => m.Footer), { ssr: false });
const SearchBarRaw       = dynamic(() => import('@/ui/features/SearchBar').then(m => m.SearchBar), { ssr: false });
const LogInRaw           = dynamic(() => import('@/ui/features/LogIn').then(m => m.LogIn), { ssr: false });
const TeamChatRaw        = dynamic(() => import('@/ui/features/TeamChat').then(m => m.TeamChat), { ssr: false });
const VoiceCommsRaw      = dynamic(() => import('@/ui/features/VoiceComms').then(m => m.VoiceComms), { ssr: false });
const RazorpayRaw        = dynamic(() => import('@/ui/features/RazorpayButton').then(m => m.RazorpayButton), { ssr: false });
const ScraperServiceRaw  = dynamic(() => import('@/ui/features/ScraperService').then(m => m.ScraperService), { ssr: false });

// ─── Collaboration ───────────────────────────────────────────────────────────
const PresenceIndicatorRaw = dynamic(() => import('@/ui/features/Collaboration').then(m => m.PresenceIndicator), { ssr: false });
const TypingIndicatorRaw   = dynamic(() => import('@/ui/features/Collaboration').then(m => m.TypingIndicator), { ssr: false });
const RealtimeCursorRaw    = dynamic(() => import('@/ui/features/Collaboration').then(m => m.RealtimeCursor), { ssr: false });
const LiveNotificationsRaw = dynamic(() => import('@/ui/features/Collaboration').then(m => m.LiveNotifications), { ssr: false });
const ActivityFeedRaw      = dynamic(() => import('@/ui/features/Collaboration').then(m => m.ActivityFeed), { ssr: false });
const CollaborativeEditorRaw = dynamic(() => import('@/ui/features/Collaboration').then(m => m.CollaborativeEditor), { ssr: false });

import { usePresence } from '@/lib/hooks/usePresence';
import { useCursors } from '@/lib/hooks/useCursors';
import { useTyping } from '@/lib/hooks/useTyping';

// ─── Primitives ───────────────────────────────────────────────────────────────
const ButtonRaw          = dynamic(() => import('@/ui/components/Button').then(m => m.Button), { ssr: false });
const CardRaw            = dynamic(() => import('@/ui/components/Card').then(m => m.Card), { ssr: false });
const InputRaw           = dynamic(() => import('@/ui/components/Input').then(m => m.Input), { ssr: false });
const CodeSnippetRaw     = dynamic(() => import('@/ui/components/CodeSnippet').then(m => m.CodeSnippet), { ssr: false });
const ThemeTogglerRaw     = dynamic(() => import('@/ui/components/ThemeToggler').then(m => m.ThemeToggler), { ssr: false });
const UserProfileRaw      = dynamic(() => import('@/ui/components/UserProfile').then(m => m.UserProfile), { ssr: false });
const PageTransitionRaw  = dynamic(() => import('@/ui/components/PageTransition').then(m => m.PageTransition), { ssr: false });
const LogoRaw            = dynamic(() => import('@/ui/components/Logo').then(m => m.Logo), { ssr: false });
const SegmentedControlRaw = dynamic(() => import('@/ui/components/SegmentedControl').then(m => m.SegmentedControl), { ssr: false });

const DEMO_CODE = `async function askAI(prompt: string) {
  const res = await fetch('/api/ai', {
    method: 'POST',
    body: JSON.stringify({ prompt }),
  });
  return res.json();
}`;

const GUEST_USER = {
  id: 'guest-preview',
  name: 'Ghost Operative',
  email: 'ghost@agency.int',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ghost'
};

function BlurredPreview({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full h-full min-h-[400px] overflow-hidden rounded-[32px] bg-background/10 group/lock">
      <div className="absolute inset-0 blur-[30px] opacity-40 pointer-events-none select-none scale-[1.05] transform-gpu">
        <div className="w-full h-full flex items-center justify-center p-8">
          {children}
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <div className="relative max-w-sm w-full rounded-3xl overflow-hidden">
          <div className="relative bg-card/90 backdrop-blur-2xl border border-border/40 rounded-3xl px-8 py-8 text-center shadow-xl space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
              <Lock size={28} className="text-primary" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-heading font-semibold text-foreground">
                Access locked
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Sign in to view and interact with this live module.
              </p>
            </div>
            <Link href="/auth" className="block pt-1">
              <Button className="w-full font-action font-semibold text-sm h-11 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20 group/btn">
                <span className="group-hover/btn:translate-x-1 transition-transform inline-block">
                  Sign in
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function PresenceIndicatorWrapper({ currentUser }: { currentUser: any }) {
  const { onlineUsers } = usePresence('global-presence', currentUser);
  return <PresenceIndicatorRaw users={onlineUsers} />;
}

function RealtimeCursorWrapper({ currentUser }: { currentUser: any }) {
  const { cursors } = useCursors('global-canvas', currentUser);
  return (
    <>
      {cursors.map(cursor => (
        <RealtimeCursorRaw key={cursor.id} {...cursor} />
      ))}
    </>
  );
}

function TypingIndicatorWrapper({ currentUser }: { currentUser: any }) {
  const { typingUsers, setTyping } = useTyping('global-typing', currentUser);
  const [val, setVal] = React.useState('');
  
  return (
    <div className="flex flex-col items-center gap-6">
      <TypingIndicatorRaw typingUsers={typingUsers} />
      <div className="w-full max-w-xs space-y-2">
        <InputRaw 
          placeholder="Type here to test realtime sync..."
          value={val}
          onChange={(e: any) => {
             setVal(e.target.value);
             setTyping(e.target.value.length > 0);
          }}
          className="h-10 text-sm bg-primary/5 border-primary/10 rounded-xl"
        />
        <p className="text-[10px] text-muted-foreground text-center font-bold uppercase tracking-widest opacity-40">
          Open this page in another tab to see yourself typing
        </p>
      </div>
    </div>
  );
}

function InternalUserProfile({ onLogout }: { onLogout: () => void }) {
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
      onLogout={onLogout}
    />
  );
}

export const ComponentPreview: React.FC<{ id: string }> = ({ id }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="p-12 text-center text-muted-foreground animate-pulse font-black uppercase tracking-widest">Initialising Operative...</div>;

  const currentUser = user ? {
    id: user.id,
    name: user.user_metadata?.full_name || user.email?.split('@')[0] || "Operative",
    avatar: user.user_metadata?.avatar_url
  } : null;

  const displayUser = currentUser || GUEST_USER;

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
            <h3 className="font-heading text-base">Card Component</h3>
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
    case 'segmented-control': {
      const [segment, setSegment] = React.useState('overview');
      const [verticalSegment, setVerticalSegment] = React.useState('overview');
      return (
        <div className="w-full flex flex-col md:flex-row items-center justify-center gap-6">
          <SegmentedControlRaw
            value={segment}
            onValueChange={setSegment}
            items={[
              { value: 'overview', label: 'Overview', icon: <Home size={16} /> },
              { value: 'team', label: 'Team', icon: <Users size={16} /> },
              { value: 'settings', label: 'Settings', icon: <Settings size={16} /> },
            ]}
          />
          <SegmentedControlRaw
            orientation="vertical"
            value={verticalSegment}
            onValueChange={setVerticalSegment}
            className="w-44"
            items={[
              { value: 'overview', label: 'Overview', icon: <Home size={16} /> },
              { value: 'team', label: 'Team', icon: <Users size={16} /> },
              { value: 'settings', label: 'Settings', icon: <Settings size={16} /> },
            ]}
          />
        </div>
      );
    }
    case 'code-snippet':
      return (
        <div className="w-full max-w-xl mx-auto space-y-3">
          <CodeSnippetRaw
            code={DEMO_CODE}
            language="typescript"
            background="background"
            windowVariant="mac"
            title="api/ai.ts"
          />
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
        <div className="flex justify-center items-center py-12 w-full h-full">
          <InternalUserProfile onLogout={() => toast.info('Log Out sequence initiated.')} />
        </div>
      );
    case 'page-transition':
      return (
        <PageTransitionRaw>
          <div className="max-w-sm mx-auto p-6 rounded-2xl bg-card border border-border text-center space-y-2">
            <p className="font-heading">Page Transition</p>
            <p className="text-sm text-muted-foreground">This content faded &amp; slid in via Framer Motion.</p>
          </div>
        </PageTransitionRaw>
      );
    case 'logo':
      return (
        <div className="flex justify-center py-12">
          <LogoRaw colorize />
        </div>
      );

    // ── Layout ────────────────────────────────────────────────────────────────
    case 'navbar':
      return (
        <div className="border border-border rounded-xl overflow-hidden w-full relative z-20">
          <AppNavbar />
        </div>
      );
    case 'sidebar':
      return (
        <div className="flex border border-border rounded-xl bg-card overflow-hidden w-full max-w-lg mx-auto shadow-sm relative z-10 h-[500px]">
          <LibrarySidebar />
          <div className="p-6 text-sm text-muted-foreground flex flex-col items-center justify-center flex-1">
            Component Area
          </div>
        </div>
      );
    case 'footer':
      return (
        <div className="border border-border rounded-xl overflow-hidden w-full relative z-10">
          <AppFooter />
        </div>
      );

    // ── Auth ──────────────────────────────────────────────────────────────────
    case 'log-in':
      return (
        <div className="max-w-md mx-auto w-full py-4">
          <LogInRaw />
        </div>
      );

    // ── Collaboration ─────────────────────────────────────────────────────────
    case 'presence-indicator':
      const presenceContent = (
        <div className="p-8 bg-secondary/10 rounded-2xl flex flex-col items-center gap-4">
          <PresenceIndicatorWrapper currentUser={displayUser} />
          <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-40">Live Sync Active</p>
        </div>
      );
      if (!currentUser) return <BlurredPreview>{presenceContent}</BlurredPreview>;
      return presenceContent;
    case 'typing-indicator':
      const typingContent = (
        <div className="p-12 flex justify-center">
          <TypingIndicatorWrapper currentUser={displayUser} />
        </div>
      );
      if (!currentUser) return <BlurredPreview>{typingContent}</BlurredPreview>;
      return typingContent;
    case 'realtime-cursor':
      const cursorContent = (
        <div className="relative w-full h-[400px] border border-dashed border-border/30 rounded-3xl bg-primary/5 flex items-center justify-center overflow-hidden cursor-crosshair group">
          <RealtimeCursorWrapper currentUser={displayUser} />
          <div className="text-center space-y-2 select-none opacity-20 group-hover:opacity-40 transition-opacity">
            <Bot size={48} className="mx-auto" />
            <p className="text-xs font-black uppercase tracking-widest leading-loose">
              Hover to broadcast position<br />
              <span className="text-primary italic">Friend's cursors will appear here</span>
            </p>
          </div>
        </div>
      );
      if (!currentUser) return <BlurredPreview>{cursorContent}</BlurredPreview>;
      return cursorContent;
    case 'live-notifications':
      const notificationsContent = (
        <div className="relative h-[400px] w-full border border-dashed border-border rounded-2xl bg-muted/5 p-8 overflow-hidden">
          <LiveNotificationsRaw 
            notifications={[
              { id: '1', type: 'info', title: 'System update', message: 'Encryption keys rotated 5s ago.', timestamp: new Date().toISOString() },
              { id: '2', type: 'success', title: 'Data sync', message: 'All files promoted to main canvas.', timestamp: new Date().toISOString() },
            ]}
            onDismiss={() => {}}
          />
          <div className="text-center text-muted-foreground/30 mt-20">
            <Sparkles size={48} className="mx-auto mb-4 opacity-10" />
            <p className="text-sm font-body">Notification stack preview</p>
          </div>
        </div>
      );
      if (!currentUser) return <BlurredPreview>{notificationsContent}</BlurredPreview>;
      return notificationsContent;
    case 'activity-feed':
      const feedContent = (
        <div className="flex justify-center p-8">
          <ActivityFeedRaw 
            events={[
              { id: '1', user: { name: 'Commander PR' }, action: 'join', target: 'HQ Channel', timestamp: new Date().toISOString() },
              { id: '2', user: { name: 'Alex Agent' }, action: 'edit', target: 'Budget.pdf', timestamp: new Date().toISOString() },
              { id: '3', user: { name: 'Sarah Dev' }, action: 'create', target: 'New Thread', timestamp: new Date().toISOString() },
            ]} 
          />
        </div>
      );
      if (!currentUser) return <BlurredPreview>{feedContent}</BlurredPreview>;
      return feedContent;
    case 'collaborative-editor':
      const editorContent = (
        <div className="w-full py-8">
          <CollaborativeEditorRaw 
            docId="demo-collab" 
            userId={displayUser.id} 
            userName={displayUser.name} 
            title="Global Investigation Briefing"
          />
        </div>
      );
      if (!currentUser) return <BlurredPreview>{editorContent}</BlurredPreview>;
      return editorContent;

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
    case 'scraper-service':
      return <ScraperServiceRaw />;
    case 'team-chat':
      const chatContent = <div className="w-full max-w-4xl mx-auto"><TeamChatRaw currentUser={displayUser} /></div>;
      if (!currentUser) return <BlurredPreview>{chatContent}</BlurredPreview>;
      return chatContent;
    case 'voice-comms':
      const voiceContent = (
        <div className="w-full max-w-2xl mx-auto">
          <VoiceCommsRaw caseId="demo-case" currentUser={displayUser} />
        </div>
      );
      if (!currentUser) return <BlurredPreview>{voiceContent}</BlurredPreview>;
      return voiceContent;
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
    case 'scrollbar':
      return (
        <div className="w-full max-w-2xl mx-auto space-y-6 py-4">
          <p className="text-xs text-muted-foreground text-center font-bold uppercase tracking-widest">
            Hover over each panel to interact with the scrollbar
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Vertical */}
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest text-center">Vertical</p>
              <div className="h-48 overflow-y-auto border border-border rounded-xl bg-card p-3 space-y-2">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="h-8 rounded-lg bg-secondary flex items-center px-3">
                    <span className="text-xs text-muted-foreground font-action">Item {i + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Horizontal */}
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest text-center">Horizontal</p>
              <div className="overflow-x-auto border border-border rounded-xl bg-card p-3 h-48 flex items-center">
                <div className="flex gap-2" style={{ width: 'max-content' }}>
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="w-20 h-20 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      <span className="text-xs text-muted-foreground font-action">{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* no-scrollbar utility */}
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest text-center">Hidden</p>
              <div className="h-48 overflow-y-auto no-scrollbar border border-border rounded-xl bg-card p-3 space-y-2">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="h-8 rounded-lg bg-secondary flex items-center px-3">
                    <span className="text-xs text-muted-foreground font-action">Item {i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'search-bar':
      return (
        <div className="max-w-lg mx-auto py-12 w-full flex items-center justify-center">
          <SearchBarRaw placeholder="Search components..." />
        </div>
      );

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
