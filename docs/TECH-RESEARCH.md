# PixelDash — Technical Research Notes

## Phaser 4 RC6

### Status
- **Package**: `phaser` on npm, version `4.0.0-rc.6` (under `beta` tag)
- **Install**: `npm install phaser@4.0.0-rc.6` (important: `latest` tag still points to 3.90.0)
- **Production-ready**: Phaser team does not anticipate further RCs before official 4.0.0 launch
- **Published**: December 2025

### API Compatibility with PRD
- **Scene lifecycle**: Unchanged from Phaser 3 — `init()`, `preload()`, `create()`, `update()`
- **Arcade Physics**: Built-in, available as Scene plugin. Tilemap collision masks supported.
- **Tilemaps**: Full support — `Tilemap` class, `TilemapLayer` display objects, collision integration
- **Input**: Keyboard, touch, and gamepad all supported. GamepadPlugin has pad1-pad4 for up to 4 gamepads
- **Particle emitters**: ParticleEmitter class available with operator-based configuration, emission zones

### Breaking Changes from Phaser 3
1. **Camera system rewrite**: Phaser 3 combined position/rotation/zoom into a single matrix. Phaser 4 uses **two distinct matrices** — one for view, one for position. This is a fundamental change. `CameraSystem.ts` must use Phaser 4's camera API methods. Behavior (follow, lookahead) is still achievable.
2. **Filters/Effects**: Post FX pipeline replaced with new two-class system. Since the PRD specifies using particle emitters for VFX (not post-processing), this shouldn't impact us.
3. **Removed APIs**: `Point` class removed (use `Vector2`), custom `Set` removed (use native `Set`), IE9 polyfills removed.

### Gotchas
- Must install with `@4.0.0-rc.6` tag explicitly
- Phaser 4 docs at https://docs.phaser.io/api-documentation/4.0.0-rc.6/api-documentation
- Some community examples/tutorials are still Phaser 3 — verify API calls against v4 docs

---

## Colyseus 0.17.8

### Packages
| Package | Version | Purpose |
|---------|---------|---------|
| `colyseus` | 0.17.8 | Server framework |
| `colyseus.js` | 0.16.22 | Client SDK (version lags server — normal) |
| `@colyseus/ws-transport` | 0.17.9 | WebSocket transport |
| `@colyseus/redis-driver` | 0.17.6 | Multi-process room discovery for scaling |
| `@colyseus/bun-websockets` | latest | Bun-native WebSocket transport |

### Bun Support
- Officially supported since Colyseus 0.15.8
- Dedicated `@colyseus/bun-websockets` transport package
- Create new project: `bun create colyseus-app@latest`

### Critical Bug Fix
Pin `@colyseus/core@^0.17.35` — fixes a Bun-specific issue where CJS and ESM modules could be dual-loaded, causing "seat reservation" errors. The PRD already specifies this pin.

### Transport Options
1. **WebSocket (default)** — `websockets/ws` library, auto-configured
2. **uWebSockets.js** — better performance, recommended for production (10x Socket.IO, 8.5x Fastify)
3. **Bun WebSockets** — dedicated Bun transport layer

---

## Vite 8.0.0

### Major Change: Rolldown
Vite 8 replaces both esbuild (dev) and Rollup (prod) with **Rolldown** — a unified Rust-based bundler.

### Breaking Changes
- `build.rollupOptions` → `build.rolldownOptions` (deprecated, will be removed)
- `worker.rollupOptions` → `worker.rolldownOptions`
- `optimizeDeps.esbuildOptions` → `optimizeDeps.rolldownOptions` (auto-converted but deprecated)
- `rollupOptions.output.manualChunks` → `rolldownOptions.output.codeSplitting`
- Node.js 20.19+ or 22.12+ required

### Useful Features
- Built-in tsconfig paths: `resolve.tsconfigPaths: true` — no need for `vite-tsconfig-paths` plugin
- Vite Devtools for debugging

---

## TypeScript 5.9.3

Latest stable. No compatibility issues with Phaser 4 RC6, Colyseus 0.17, or Vite 8.

---

## PRNG (Mulberry32)

Implementing from scratch (~10 lines). Advantages over using a package:
- Zero dependencies in shared package
- Full control over the algorithm
- Guarantees identical output on client and server (critical for deterministic track generation)
- Algorithm is simple and well-understood

```typescript
export function mulberry32(seed: number): () => number {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
```

---

## Pixel Art Generation

### PixelLab API (Primary — Character Sprites & Tilesets)
- Purpose-built for indie game devs — generates true pixel art (not "pixel art style")
- Text-prompt generation: describe what you want, get pixel art back
- Character sprites in 4/8 directional views with animations (walk, run, jump, attack)
- Tileset generation with style consistency via reference images
- Exports: Wang tileset, dual-grid, 3x3 tileset formats
- Integration: REST API, MCP Server (github.com/pixellab-code/pixellab-mcp), Aseprite plugin
- Website: pixellab.ai/pixellab-api

### Wave Function Collapse (Tilemap Layout)
- npm: `wavefunctioncollapse` (JS port of github.com/mxgmn/WaveFunctionCollapse)
- Generates tile layouts from constraint rules — tiles must have compatible neighbors
- Feed it a tileset + adjacency rules, get infinite valid map variations
- Integrates with shared package for deterministic seeded generation

### Procedural Sprite Generators (Simple/Backup)
- `pixel-sprite-generator-nodejs` — generates 2D creatures from masks, mirroring, randomization
- `pixel-art-gen` — generates from pattern strings
- Viable for: item pickups, particles, minor decorations. Too basic for main character/tileset art.

### Stable Diffusion + Pixel Art LoRAs (Style References)
- Models: `nerijs/pixel-art-xl`, `artificialguybr/pixelartredmond-1-5v` on Hugging Face
- API: StableDiffusionAPI.com, Hyperbolic.xyz
- Generates "pixel art style" — useful for concept art / style references, not production sprites
- Not true pixel-perfect output — needs manual cleanup

### Three.js Assessment
- Not applicable — PixelDash is 2D (Phaser 4), not 3D
- Three.js pixel art techniques (low-res render targets, vertex snapping, pixelation shaders) solve a different problem: making 3D scenes look like pixel art
- Phaser 4's renderer handles pixel-perfect 2D rendering natively

### Recommended Pipeline
1. Create 3-5 reference sprites manually or commission them
2. Feed references to PixelLab API for consistent generation of all character animation states (14 states per PRD §13.2)
3. Generate tileset base via PixelLab, then use WFC for procedural map layout
4. Use mulberry32 PRNG to seed WFC for deterministic client/server match
5. Export all assets as sprite sheets, load via Phaser 4's standard asset pipeline
