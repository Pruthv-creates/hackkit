'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, X, Wand2, Type } from 'lucide-react';
import { useThemeEngine } from './theme-customizer/useThemeEngine';
import { ColorPanel } from './theme-customizer/ColorPanel';
import { TypographyPanel } from './theme-customizer/TypographyPanel';

export function ThemeCustomizer() {
  const [isOpen, setIsOpen] = useState(false);
  const [newThemeName, setNewThemeName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'colors' | 'typography'>('colors');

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
    activeFont,
    handleFontChange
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
            className="mb-4 p-4 rounded-3xl bg-popover border border-border shadow-2xl w-80 overflow-hidden"
          >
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
                 onClick={() => setIsOpen(false)}
                 className="p-2 hover:bg-accent rounded-full transition-colors text-muted-foreground hover:text-foreground shrink-0"
                 aria-label="Close"
               >
                 <X className="w-4 h-4" />
               </button>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'colors' ? (
                <motion.div
                  key="colors"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <ColorPanel 
                    activeVar={activeVar}
                    setActiveVar={setActiveVar}
                    handleCoolorsMode={handleCoolorsMode}
                    currentThemeMode={theme}
                    toggleTheme={toggleTheme}
                    allThemes={allThemes}
                    activeThemeId={activeTheme}
                    currentMode={currentMode}
                    isSaving={isSaving}
                    newThemeName={newThemeName}
                    setIsSaving={setIsSaving}
                    setNewThemeName={setNewThemeName}
                    saveCustomTheme={onSave}
                    handleThemeChange={handleThemeChange}
                    deleteCustomTheme={deleteCustomTheme}
                    activeColor={activeColor}
                    isPartyMode={isPartyMode}
                    setIsPartyMode={setIsPartyMode}
                    handleColorChange={handleColorChange}
                    handleRandomColor={handleRandomColor}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="typography"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <TypographyPanel 
                    activeFont={activeFont}
                    handleFontChange={handleFontChange}
                  />
                </motion.div>
              )}
            </AnimatePresence>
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
