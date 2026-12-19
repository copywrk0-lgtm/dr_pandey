# Polish pass notes

## Changes
- Rebuilt Tooth Lab around the same anatomical GLB URL used by the homepage hero.
- Added four scroll-driven stages: healthy (0–0.20), decay (0.20–0.45), cleaned and filled (0.45–0.70), crowned (0.70–1.00).
- Added shader-uniform groove staining, a dark cavity region, enamel roughness change and tooth-coloured restoration.
- Added a ceramic crown that lowers into position during the final stage.
- Added a mobile non-pinned scroll progression so the pinned desktop layout does not trap a small viewport.
- Removed the clinic-photo and before/after placeholder sections from the homepage.
- Removed the patient video-review section because the referenced video files were not included in the supplied ZIP.
- Added a doctor profile using the recognition photograph supplied in the ZIP.
- Aligned the 3D treatment index with the clinic's listed services and removed the duplicate treatment grid.
- Replaced the example.com metadata setup and updated the README for the current architecture.

## Verification status
- TypeScript parser check: no syntax diagnostics found in the changed TS/TSX files.
- Full typecheck, lint and production build: not run. The environment could not install npm dependencies because the npm registry was unreachable / the install timed out.
- Visual verification of the remote tooth GLB, shader stain placement and crown fit remains required.
- This package is a polished candidate, not a deployment-ready build yet.
