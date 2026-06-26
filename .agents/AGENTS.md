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

## Pull Request Preparation & Changesets Rules
- **PR Triggers**: When the user requests to "prepare for a pull request", "ready for PR", "create a changeset", "wrap up changes", or similar wording:
  - Do NOT run interactive CLI commands (like `npx changeset`) because they block on terminal prompt input.
  - Instead, **programmatically generate a changeset markdown file** directly inside the `.changeset/` directory.
  - The filename MUST have a `.md` extension and should use a simple unique slug format: `.changeset/agent-update-[random-id].md`.
  - **Changeset File Format**: Write a markdown block containing the target package name (which is `"view_transitions_api"`) and the bump type (`patch` for bug fixes/refactors, `minor` for new features, `major` for breaking changes) enclosed in frontmatter separators, followed by a clear human-readable summary of the changes:
    ```markdown
    ---
    "view_transitions_api": "patch"
    ---

    - Summary of features added or bugs fixed.
    ```
  - Staging & Committing: Once the file is written, proceed with standard git staging and commits, making the repository fully ready for a pull request to be pushed.
