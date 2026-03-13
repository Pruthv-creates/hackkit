'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check, X, Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from 'next-themes';

const colors = [
  { name: 'Default', value: '#2563eb', label: 'bg-blue-600' },
  { name: 'Sunset', value: '#f97316', label: 'bg-orange-500' },
  { name: 'Emerald', value: '#10b981', label: 'bg-emerald-500' },
  { name: 'Ocean', value: '#0891b2', label: 'bg-cyan-600' },
  { name: 'Royal', value: '#7c3aed', label: 'bg-violet-600' },
  { name: 'Candy', value: '#db2777', label: 'bg-pink-600' },
  { name: 'Cyber', value: '#d946ef', label: 'bg-fuchsia-500' },
  { name: 'Lime', value: '#84cc16', label: 'bg-lime-500' },
  { name: 'Sky', value: '#0ea5e9', label: 'bg-sky-500' },
  { name: 'Fire', value: '#dc2626', label: 'bg-red-600' },
  { name: 'Gold', value: '#eab308', label: 'bg-yellow-500' },
  { name: 'Zinc', value: '#3f3f46', label: 'bg-zinc-600' },
];

const appThemes = [
  { 
    id: 'classic', 
    name: 'Classic', 
    modes: {
      light: {
        background: '#fafafa',
        foreground: '#09090b',
        card: '#ffffff',
        border: '#e4e4e7',
        popover: '#ffffff',
        muted: '#f4f4f5',
        secondary: '#f1f5f9',
        accent: '#f4f4f5'
      },
      dark: { 
        background: '#050507', 
        foreground: '#f2f2f3', 
        card: '#09090c', 
        border: '#1c1c24',
        popover: '#09090c',
        muted: '#111116',
        secondary: '#111116',
        accent: '#1c1c24'
      }
    }
  },
  { 
    id: 'tokyo', 
    name: 'Tokyo Night', 
    modes: {
      light: {
        background: '#d5d6db',
        foreground: '#343b58',
        card: '#e1e2e7',
        border: '#9699a3',
        popover: '#e1e2e7',
        muted: '#c0caf5',
        secondary: '#c0caf5',
        accent: '#cfc9c2'
      },
      dark: { 
        background: '#1a1b26', 
        foreground: '#c0caf5', 
        card: '#24283b', 
        border: '#414868',
        popover: '#24283b',
        muted: '#16161e',
        secondary: '#16161e',
        accent: '#1f2335'
      }
    }
  },
  { 
    id: 'gruvbox', 
    name: 'Gruvbox', 
    modes: {
      light: {
        background: '#fbf1c7',
        foreground: '#3c3836',
        card: '#ebdbb2',
        border: '#d5c4a1',
        popover: '#ebdbb2',
        muted: '#f2e5bc',
        secondary: '#f2e5bc',
        accent: '#ebdbb2'
      },
      dark: { 
        background: '#1d2021', 
        foreground: '#ebdbb2', 
        card: '#282828', 
        border: '#3c3836',
        popover: '#282828',
        muted: '#32302f',
        secondary: '#32302f',
        accent: '#3c3836'
      }
    }
  },
  { 
    id: 'velvet', 
    name: 'Velvet', 
    modes: {
      light: {
        background: '#faf4ed',
        foreground: '#575279',
        card: '#fffaf3',
        border: '#dfdad9',
        popover: '#fffaf3',
        muted: '#f2e9e1',
        secondary: '#f2e9e1',
        accent: '#dfdad9'
      },
      dark: { 
        background: '#0f0d15', 
        foreground: '#e0def4', 
        card: '#16141f', 
        border: '#26233a',
        popover: '#16141f',
        muted: '#1f1d2e',
        secondary: '#1f1d2e',
        accent: '#26233a'
      }
    }
  },
  { 
    id: 'forest', 
    name: 'Forest', 
    modes: {
      light: {
        background: '#f2f5f2',
        foreground: '#1a1c1a',
        card: '#ffffff',
        border: '#d1d9d1',
        popover: '#ffffff',
        muted: '#e8ede8',
        secondary: '#e8ede8',
        accent: '#d1d9d1'
      },
      dark: { 
        background: '#0a0c0a', 
        foreground: '#e8ede8', 
        card: '#121412', 
        border: '#1e211e',
        popover: '#121412',
        muted: '#161d16',
        secondary: '#161d16',
        accent: '#1e211e'
      }
    }
  },
  { 
    id: 'amoled', 
    name: 'AMOLED', 
    modes: {
      light: {
        background: '#ffffff',
        foreground: '#000000',
        card: '#ffffff',
        border: '#e5e5e5',
        popover: '#ffffff',
        muted: '#f5f5f5',
        secondary: '#f5f5f5',
        accent: '#e5e5e5'
      },
      dark: { 
        background: '#000000', 
        foreground: '#ffffff', 
        card: '#080808', 
        border: '#121212',
        popover: '#080808',
        muted: '#0f0f0f',
        secondary: '#0f0f0f',
        accent: '#121212'
      }
    }
  }
];

