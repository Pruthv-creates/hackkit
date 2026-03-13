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

## 2. Dynamic Theme Compatibility
When creating a new component, you must verify it looks premium in:
1. **Light Mode** (Classic/White)
2. **Dark Mode** (Deep/Dark)
3. **High Contrast Themes** (like AMOLED)

## 3. Tailwind Usage
Prefer Tailwind utility classes that reference these variables (e.g., `bg-background`, `text-foreground`, `border-border`).
- **Do not** add custom colors to `tailwind.config.js` unless absolutely necessary.
- **Do not** use specific colors like `bg-blue-500` if it's meant to be a theme-colored element; use `bg-primary` instead.

## 5. Dynamic Theme Generation (Coolors Style)
The application now supports a "Coolors Mode" (Magic Shuffle) which generates a cohesive theme dynamically using HSL math.
- **Rule**: When adding new semantic variables, ensure they are also included in the `handleCoolorsMode` logic in `ThemeCustomizer.tsx` to maintain harmony.

## 6. Custom Color Picker (Pipette)
Users can now pick any primary color via a native color input wrapper.
- **Rule**: Ensure the `--primary` variable is always applied to the root so the rest of the app's components (using Tailwind `bg-primary`, etc.) update instantly.
