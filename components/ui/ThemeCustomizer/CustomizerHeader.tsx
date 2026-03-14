import React from 'react';
import { Palette, Type, X } from 'lucide-react';

interface CustomizerHeaderProps {
  activeTab: 'colors' | 'typography';
  setActiveTab: (tab: 'colors' | 'typography') => void;
  onClose: () => void;
}

export function CustomizerHeader({ activeTab, setActiveTab, onClose }: CustomizerHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex p-1 bg-muted/50 rounded-xl w-full mr-4">
        <button 
          onClick={() => setActiveTab('colors')}
          className={`flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg text-xs font-heading transition-all ${
            activeTab === 'colors' 
              ? 'bg-background text-primary shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Palette className="w-3 h-3" />
          Colors
        </button>
        <button 
          onClick={() => setActiveTab('typography')}
          className={`flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg text-xs font-heading transition-all ${
            activeTab === 'typography' 
              ? 'bg-background text-primary shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Type className="w-3 h-3" />
          Typography
        </button>
      </div>
      <button 
        onClick={onClose}
        className="p-2 hover:bg-accent rounded-full transition-colors text-muted-foreground hover:text-foreground shrink-0"
        aria-label="Close"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