export function ThemeCustomizer() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeColor, setActiveColor] = useState('#2563eb');
  const [activeTheme, setActiveTheme] = useState('classic');
  const [isPartyMode, setIsPartyMode] = useState(false);

  // Sync with current mode (light/dark/system)
  const currentMode = resolvedTheme === 'dark' ? 'dark' : 'light';

  useEffect(() => {
    setMounted(true);
    const savedColor = localStorage.getItem('pref-primary-color');
    const savedTheme = localStorage.getItem('pref-app-theme');
    
    if (savedColor) {
      setActiveColor(savedColor);
      document.documentElement.style.setProperty('--primary', savedColor);
    }
    
    if (savedTheme) {
      setActiveTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      applyAppTheme(activeTheme, currentMode);
    }
  }, [activeTheme, currentMode, mounted]);

  const applyAppTheme = (id: string, mode: 'light' | 'dark') => {
    const themeData = appThemes.find(t => t.id === id);
    if (!themeData || typeof document === 'undefined') return;
    
    const colors = themeData.modes[mode];
    Object.entries(colors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--${key}`, value);
    });
  };

  const handleThemeChange = (id: string) => {
    setActiveTheme(id);
    localStorage.setItem('pref-app-theme', id);
  };

  // Party mode hue rotation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    let hue = 0;
    
    if (isPartyMode) {
      interval = setInterval(() => {
        hue = (hue + 10) % 360;
        const color = `hsl(${hue}, 70%, 50%)`;
        document.documentElement.style.setProperty('--primary', color);
        setActiveColor(color);
      }, 100);
    }

    return () => {
      if (interval) clearInterval(interval);
      // Restore the properly saved color when party ends
      const savedColor = localStorage.getItem('pref-primary-color') || '#2563eb';
      if (!isPartyMode && mounted) {
         document.documentElement.style.setProperty('--primary', savedColor);
         setActiveColor(savedColor);
      }
    };
  }, [isPartyMode, mounted]);

  const handleColorChange = (color: string) => {
    setIsPartyMode(false);
    setActiveColor(color);
    document.documentElement.style.setProperty('--primary', color);
    localStorage.setItem('pref-primary-color', color);
  };

  const handleRandomColor = () => {
    setIsPartyMode(false);
    const randomColor = `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}`;
    handleColorChange(randomColor);
  };

  const toggleTheme = (newTheme: string) => {
    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      // @ts-ignore
      document.startViewTransition(() => setTheme(newTheme));
    } else {
      setTheme(newTheme);
    }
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
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-sm flex items-center gap-2 italic">
                <Palette className="w-4 h-4 text-primary" />
                Color Lab
              </h3>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-accent rounded-full transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Mode Selection */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => toggleTheme('light')}
                  className={`flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl border transition-all ${
                    theme === 'light' ? 'border-primary bg-primary/5' : 'border-border hover:bg-accent'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold">Light</span>
                </button>
                <button
                  onClick={() => toggleTheme('dark')}
                  className={`flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl border transition-all ${
                    theme === 'dark' ? 'border-primary bg-primary/5' : 'border-border hover:bg-accent'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold">Dark</span>
                </button>
                <button
                  onClick={() => toggleTheme('system')}
                  className={`flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl border transition-all ${
                    theme === 'system' ? 'border-primary bg-primary/5' : 'border-border hover:bg-accent'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold">Auto</span>
                </button>
              </div>

              {/* Theme Selection */}
              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Themes</p>
                <div className="grid grid-cols-2 gap-2">
                  {appThemes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => handleThemeChange(t.id)}
                      className={`flex items-center gap-2 p-2 rounded-xl border transition-all ${
                        activeTheme === t.id ? 'border-primary bg-primary/5' : 'border-border hover:bg-accent'
                      }`}
                    >
                      <div 
                        className="w-3 h-3 rounded-full border border-border shadow-sm"
                        style={{ backgroundColor: t.modes[currentMode].background }}
                      />
                      <span className="text-[10px] font-bold">{t.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Accent Color */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">The Palette</p>
                  <div className="flex gap-2">
                     <button 
                       onClick={handleRandomColor}
                       className="text-[9px] font-bold text-primary hover:underline transition-all"
                     >
                       Shuffle
                     </button>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => handleColorChange(c.value)}
                      className="group relative flex flex-col items-center gap-1"
                      aria-label={`Select ${c.name} color`}
                    >
                      <div 
                        className={`h-9 w-9 rounded-full ${c.label} flex items-center justify-center transition-transform active:scale-95 relative overflow-hidden ring-offset-2 ring-primary group-hover:ring-2`}
                      >
                        {activeColor === c.value && !isPartyMode && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </div>
                      <span className="text-[8px] font-bold text-muted-foreground truncate w-full text-center">
                        {c.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Party Mode Toggle */}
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

            <div className="mt-6 pt-4 border-t border-border flex justify-center">
               <p className="text-[9px] text-muted-foreground font-medium italic">Hand-crafted themes for you.</p>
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
            aria-label="Open Theme Customizer"
          >
            <Palette className={`w-6 h-6 transition-transform group-hover:scale-110 ${isPartyMode ? 'animate-bounce' : ''}`} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
