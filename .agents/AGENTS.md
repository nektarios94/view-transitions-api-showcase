<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Summary & Developer Guide

## Build & Run Commands
- Dev Server: `npm run dev`
- Build Production: `npm run build`
- Linting: `npm run lint`

## Tech Stack & Architecture
- Next.js 16 (App Router) + React 19
- Styling: Vanilla CSS in `app/globals.css` (Avoid Tailwind CSS)
- Global State: `components/VtaProvider.tsx` (for theme and transition settings)

## View Transitions API (VTA) Rules
- **Unique Identifiers**: Every element with `view-transition-name` must be unique at any given rendering state.
- **State Updates**: In React, use `flushSync` from `react-dom` to force DOM commits before/after `document.startViewTransition` to avoid snapshot/state mismatch bugs.
- **Slow Motion**: Respect the `--transition-duration` CSS variable and `.slow-mo` global class to allow proper debugging of transition animations.
