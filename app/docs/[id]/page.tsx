'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { COMPONENT_REGISTRY } from '@/lib/registry';
import { ModularView } from '../ModularView';
import { ComponentPreview } from '../ComponentPreview';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Code2, Bot } from 'lucide-react';
import Link from 'next/link';

export default function ComponentPage() {
  const params = useParams();
  const id = params.id as string;
  const component = COMPONENT_REGISTRY.find(c => c.id === id);

  if (!component) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4">
        <h1 className="text-h2 font-heading">Component not found</h1>
        <Link href="/docs" className="text-primary hover:underline">Return to Library</Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-12"
    >
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link href="/docs" className="hover:text-primary transition-colors">Library</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{component.name}</span>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 min-w-0 flex-1">
            <h1 className="text-h2 md:text-h1 font-heading tracking-tighter flex flex-wrap items-center gap-3 leading-[0.9] break-all">
              <component.icon className="text-primary shrink-0" size={32} />
              <span className="truncate md:overflow-visible md:whitespace-normal">{component.name}</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {component.description}
            </p>
          </div>
          
          <div className="flex items-center gap-2 shrink-0 self-start md:self-end pb-1">
             <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border whitespace-nowrap ${
               component.difficulty === 'Advanced' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 
               component.difficulty === 'Modular' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 
               'bg-green-500/10 text-green-500 border-green-500/20'
             }`}>
               {component.difficulty} Build
             </span>
          </div>
        </div>
      </div>

      {/* Tabs / Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Preview */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-background border border-border rounded-3xl overflow-hidden shadow-2xl shadow-primary/5">
            <div className="px-6 py-3 border-b border-border bg-muted/20 flex items-center justify-between">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Interactive Preview</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary/40 animate-pulse" />
                <span className="text-[10px] text-muted-foreground italic">Live environment</span>
              </div>
            </div>
            <div className="p-8 min-h-[400px] flex items-center justify-center bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat">
              <ComponentPreview id={id} />
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-sm">
             <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary text-foreground hover:bg-muted transition-colors font-action">
               <Code2 size={16} /> View Code Snippets
             </button>
             <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-all">
               <ExternalLink size={16} /> API Reference
             </button>
          </div>
        </div>

        {/* Right Column: Architecture */}
        <div className="space-y-8">
          <div className="space-y-4">
             <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground/80">Architecture</h3>
             <ModularView component={component} />
          </div>

          <div className="bg-secondary/30 rounded-2xl p-6 space-y-4 border border-border/50">
             <h4 className="text-sm font-bold flex items-center gap-2 italic">
               <Bot size={16} className="text-primary" />
               Agent Note
             </h4>
             <p className="text-xs leading-relaxed text-muted-foreground">
               This component is fully modularized. All business logic is contained within the <code className="text-primary">use{component.name}</code> hook, making the UI components entirely presentational.
             </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
