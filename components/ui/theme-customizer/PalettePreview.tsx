import React from 'react';

export function PalettePreview() {
  return (
    <div className="flex h-16 w-full rounded-xl overflow-hidden mb-6 border border-border shadow-inner group">
      {[
        { var: '--primary', label: 'Pri' },
        { var: '--background', label: 'Bg' },
        { var: '--foreground', label: 'Fg' },
        { var: '--secondary', label: 'Sec' },
        { var: '--accent', label: 'Acc' },
        { var: '--muted', label: 'Mut' },
        { var: '--border', label: 'Brd' }
      ].map((color) => (
        <div 
          key={color.var}
          className="flex-1 transition-all duration-500 hover:flex-[1.5] relative group/bar"
          style={{ backgroundColor: `var(${color.var})` }}
          title={color.label}
        >
          <div className="absolute inset-0 bg-black/0 group-hover/bar:bg-black/10 transition-colors flex items-end justify-center pb-1">
            <span className="text-[6px] font-bold text-white opacity-0 group-hover/bar:opacity-100 transition-opacity drop-shadow-md">
              {color.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
