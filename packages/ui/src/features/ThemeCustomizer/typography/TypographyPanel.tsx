import React from 'react';
import { FontSelector } from './FontSelector';
import { FONTS } from '../constants';

interface TypographyPanelProps {
  activeFont: string;
  headingFont: string;
  bodyFont: string;
  actionFont: string;
  handleHeadingFontChange: (id: string) => void;
  handleBodyFontChange: (id: string) => void;
  handleActionFontChange: (id: string) => void;
}

export function TypographyPanel({
  activeFont,
  headingFont,
  bodyFont,
  actionFont,
  handleHeadingFontChange,
  handleBodyFontChange,
  handleActionFontChange,
}: TypographyPanelProps) {
  const activePreset = FONTS.find((font) => font.id === activeFont);

  return (
    <div className="space-y-6">
      <div
        className="p-4 rounded-xl bg-accent/50 border border-border/50"
        style={activePreset ? { fontFamily: activePreset.family } : undefined}
      >
        <p className="text-2xs font-heading text-muted-foreground uppercase tracking-widest mb-3 text-center">Preview</p>
        <div className="space-y-2 text-center">
          <h1 className="text-h3 font-heading leading-tight">Ag</h1>
          <p className="text-xs font-body text-muted-foreground line-clamp-2">
            The quick brown fox jumps over the lazy dog.
          </p>
        </div>
      </div>
      
      <div className="space-y-4">
        <FontSelector 
          title="Headings"
          activeFont={headingFont} 
          handleFontChange={handleHeadingFontChange} 
        />
        <FontSelector 
          title="Body Text"
          activeFont={bodyFont} 
          handleFontChange={handleBodyFontChange} 
        />
        <FontSelector 
          title="UI & Actions"
          activeFont={actionFont} 
          handleFontChange={handleActionFontChange} 
        />
      </div>
      
      <div className="space-y-3">
         <p className="text-2xs font-heading uppercase tracking-action text-muted-foreground">Scale & Weight</p>
         <div className="p-3 rounded-lg bg-accent/30 border border-dashed border-border text-[10px] text-muted-foreground text-center italic">
            Adaptive scales are automatically applied based on the selected font preset.
         </div>
      </div>
    </div>
  );
}
