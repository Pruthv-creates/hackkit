'use client';

import React from 'react';
import { File, Folder, ChevronRight } from 'lucide-react';
import { ComponentMetadata } from '@/lib/registry';

interface ModularViewProps {
  component: ComponentMetadata;
}

export const ModularView: React.FC<ModularViewProps> = ({ component }) => {
  return (
    <div className="bg-muted/10 border border-border rounded-2xl p-6 relative overflow-hidden group">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40" />
        <span className="ml-2 text-[10px] font-mono text-muted-foreground/50 uppercase tracking-widest">Component Architecture</span>
      </div>

      <div className="space-y-1 font-mono text-sm">
        <div className="flex items-center gap-2 text-primary font-bold">
          <Folder size={16} />
          {component.name}/
        </div>
        
        <div className="pl-6 space-y-1 border-l border-border/50 ml-2 py-1">
          {component.modularStructure.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-default group/file">
              {item.type === 'directory' ? (
                <Folder size={14} className="text-primary/70" />
              ) : (
                <File size={14} className="text-muted-foreground/60" />
              )}
              <span className={item.name.endsWith('.tsx') || item.name.endsWith('.ts') ? 'text-blue-400/80' : ''}>
                {item.name}
              </span>
              {item.name === 'index.tsx' && (
                <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded uppercase font-black tracking-tighter ml-auto opacity-0 group-hover/file:opacity-100 transition-opacity">Entry</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -mr-16 -mt-16 pointer-events-none" />
    </div>
  );
};
