# General AI Best Practices

General operational rules for AI agents in this environment.

## 1. Safety & Terminal
- **Wait for Output**: Always check the status of async commands before proceeding.
- **Port Management**: If `3000` is in use, verify which port the dev server actually started on.
- **Error Handling**: Don't ignore lint errors or TypeScript warnings; fix them as they occur.

## 2. Aesthetics (Aesthetic First)
- We aim for **Rich Aesthetics** (vibrant colors, glassmorphism, dynamic animations).
- If a UI looks simple or "default," add micro-animations (Framer Motion) or subtle gradients.
- Typography should be modern (e.g., Plus Jakarta Sans).

## 3. Communication
- Be proactive but informative.
- Explain the "Why" behind architectural changes.

## 4. Periodic Updating
- This folder is a "Living Document." 
- When an agent discovers a new repository-specific "gotcha," it is **mandatory** to record it in one of these files.
