'use client';

import React from 'react';
import { Palette, Type, Layers, X } from 'lucide-react';

export type Tab = 'themes' | 'colors' | 'typography';

interface CustomizerHeaderProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  onClose: () => void;
}

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'themes',     label: 'Themes',     icon: <Layers className="w-3 h-3" /> },
  { id: 'colors',     label: 'Colors',     icon: <Palette className="w-3 h-3" /> },
  { id: 'typography', label: 'Type',       icon: <Type className="w-3 h-3" /> },
];

export function CustomizerHeader({ activeTab, setActiveTab, onClose }: CustomizerHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex p-1 bg-muted/60 rounded-xl gap-0.5 flex-1 mr-3">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-2xs font-action tracking-wide transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-background text-primary shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      <button
        onClick={onClose}
        className="p-2 hover:bg-accent rounded-full transition-colors text-muted-foreground hover:text-foreground shrink-0"
        aria-label="Close theme customizer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
