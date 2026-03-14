'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, BookOpenCheck, Boxes, Palette, Bot, MessageCircle, Share2 } from 'lucide-react';

export default function DocsOverviewPage() {
  return (
    <div className="space-y-12 pb-24">
      {/* Hero */}
      <div className="space-y-4 text-center py-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-4">
          <Sparkles size={12} />
          Documentation
        </div>
        <h1 className="text-h1 font-heading tracking-tighter">
          Build Elite Hackathon Products <br />
          <span className="text-primary italic">without boilerplate</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body leading-relaxed">
          This guide walks you through the Hackathon Kit: how the layout, theming, AI features, and modular component
          library fit together so you can ship in hours, not days.
        </p>

        <div className="flex justify-center gap-4 pt-4">
          <Link
            href="/docs/library"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-2 text-sm font-action tracking-action hover:bg-primary/90 transition-colors"
          >
            <Boxes size={16} />
            Open Component Library
          </Link>
          <a
            href="#sections"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2 text-sm font-action tracking-action text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
          >
            <BookOpenCheck size={16} />
            Read the Overview
          </a>
        </div>
      </div>

      {/* Sections grid */}
      <div id="sections" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-border bg-muted/20 p-6 space-y-3">
          <div className="flex items-center gap-3">
            <BookOpenCheck className="text-primary" size={20} />
            <h2 className="text-h3 font-heading">Getting Started</h2>
          </div>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            Understand the project structure, routing, and how the shared `@/ui` package powers both the landing
            page and the documentation library.
          </p>
          <ul className="text-xs text-muted-foreground/80 space-y-1 list-disc list-inside">
            <li>App Router pages under `/app`</li>
            <li>Shared UI primitives in `packages/ui`</li>
            <li>Feature-level modules for AI, payments, and search</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-muted/20 p-6 space-y-3">
          <div className="flex items-center gap-3">
            <Palette className="text-primary" size={20} />
            <h2 className="text-h3 font-heading">Theming & Typography</h2>
          </div>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            Learn how the color themes, HSL engine, and live typography customizer work together using CSS variables
            instead of hard‑coded styles.
          </p>
          <ul className="text-xs text-muted-foreground/80 space-y-1 list-disc list-inside">
            <li>Global tokens from `styles/globals.css`</li>
            <li>ThemeCustomizer for colors and fonts</li>
            <li>Semantic classes like `bg-background`, `font-heading`</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-muted/20 p-6 space-y-3">
          <div className="flex items-center gap-3">
            <Bot className="text-primary" size={20} />
            <h2 className="text-h3 font-heading">AI Utilities</h2>
          </div>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            Explore the prebuilt AI experiences like `AIChat`, `AIDemo`, and voice control, plus how they integrate
            with your own backends.
          </p>
          <ul className="text-xs text-muted-foreground/80 space-y-1 list-disc list-inside">
            <li>Chat UX patterns and streaming states</li>
            <li>File and PDF processing flows</li>
            <li>Extending the hooks to your APIs</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-muted/20 p-6 space-y-3">
          <div className="flex items-center gap-3">
            <Share2 className="text-primary" size={20} />
            <h2 className="text-h3 font-heading">Real-time Collaboration</h2>
          </div>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            Enable instant multi-user communication and data syncing using Supabase Realtime and persistent database 
            messaging.
          </p>
          <ul className="text-xs text-muted-foreground/80 space-y-1 list-disc list-inside">
            <li>Group-specific chat channels</li>
            <li>Optimistic UI for instant feedback</li>
            <li>Database persistence and history</li>
          </ul>
          <div className="pt-2">
            <Link
              href="/docs/team-chat"
              className="inline-flex items-center gap-2 text-xs font-action text-primary hover:underline"
            >
              View Collaboration Features <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-muted/20 p-6 space-y-3">
          <div className="flex items-center gap-3">
            <MessageCircle className="text-primary" size={20} />
            <h2 className="text-h3 font-heading">Component Library</h2>
          </div>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            Every UI primitive and feature module is fully documented in the library browser, with live previews,
            architecture diagrams, and file references.
          </p>
          <ul className="text-xs text-muted-foreground/80 space-y-1 list-disc list-inside">
            <li>Browse by category: Layout, AI & Tools, Base UI</li>
            <li>Deep‑dive pages for each component</li>
            <li>Modular file structure you can copy‑paste</li>
          </ul>
          <div className="pt-2">
            <Link
              href="/docs/library"
              className="inline-flex items-center gap-2 text-xs font-action text-primary hover:underline"
            >
              Open the component library <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

