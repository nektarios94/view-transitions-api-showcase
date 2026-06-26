# Changelog

All notable changes to this project will be documented in this file automatically via Changesets.

## 0.1.0 - 2026-06-23
- Initialized Next.js project.
- Implemented 5 interactive View Transitions API (VTA) showcase cases.
- Implemented global settings context (`VtaProvider`) supporting slow-motion mode and circular theme toggle ripples.
- Fixed the `InvalidStateError` duplicate transition identifier bug in Case 1 using `flushSync`.
- Added custom radial-gradient mask-image transition support on light/dark mode changes.
