'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, X, Wand2 } from 'lucide-react';
import { useThemeEngine } from './theme-customizer/useThemeEngine';
import { PalettePreview } from './theme-customizer/PalettePreview';
import { ModeSelector } from './theme-customizer/ModeSelector';
import { ThemeLibrary } from './theme-customizer/ThemeLibrary';
import { ColorPalette } from './theme-customizer/ColorPalette';

export function ThemeCustomizer() {
  const [isOpen, setIsOpen] = useState(false);
  const [newThemeName, setNewThemeName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const {
    theme,
    setTheme,
    mounted,
    activeColor,
    activeTheme,
    isPartyMode,
    setIsPartyMode,
    currentMode,
    allThemes,
    handleThemeChange,
    handleColorChange,
    handleRandomColor,
    handleCoolorsMode,
    saveCustomTheme,
    deleteCustomTheme,
    activeVar,
    setActiveVar,
  } = useThemeEngine();

  // Party mode hue rotation managed in hook, but restoration logic is here
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPartyMode) {
      interval = setInterval(() => {
        // Logic handled in hook now, but we keep this effect for structure if needed
      }, 100);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isPartyMode]);

  const toggleTheme = (newTheme: string) => {
    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      // @ts-ignore
      document.startViewTransition(() => setTheme(newTheme));
    } else {
      setTheme(newTheme);
    }
  };

  const onSave = () => {
    saveCustomTheme(newThemeName);
    setNewThemeName('');
    setIsSaving(false);
  };

  if (!mounted) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 p-4 rounded-2xl bg-popover border border-border shadow-2xl w-72"
          >
            <div className="flex justify-end mb-2">
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-accent rounded-full transition-colors text-muted-foreground hover:text-foreground"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <PalettePreview activeVar={activeVar} setActiveVar={setActiveVar} />

            <div className="flex gap-2 mb-6">
              <button
                onClick={handleCoolorsMode}
                className="flex-1 py-2 rounded-xl bg-primary text-primary-foreground font-black text-[10px] uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95"
              >
                <Wand2 className="w-3.5 h-3.5" />
                Generate Theme Palette
              </button>
            </div>

            <div className="space-y-6">
              <ModeSelector currentTheme={theme} toggleTheme={toggleTheme} />
              
              <ThemeLibrary 
                allThemes={allThemes}
                activeTheme={activeTheme}
                currentMode={currentMode}
                isSaving={isSaving}
                newThemeName={newThemeName}
                setIsSaving={setIsSaving}
                setNewThemeName={setNewThemeName}
                saveCustomTheme={onSave}
                handleThemeChange={handleThemeChange}
                deleteCustomTheme={(e, id) => deleteCustomTheme(id)}
              />

              <ColorPalette 
                activeColor={activeColor}
                activeVar={activeVar}
                isPartyMode={isPartyMode}
                handleColorChange={handleColorChange}
                handleRandomColor={handleRandomColor}
              />

              <button
                onClick={() => setIsPartyMode(!isPartyMode)}
                className={`w-full py-3 rounded-xl border-2 flex items-center justify-center gap-2 transition-all font-black text-xs uppercase tracking-widest ${
                  isPartyMode 
                    ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_20px_-5px_var(--primary)] animate-pulse' 
                    : 'border-dashed border-border text-muted-foreground hover:border-primary hover:text-foreground'
                }`}
              >
                <div className={`w-3 h-3 rounded-full ${isPartyMode ? 'bg-white' : 'bg-muted'} shadow-sm`} />
                {isPartyMode ? 'Party On!! 🌈' : 'Start Party Mode'}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-2xl border-4 border-background flex items-center justify-center group"
            style={{ boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)' }}
          >
            <Palette className={`w-6 h-6 transition-transform group-hover:scale-110 ${isPartyMode ? 'animate-bounce' : ''}`} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
