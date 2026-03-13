import { useState, useEffect, useCallback } from 'react';
import { useTheme } from 'next-themes';
import { APP_THEMES } from './constants';
import { Theme } from './types';

export function useThemeEngine() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeColor, setActiveColor] = useState('#2563eb');
  const [activeTheme, setActiveTheme] = useState('classic');
  const [isPartyMode, setIsPartyMode] = useState(false);
  const [customThemes, setCustomThemes] = useState<Theme[]>([]);
  const [tempGeneratedTheme, setTempGeneratedTheme] = useState<Theme | null>(null);
  const [activeVar, setActiveVar] = useState<string>('primary');

  const currentMode = (resolvedTheme === 'dark' ? 'dark' : 'light') as 'light' | 'dark';
  const allThemes = [...APP_THEMES, ...customThemes];

  useEffect(() => {
    setMounted(true);
    const savedColor = localStorage.getItem('pref-primary-color');
    const savedTheme = localStorage.getItem('pref-app-theme');
    const savedCustomThemes = localStorage.getItem('pref-custom-themes');
    
    if (savedColor) {
      setActiveColor(savedColor);
      document.documentElement.style.setProperty('--primary', savedColor);
    }
    
    if (savedTheme) {
      setActiveTheme(savedTheme);
    }

    if (savedCustomThemes) {
      setCustomThemes(JSON.parse(savedCustomThemes));
    }
  }, []);

  const applyAppTheme = useCallback((id: string, mode: 'light' | 'dark', tempTheme: Theme | null) => {
    let themeData = allThemes.find(t => t.id === id);
    if (id === 'custom-coolors' && tempTheme) themeData = tempTheme;

    if (!themeData || typeof document === 'undefined') return;
    
    const colors = themeData.modes[mode];
    if (!colors) return;

    Object.entries(colors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--${key}`, value as string);
    });

    if (colors.primary) {
      setActiveColor(colors.primary as string);
    }
  }, [allThemes]);

  useEffect(() => {
    if (mounted) {
      applyAppTheme(activeTheme, currentMode, tempGeneratedTheme);
    }
  }, [activeTheme, currentMode, mounted, tempGeneratedTheme, applyAppTheme]);

  const handleThemeChange = (id: string) => {
    setActiveTheme(id);
    localStorage.setItem('pref-app-theme', id);
  };

  const handleColorChange = (color: string) => {
    setIsPartyMode(false);
    if (activeVar === 'primary') {
      setActiveColor(color);
      localStorage.setItem('pref-primary-color', color);
    }
    document.documentElement.style.setProperty(`--${activeVar}`, color);
    setActiveTheme('custom-coolors'); // Mark as modified
  };

  const handleRandomColor = () => {
    setIsPartyMode(false);
    const randomColor = `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}`;
    handleColorChange(randomColor);
  };

  const handleCoolorsMode = () => {
    setIsPartyMode(false);
    const baseHue = Math.floor(Math.random() * 360);
    const saturation = 45 + Math.random() * 35;
    
    const secondaryHue = (baseHue + 180) % 360;
    const accentHue = (baseHue + 30) % 360;

    const generateModeColors = (mode: 'light' | 'dark') => {
      const isDark = mode === 'dark';
      return {
        background: isDark ? `hsl(${baseHue}, 15%, 4%)` : `hsl(${baseHue}, 15%, 98%)`,
        foreground: isDark ? `hsl(${baseHue}, 10%, 95%)` : `hsl(${baseHue}, 10%, 10%)`,
        primary: `hsl(${baseHue}, ${saturation}%, 55%)`,
        card: isDark ? `hsl(${baseHue}, 12%, 7%)` : `hsl(${baseHue}, 12%, 99%)`,
        border: isDark ? `hsl(${baseHue}, 10%, 14%)` : `hsl(${baseHue}, 10%, 88%)`,
        muted: isDark ? `hsl(${baseHue}, 10%, 10%)` : `hsl(${baseHue}, 10%, 94%)`,
        secondary: `hsl(${secondaryHue}, 20%, ${isDark ? '15%' : '90%'})`,
        accent: `hsl(${accentHue}, 60%, ${isDark ? '40%' : '60%'})`,
        popover: isDark ? `hsl(${baseHue}, 12%, 7%)` : `hsl(${baseHue}, 12%, 99%)`,
      };
    };

    const newTheme: Theme = {
      id: 'custom-coolors',
      name: 'Dynamic Theme',
      modes: {
        light: generateModeColors('light'),
        dark: generateModeColors('dark')
      }
    };

    setTempGeneratedTheme(newTheme);
    setActiveTheme('custom-coolors');
  };

  const saveCustomTheme = (name: string) => {
    if (!name.trim() || !tempGeneratedTheme) return;
    
    const newTheme = {
      ...tempGeneratedTheme,
      id: `custom-${Date.now()}`,
      name: name,
    };

    const updated = [...customThemes, newTheme];
    setCustomThemes(updated);
    localStorage.setItem('pref-custom-themes', JSON.stringify(updated));
    setActiveTheme(newTheme.id);
    setTempGeneratedTheme(null);
  };

  const deleteCustomTheme = (id: string) => {
    const updated = customThemes.filter(t => t.id !== id);
    setCustomThemes(updated);
    localStorage.setItem('pref-custom-themes', JSON.stringify(updated));
    if (activeTheme === id) {
      handleThemeChange('classic');
    }
  };

  return {
    theme,
    setTheme,
    resolvedTheme,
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
    tempGeneratedTheme,
    activeVar,
    setActiveVar
  };
}
