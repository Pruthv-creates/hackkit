# Documentation Workflow

This project is a component template library. Any new component or major update MUST be immediately reflected in the documentation.

## Mandatory Steps for New Components

Whenever you create a new component (or rename an existing one), you MUST perform these three steps:

### 1. Register in COMPONENT_REGISTRY
Add a metadata entry for the component in `lib/registry.ts`.
- **id**: A unique slug (e.g., `search-bar`).
- **name**: Human-readable name (e.g., `SearchBar`).
- **description**: A concise, premium-sounding description of what the component does.
- **difficulty**: `Simple`, `Modular`, or `Advanced`.
- **modularStructure**: List the key files and directories that make up the component. This is used by the `ModularView` to show the component's architecture.

### 2. Add to ComponentPreview
Register the component in `app/docs/ComponentPreview.tsx`.
- Add a `dynamic` import for the component.
- Add a case in the `switch (id)` block to render a working demonstration.
- **Tip**: Wrap the component in a container that provides appropriate spacing and constraints (e.g., `<div className="max-w-md mx-auto">`).

### 3. Verify in UI
Ensure the component is exported from `packages/ui/src/index.ts`.

## Why This Matters
The `app/docs` route dynamically generates pages for components based on the registry. If you don't update the registry, the component essentially doesn't exist for the end-user browsing the library.

> [!IMPORTANT]
> If a component is modularized, ensure you mention the hook usage in the component description or documentation so users know how to interact with its state.
