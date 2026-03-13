# Hackathon Template Library 🚀

A curated collection of reusable UI components and templates extracted from a production-grade hackathon project. Designed for speed, aesthetics, and ease of use.

## 📦 Getting Started

To use these components in your Next.js project, ensure you have the following dependencies installed:

```bash
npm install framer-motion lucide-react clsx tailwind-merge class-variance-authority next-themes country-state-city
```

### Tailwind configuration (Tailwind 4)

If you are using Tailwind 4, you can copy the variables from `styles/globals.css` into your main CSS file.

## 📂 Structure

- `components/ui`: Atomic components like Buttons, Cards, Inputs, and Modals.
- `components/layout`: Generic Navbar and Footer templates.
- `components/templates`: More complex UI patterns like Item Cards and Filter Sidebars.
- `styles/globals.css`: Base styles, including a modern grid background and dark mode support.

## ✨ Components Included

### UI Components
- **Button**: Motion-enhanced button with primary, secondary, outline, and ghost variants.
- **Card**: Clean, border-based cards for various content types.
- **Input**: Themed input fields.
- **Modal**: Accessible and animated modal windows.
- **WipeToggler**: A premium theme switcher with a wipe transition effect.

### Templates
- **Navbar**: Responsive navigation with search and profile mockups.
- **Footer**: Modern footer with brand and support links.
- **ItemCard**: A versatile card for listing items, results, or products.
- **FilterSidebar**: A robust sidebar for filtering by type, category, and location (using `country-state-city`).
- **DashboardItemCard**: Detailed card for user-centric views.

## 🛠 Usage Example

```tsx
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';

export default function Home() {
  return (
    <div className="p-8">
      <Card className="p-6">
        <h2 className="text-xl font-bold">Hello Hackathon!</h2>
        <p className="mt-2 text-gray-500">Ready to build something amazing.</p>
        <Button className="mt-4">Get Started</Button>
      </Card>
    </div>
  );
}
```

## 🎨 Styling

The template uses a modern aesthetic with:
- **Glassmorphism**: Selective use on navigation.
- **Grid Backgrounds**: Subtle background patterns.
- **Dark Mode**: Built-in support using `next-themes`.
- **Spring Animations**: Smooth interactions via `framer-motion`.

---
*Extracted with ❤️ for your next win!*
