export interface ThemeModeColors {
  background: string;
  foreground: string;
  primary: string;
  card: string;
  border: string;
  muted: string;
  secondary: string;
  accent: string;
  popover: string;
}

export interface Theme {
  id: string;
  name: string;
  modes: {
    light: ThemeModeColors;
    dark: ThemeModeColors;
  };
}

export interface AccentColor {
  name: string;
  value: string;
  label: string;
}
