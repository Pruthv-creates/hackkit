'use client';

import React from 'react';
import { FONTS } from '../constants';

interface TypographyPanelProps {
  headingFont: string;
  bodyFont: string;
  actionFont: string;
  handleHeadingFontChange: (id: string) => void;
  handleBodyFontChange: (id: string) => void;
  handleActionFontChange: (id: string) => void;
}

interface FontRowProps {
  label: string;
  activeFont: string;
  preview: string;
  onChange: (id: string) => void;
  previewStyle?: React.CSSProperties;
}

function FontRow({ label, activeFont, preview, onChange, previewStyle }: FontRowProps) {
  const preset = FONTS.find(f => f.id === activeFont);
  return (
    <div className="space-y-2 pb-4 border-b border-border/50 last:border-0 last:pb-0">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-black uppercase tracking-[0.15em] text-muted-foreground">{label}</p>
        <span className="text-[9px] font-action text-primary">{preset?.label}</span>
      </div>
      {/* Per-role live preview */}
      <div
        className="px-3 py-1.5 rounded-lg bg-accent/40 border border-border/40 truncate"
        style={{ fontFamily: preset?.family, ...previewStyle }}
      >
        <span className="text-sm text-foreground">{preview}</span>
      </div>
      {/* Selector buttons */}
      <div className="flex flex-wrap gap-1.5">
        {FONTS.map(f => (
          <button
            key={f.id}
            onClick={() => onChange(f.id)}
            style={{ fontFamily: f.family }}
            className={`px-2.5 py-1 rounded-md text-[11px] transition-all border ${
              activeFont === f.id
                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                : 'border-border hover:bg-accent text-foreground'
            }`}
          >
            {f.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TypographyPanel({
  headingFont,
  bodyFont,
  actionFont,
  handleHeadingFontChange,
  handleBodyFontChange,
  handleActionFontChange,
}: TypographyPanelProps) {
  const headingPreset = FONTS.find(f => f.id === headingFont);
  const bodyPreset    = FONTS.find(f => f.id === bodyFont);
  const actionPreset  = FONTS.find(f => f.id === actionFont);

  return (
    <div className="space-y-4">
      {/* Composite live preview */}
      <div className="p-3 rounded-xl bg-accent/30 border border-border/50 space-y-1">
        <p className="text-[8px] uppercase tracking-[0.15em] text-muted-foreground font-black text-center mb-2">Live Preview</p>
        <div style={{ fontFamily: headingPreset?.family }}>
          <p className="text-xl font-bold text-foreground leading-none">Ag — Heading</p>
        </div>
        <div style={{ fontFamily: bodyPreset?.family }}>
          <p className="text-xs text-muted-foreground">The quick brown fox jumps over the lazy dog.</p>
        </div>
        <div style={{ fontFamily: actionPreset?.family }}>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">BUTTON LABEL</p>
        </div>
      </div>

      {/* Per-role selectors */}
      <div className="space-y-4">
        <FontRow
          label="Headings"
          activeFont={headingFont}
          preview="Ag — Bold Display"
          onChange={handleHeadingFontChange}
          previewStyle={{ fontWeight: 700 }}
        />
        <FontRow
          label="Body Text"
          activeFont={bodyFont}
          preview="The quick brown fox..."
          onChange={handleBodyFontChange}
        />
        <FontRow
          label="UI & Actions"
          activeFont={actionFont}
          preview="BUTTON LABEL"
          onChange={handleActionFontChange}
          previewStyle={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}
        />
      </div>
    </div>
  );
}
