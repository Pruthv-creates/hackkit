# Styling and Themes Instructions

This project uses a dynamic theming engine that supports multiple themes (Classic, Tokyo Night, Gruvbox, etc.) across two modes (Light/Dark).

## 1. Universal CSS Variables
NEVER use hex codes, RGB, or HSL literals in individual components.
Always use the following semantic variables:

| Variable | Usage |
| :--- | :--- |
| `--background` | Main page/app background |
| `--foreground` | Primary text color |
| `--primary` | Main action/accent color |
| `--secondary` | Subtle background elements |
| `--muted` | De-emphasized text or backgrounds |
| `--accent` | Hover states or highlights |
| `--border` | Dividers and object boundaries |
| `--card` | Background for cards/elevated surfaces |
| `--popover` | Tooltips, menus, and dropdowns |

## 2. Extended Semantic Variables
For deeper UI consistency, use these specific variables:

### Typography Scale
- `text-h1` to `text-h3`: Hero and Section headings.
- `text-base`, `text-sm`, `text-xs`: Standard body text.
- `text-2xs` (10px), `text-3xs` (9px), `text-4xs` (8px), `text-5xs` (6px): Micro-copy and metadata.

### Typography Aliases
Always use these aliases instead of specific font names to ensure dynamic updates:
- `font-heading`: Bold, high-stature font for titles.
- `font-body`: Readable font for paragraphs.
- `font-action`: Clean font for buttons and interactive elements.

### Specialized Components
- `--code-bg`, `--code-border`: Specific variables for syntax highlighting and code blocks.
- `--category-[name]`: Preset colors for item categorization (e.g., electronics, clothing).

## 3. Dynamic Theme Compatibility
When creating a new component, you must verify it looks premium in:
1. **Light Mode** (Classic/White)
2. **Dark Mode** (Deep/Dark)
3. **High Contrast Themes** (like AMOLED)

## 4. Tailwind Usage
Prefer Tailwind utility classes that reference these variables (e.g., `bg-background`, `text-foreground`, `border-border`).
- **Do not** add custom colors to `tailwind.config.js` unless absolutely necessary.
- **Do not** use specific colors like `bg-blue-500` if it's meant to be a theme-colored element; use `bg-primary` instead.

## 5. Dynamic Theme Generation (Coolors Style)
The application supports a "Coolors Mode" (Magic Shuffle) which generates a cohesive theme dynamically using HSL math.
- **Rule**: When adding new semantic variables, ensure they are also included in the `handleCoolorsMode` logic in `useThemeEngine.ts` to maintain harmony.

## 6. Real-time Typography Updates
The typography system is reactive.
- **Rule**: Never hardcode font families. The `useThemeEngine` hook manages the application of font variables to the root element. Ensure components use the `font-heading`, `font-body`, or `font-action` classes to benefit from this.
