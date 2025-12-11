# Tree Language Monorepo

This repository hosts the ecosystem for the **Tree** syntax highlighting language.

## Structure

- **apps/**
  - `web`: Nuxt.js documentation and playground site.
  - `vscode`: VS Code extension.

- **packages/**
  - `core`: Core parser and types for Tree.
  - `themes`: Theme definitions (light/dark).
  - `cli`: Command line tool (`tree`).
  - `editor`: Web-based Tree editor component.
  - `highlighters/`: Adapters for Prism, Highlight.js, and Shiki.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build all packages:
   ```bash
   npm run build
   ```

3. Develop:
   ```bash
   npm run dev
   ```
