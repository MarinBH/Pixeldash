# PixelDash — Competitive 2D Speedrun Platformer

## Quick Facts
- **Stack**: Phaser 4 (RC6) + TypeScript + Vite 8 (client), Colyseus 0.17 + Node/Bun (server), shared TypeScript package
- **Monorepo**: npm workspaces — packages/client, packages/server, packages/shared
- **Game engine**: Phaser 4 — use v4 APIs (not v3). Camera uses two-matrix system (view vs position), different from v3. Scene lifecycle (init/preload/create/update) is unchanged.
- **Networking**: Colyseus rooms with binary schema sync. Client-authoritative movement, server-authoritative items/scoring.
- **Proc-gen**: Deterministic seeded generation (mulberry32 PRNG) in packages/shared. Both client and server use same code.
- **Build**: Vite 8 uses Rolldown (not esbuild/Rollup). Use `build.rolldownOptions` not `build.rollupOptions`.

## Dependency Versions (pinned)
- `phaser@4.0.0-rc.6` — install with `npm i phaser@4.0.0-rc.6` (latest tag is still 3.x)
- `colyseus@0.17.8` / `@colyseus/ws-transport@0.17.9` / `@colyseus/core@^0.17.35`
- `colyseus.js@0.16.22` (client SDK)
- `vite@8.0.0` / `typescript@5.9.3`
- Pin `@colyseus/core@^0.17.35` to avoid CJS/ESM dual-loading bug on Bun ("seat reservation" errors)

## Key Commands
- `npm run dev:client` — Start Vite dev server (game client)
- `npm run dev:server` — Start Colyseus server
- `npm run build:shared` — Build shared package
- `npm run typecheck` — Run TypeScript strict check across all packages
- `npm run validate-seeds` — Run seed validator tool

## Code Style
- ES modules (import/export), never CommonJS
- Strict TypeScript — no `any`, use `unknown` when needed
- Phaser 4 scenes use class-based pattern extending Phaser.Scene
- Colyseus rooms extend Room<RaceState>
- All physics constants in packages/shared/src/constants.ts — never hardcode magic numbers in client or server
- All item definitions in packages/shared/src/items.ts
- Seeded PRNG in packages/shared/src/prng.ts — mulberry32 implementation

## Architecture Rules
- NEVER put game logic only in client — if it affects scoring, items, or match results, it must be validated by server
- Track generation from seed must produce identical results on client and server — test this
- Player movement is client-authoritative with server plausibility checks
- Item effects are server-authoritative — client sends intent, server validates and broadcasts result
- All network messages use Colyseus schema (binary), never raw JSON over WebSocket

## Pixel Art Generation Strategy
- **PixelLab API** for character sprites (16x24 animations) and tilesets (16x16) — generates true pixel art with style consistency
- **Wave Function Collapse** (npm: `wavefunctioncollapse`) for procedural tilemap layout from generated tilesets
- **Perlin noise / cellular automata** for terrain generation (already in shared PRNG)
- Create 3-5 reference sprites first, then use PixelLab to generate consistent variants
- See docs/TECH-RESEARCH.md for full research on pixel art generation approaches

## Anti-Patterns (F.5) — NEVER DO THESE
- **No Phaser 3 APIs** — use Phaser 4 v4 APIs only. Camera, filters, and some game objects differ.
- **No localStorage** — all persistence goes through server → PostgreSQL. localStorage breaks cross-device play.
- **No JSON over WebSocket** — use Colyseus binary schema sync only. JSON is 3-5x larger.

## File Naming
- PascalCase for classes/components: Player.ts, RaceScene.ts
- camelCase for utilities/services: matchmaking.ts, prng.ts
- kebab-case for config files: vite.config.ts, tsconfig.base.json

## Testing
- Run individual tests, not full suite, for speed
- Shared package: unit tests for PRNG determinism, track generation validity, item probability math
- Client: manual testing via browser (Phaser doesn't unit test well)
- Server: Colyseus room unit tests for item logic, lap validation, plausibility checks

## Important References
- Full PRD: see docs/PRD.md for complete game design specification
- Track generation algorithm: see PRD §4.6
- Item counterplay matrix: see PRD §6.5
- Enemy behavior specs: see PRD §5.2
- VFX specifications: see PRD §13.5
- Checkpoint placement rules: see PRD §4.6 step 5
- Network protocol: see PRD Appendix C.4
- Scalability architecture: see PRD Appendix E
