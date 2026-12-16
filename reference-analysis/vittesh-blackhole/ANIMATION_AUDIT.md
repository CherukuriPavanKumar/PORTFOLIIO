# Animation Audit: `vittesh.com` Black-Hole Hero Visual

**Target URL:** `https://vittesh.com/`  
**Scope:** Upper hero singularity stage (`.desk-stage-wrap > .desk-stage` and its nested layers) only.  
**Audit Method:** Live browser DOM/WebGL inspection and viewport screenshots via Chrome DevTools (`1440×900`, `1366×768`, `768×1024`, `390×844`, plus `prefers-reduced-motion: reduce`), combined with inspection of served HTML, CSS, and Next.js/Turbopack JavaScript chunks.

---

## 1. Actual Rendering Technology

Directly observed in the live DOM and served bundles:

- **Primary engine:** **WebGL2** via **Three.js `r185`** (`canvas.bh-canvas[data-engine="three.js r185"]`) with a multi-pass `EffectComposer` post-processing pipeline (`RenderPass` -> `UnrealBloomPass` -> star-scene overlay `Pass` -> custom gravitational-lensing `ShaderPass` -> optional text-warp/shooting-star overlay `Pass`).
- **Custom GLSL Shaders (on Three.js `ShaderMaterial` / `ShaderPass`):**
  - Event horizon shadow core (`SphereGeometry`, `MeshBasicMaterial({ color: 0, depthWrite: true })`).
  - Fresnel photon halo (`SphereGeometry` at `1.05×` core radius, `BackSide`, `AdditiveBlending`, pulsed Fresnel rim shader).
  - Accretion disk (`RingGeometry`, `DoubleSide`, `AdditiveBlending`, 2-octave 3D simplex noise `snoise` with logarithmic spiral shear and 5-stop color ramp).
  - Background starfield (`THREE.Points` with Gaussian point-sprite shader and per-star trigonometric flicker).
  - Full-screen gravitational lensing + chromatic aberration (`ShaderPass` computing radial `lensingStrength / (dist² + 0.003)` displacement and R/G/B offset sampling).
- **Auxiliary Canvas 2D & SVG Layers (composited in `.desk-stage`):**
  - **Ambient backdrop blur canvas (`canvas.desk-stage-content-blur`):** Canvas 2D at `0.25×` stage dimensions, styled with `filter: blur(28px)`, copying `.bh-canvas` via `createImageBitmap(..., { resizeQuality: "low" })` throttled to ~30 fps (`33 ms`).
  - **Comet / shooting-star overlay (`canvas.desk-stage-comet`):** Full-stage Canvas 2D (`mix-blend-mode: screen`, `z-index: 5`) drawing gravitationally deflected quadratic-Bézier meteors with orbital spin deflection (`2.2 * r` influence radius, absorption inside event horizon).
  - **Edge feathering mask (`svg.desk-stage-feather`):** SVG `<mask>` using `<filter id="desk-feather-f">` (`feGaussianBlur` -> `feTurbulence` low-frequency wobble -> `feDisplacementMap` -> `feTurbulence` high-frequency film grain -> `feDisplacementMap`) punching a soft organic rounded-rectangle aperture through a full-stage veil (`fill: var(--desk-bg)`).
- **Reduced-motion / non-WebGL fallback (`div.desk-stage-fallback`):** Pure CSS dual radial gradient over `#000` (`radial-gradient(45% 38%, #6f98c047, #0000 68%), radial-gradient(28% 24% at 50% 52%, #b8895c33, #0000 62%), #000`).

---

## 2. DOM and Component Structure

Observed live hierarchy inside `<section class="desk-hero">`:

```html
<div class="desk-stage-wrap desk-frame">
  <div class="desk-stage" data-shown="true">
    <!-- Present when prefers-reduced-motion: reduce or before WebGL mounts -->
    <!-- <div class="desk-stage-fallback" aria-hidden="true"></div> -->

    <section
      class="bh-hero is-intro is-copy-in is-intro-done"
      aria-label="Interactive singularity. Drag to move, click to change color."
    >
      <canvas class="desk-stage-content-blur" aria-hidden="true" width="187" height="79"></canvas>
      <div class="bh-mount is-ready" aria-hidden="true" role="presentation">
        <canvas class="bh-canvas" aria-hidden="true" data-engine="three.js r185" width="748" height="316"></canvas>
      </div>
    </section>

    <canvas class="desk-stage-comet" aria-hidden="true" width="752" height="320"></canvas>

    <svg class="desk-stage-feather" aria-hidden="true" focusable="false">
      <defs>
        <filter id="desk-feather-f" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="soft" />
          <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="7" result="wobble" />
          <feDisplacementMap in="soft" in2="wobble" scale="14" xChannelSelector="R" yChannelSelector="G" result="wavy" />
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" result="grain" />
          <feDisplacementMap in="wavy" in2="grain" scale="18" xChannelSelector="R" yChannelSelector="B" />
        </filter>
        <path id="desk-feather-shape" d="M125.76 53H626.24..." />
        <mask id="desk-feather-m" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect width="100%" height="100%" fill="#fff" />
          <use href="#desk-feather-shape" fill="#000" filter="url(#desk-feather-f)" />
        </mask>
      </defs>
      <rect class="desk-stage-feather-veil" width="100%" height="100%" mask="url(#desk-feather-m)" />
    </svg>
  </div>
</div>

<!-- Appended dynamically to .v2-root / document.body when interactive -->
<div class="bh-grab" aria-label="Hold and drag singularity" role="presentation"></div>
```

Layer `z-index` stack inside `.desk-stage`:
- `0`: `.desk-stage-content-blur` (`position: absolute; inset: 0; filter: blur(28px); pointer-events: none`)
- `1`: `.bh-hero` (`inset: 2px; background: #000`) -> `.bh-mount` (CSS rectangular edge alpha mask `44px`) -> `.bh-canvas`
- `5`: `.desk-stage-comet` (`inset: 0; mix-blend-mode: screen; pointer-events: none`)
- `6`: `.desk-stage-feather` (`inset: 0; pointer-events: none; transform: translateZ(0)`)

---

## 3. Relevant JavaScript Bundles & Stylesheets

Directly observed network resources loaded by `https://vittesh.com/`:

| Resource Path | Size (bytes) | Role in Black-Hole Visual |
|---|---|---|
| `/_next/static/chunks/5febd3f5a274537f.js` | 86,001 | `DeskStage` (`DeskHome` hero wrapper), SVG feather mask math, `0.25x` blur canvas loop, comet canvas loop, `desk` preset overrides, lazy chunk trigger (`requestIdleCallback`). |
| `/_next/static/chunks/0283ad14d45f38ab.js` | — | `DEFAULT_SINGULARITY_PARAMS`, `SINGULARITY_COLOR_SETS` (3 palettes), `useSingularityColorClick` hook, `BlackHoleLazy` `next/dynamic({ ssr: false })` boundary. |
| `/_next/static/chunks/7b0b8dca75a5b8d7.js` | 3,198 | Dynamically imported shooting-star trajectory / lensing math module (`spawnShootingStar`, `drawShootingStars`, `retargetShootingStars`, `nextShootingStarDelay`). |
| `/_next/static/chunks/a19d1d7c4a05e987.js` | 538,076 | Bundled Three.js `r185` core + `OrbitControls` + `EffectComposer` + `RenderPass` + `UnrealBloomPass` + `ShaderPass`. |
| `/_next/static/chunks/02f881ae45deb035.js` | 78,668 | Core WebGL2 black-hole scene (`BlackHole`), all 5 GLSL shader pairs, geometry builders, intro curve, pointer drag/spring physics, `IntersectionObserver` & `visibilitychange` loop control, disposal. |
| `/_next/static/chunks/367940a2d49d15f9.css` | 52,099 | `.desk-stage*`, `--desk-bg` (`#f9f9f7`), `--desk-stage-ratio`, `.desk-stage-feather*`, `.desk-stage-comet`, `.desk-stage-fallback`, responsive rules. |
| `/_next/static/chunks/6a0412e5837feb59.css` | 18,253 | `.bh-hero`, `.bh-grab`, `.bh-drag-hint`, reduced-motion overrides. |

Unrelated site resources (portrait image, blog/work thumbnails, Clarity analytics, fonts) do not participate in the black-hole canvas rendering.

---

## 4. Asset Inventory

- **External bitmap/video/3D assets used by black hole:** **None.** Every visual element in the black-hole stage is generated procedurally in GPU shaders, 2D canvas, and SVG filter primitives.
- **Shaders & procedural textures:**
  - Procedural 3D simplex noise (`snoise`) inside the accretion disk fragment shader (`ei`).
  - Procedural `THREE.Points` starfield buffer (9,000 stars in `lab` desktop mode, 1,800 when `max-width: 768px` or coarse pointer).
  - Three color-palette presets (`SINGULARITY_COLOR_SETS`):
    1. **Cool Ice-Blue & Ember (default):** `colorHot: #c5d4e8`, `colorMid: #6f98c0`, `colorAccent: #4a7aab`, `colorEmber: #b8895c`, `colorOuter: #080e18`
    2. **Infrared Crimson:** `colorHot: #ffe4d4`, `colorMid: #d4785c`, `colorAccent: #b84a38`, `colorEmber: #6a8294`, `colorOuter: #120805`
    3. **Solar Gold:** `colorHot: #fff1d2`, `colorMid: #d4a04a`, `colorAccent: #b07828`, `colorEmber: #6e7390`, `colorOuter: #100c06`

---

## 5. Animation Behaviour and Timing

1. **Lazy Mount & Reveal:**
   - Waits for `document.readyState === "complete"` + `requestIdleCallback(..., { timeout: 1200 })` (or `200 ms` timeout) before loading Three.js chunks.
   - CSS `.desk-stage` reveals smoothly from `opacity: 0; transform: scale(1.035)` -> `opacity: 1; transform: none` (`1.1s` opacity, `1.8s` transform with `cubic-bezier(0.215, 0.61, 0.355, 1)`) once `.bh-mount.is-ready` is observed (fallback timeout `2500 ms`).
2. **Entrance Sequence (`playIntro: true`, `mode: "lab"`):**
   - Starts after a `80 ms` initial wait; core scales linearly/cubic-out over **`3800 ms`** from `1.12 * 2.35` (`~2.632` desktop, `1.2 * scale` mobile) down to target scale (`1.12` desktop, scaled proportionally by aspect ratio on narrow viewports) while `lensingStrength` ramps from `0.35×` to `1.0×` of `0.12`.
3. **Idle Animation Loop (`requestAnimationFrame`):**
   - **Accretion disk flow:** `uTime = elapsedSeconds * timeScale` (`timeScale = 0.28`, `flowSpeed = 0.035`, `noiseScale = 2.5`, `diskDensity = 2.2`). Outer rings shear more slowly than inner rings (`flow = uTime * uFlowSpeed * (2.0 / (vRadius * 0.3 + 1.0))`) with logarithmic spiral distortion (`vAngle * 3.0 - (1.0 / (normalizedRadius + 0.1)) * 2.0`).
   - **Disk orientation (`desk` overrides):** `diskTiltDeg = -100°` (nearly edge-on), `diskBankDeg = -8°`, `disk.rotation.z = 108°`, viewed from camera `(-0.26, 2.0, 16.5)` with `12°` camera `up` roll (`[sin 12°, cos 12°, 0]`), producing a slight counter-clockwise diagonal slant (~10–12°).
   - **Event horizon Fresnel pulse:** `sin(uTime * 2.5) * 0.15 + 0.85` on `pow(1.0 - abs(dot(N, V)), 2.5)`.
   - **Starfield drift & twinkle:** Slow global rotation (`2π / 240 s` around Y, `0.1×` around X); 34% of stars pulse gently (`0.4–1.0 rad/s`).
   - **Comet / shooting star:** First comet spawns after `3500 ms`, subsequent comets every `6–13 s` (`6000 + 7000 * random`), curved around the event horizon radius and fading out at horizon capture.
4. **Interactions:**
   - **Click / Tap (drag distance ≤ 6 px):** Cycles through `SINGULARITY_COLOR_SETS` (`0 -> 1 -> 2 -> 0`), verified live via `window.__bhWarp().holeGlowColor` changing from `96b0ce` to `ce9a89` and observed visually in screenshot.
   - **Hold & Drag:** Dragging inside `.bh-grab` moves the singularity core smoothly in camera-orthogonal plane (`clamp distance <= 24`), dynamically updating `holePos0` and boosting `lensingStrength` toward `min(0.22, 0.12 + 0.03)`; releasing springs back to `home` over `1600 ms` with cubic easing (`ek`) + release momentum overshoot (`clampLength(0, 9) * 0.12`).

---

## 6. Visual Measurements

Observed directly at `1440×900`, `1366×768`, `768×1024`, and `390×844`:

| Property | `1440×900` | `1366×768` | `768×1024` | `390×844` (page min-w 500) |
|---|---|---|---|---|
| `.desk-stage` rect (`W × H`) | `752 × 320` px | `753.56 × 320.66` px | `768 × 720` px | `500 × 531.91` px |
| Stage aspect ratio | `2.35 : 1` | `2.35 : 1` | `1.07 : 1` | `0.94 : 1` |
| `.bh-hero` / `.bh-canvas` size | `748 × 316` px | `748 × 316` px | `764 × 716` px | `496 × 528` px |
| `.desk-stage-content-blur` | `187 × 79` px | `187 × 79` px | `191 × 179` px | `124 × 132` px |
| Singularity center `(x, y)` | `(720, 328.61)` px | Centered in stage | `(384, 438.28)` px | `(250, 348.27)` px |
| `.bh-grab` diameter (`2 × radius`) | `134.39` px (`r ≈ 67.2`) | `134.39` px | `195.31` px (`r ≈ 97.6`) | `156.63` px (`r ≈ 78.3`) |
| Feather blur `stdDeviation` | `14` | `14` | `10` | `10` |
| Feather `wobble` / `grain` scale | `14` / `18` | `14` / `18` | `10` / `14` | `10` / `14` |
| `--desk-bg` (veil fill) | `#f9f9f7` | `#f9f9f7` | `#f9f9f7` | `#f9f9f7` |
| Core stage canvas background | `#000000` | `#000000` | `#000000` | `#000000` |

Other observed proportions from shader/scene geometry (`scale = 1.12`):
- **Event horizon sphere radius:** `1.3 * scale` (`1.456` world units; visually ~`67 px` radius -> `~134 px` diameter on `748×316` stage, roughly `42%` of stage height on desktop).
- **Fresnel photon sphere radius:** `1.05 * eventHorizon` (`1.365` base).
- **Accretion disk radii:** Inner `1.3 * 1 + 0.16 = 1.46` -> Outer `8.0` world units (at `fov = 48°`, `z = 16.5`, disk outer diameter spans almost the full `~600–650 px` horizontal light-streak envelope inside the `748 px` stage).
- **Gravitational lensing radius:** `0.30` normalized height (`0.25` when `window.innerWidth <= 640`).

---

## 7. Responsive Behaviour

Observed CSS rules and JS logic:
- **Breakpoint `>= 769px` (Desktop):**
  - `--desk-stage-ratio: 2.35`, `--desk-stage-max-h: min(60svh, 34rem, calc(100svh - 12.75rem))`, `width: min(100%, calc(var(--desk-stage-max-h) * 2.35))`, `--desk-window-inset: 40px`.
  - Desktop feather filter: `blur: 14`, `wobble: 14`, `grain: 18`.
  - Antialias `true`, bloom resolution `0.75×`, max DPR `1.75` (auto-downshifts to `1.5` if 90-frame average frame time `> 18 ms`).
- **Breakpoint `<= 768px` (Tablet / Mobile) or `(pointer: coarse)`:**
  - `--desk-stage-ratio: 0.94`, `--desk-window-inset: 26px`, squircle height `min(calc(100cqw / 0.94), calc(100dvh - 19rem))`.
  - Clip-path `inset(calc(var(--desk-window-inset) * 0.55) round 1.75rem)` on `.bh-hero`.
  - Mobile feather filter: `blur: 10`, `wobble: 10`, `grain: 14`.
  - `antialias: false`, star count drops from `9000` to `1800`, max DPR `1.25`, `lensingRadius` narrows from `0.30` -> `0.25` (`<= 640px`), scale factor adapts cleanly via `min(1, width / 0.94 / height)`.

---

## 8. Performance Characteristics

Observed in `02f881ae45deb035.js` & `5febd3f5a274537f.js`:
- **GPU Rendering:** All heavy passes run on GPU via WebGL2 (`powerPreference: "high-performance"`, `stencil: false`, WebGL2 shader pre-compile warm-up).
- **Adaptive DPR & Thermal Throttling:** DPR capped (`1.25` mobile / `1.75` desktop) and monitors first 90 post-intro frames; if average frame time exceeds `18 ms`, drops DPR cap from `1.75` -> `1.5` (or `1.25`).
- **Off-screen & Background Pausing:**
  - Main WebGL loop uses `IntersectionObserver({ rootMargin: "200px", threshold: 0 })` and `document.addEventListener("visibilitychange")` to stop `requestAnimationFrame` when invisible or hidden.
  - Blur backdrop canvas (`desk-stage-content-blur`) also has its own `IntersectionObserver` and caps updates to `30 fps`.
- **Reduced Motion:** `window.matchMedia("(prefers-reduced-motion: reduce)")` disables WebGL mounting in `DeskStage` (`o = false`), rendering `.desk-stage-fallback` with `.desk-stage-feather` overlay.
- **No mobile-specific static image fallback:** Mobile still renders live WebGL2 with reduced star count (`1800`), disabled MSAA, and lower DPR cap (`1.25`).

---

## 9. Implementation Recommendation

- **Approach:** Build a self-contained `"use client"` component (`components/black-hole-hero-visual.tsx`) using **direct native WebGL2** (zero external npm packages like `three`, keeping `package.json` clean and bundle size minimal!) OR multi-pass WebGL2 framebuffers implementing the exact mathematical model observed above:
  1. **WebGL2 Ping-Pong Framebuffer Pipeline (exact visual equivalence without Three.js bloat):**
     - **Pass 1 (3D Perspective Scene -> Offscreen RGBA16F/RGBA8 FBO):** Renders the 3D starfield (`THREE.Points`-equivalent Gaussian sprites), Fresnel photon sphere halo, pitch-black depth-occluded event horizon sphere (`1.3×`), and `RingGeometry`-equivalent high-resolution accretion disk (`-100°` tilt, `-8°` bank, `108°` roll, 2-octave `snoise` spiral flow + 5-stop color palette) with exact camera projection (`fov 48°`, `12°` roll).
     - **Pass 2 (Separable Kawase / Dual-Filter Bloom + Gravitational Lensing & Chromatic Aberration -> Canvas):** Applies screen-space radial gravitational lensing (`lensingStrength / (dist² + 0.003)`), R/G/B chromatic split, ACES filmic tone mapping (`exposure ~1.2`), and soft cinematic bloom matching `UnrealBloomPass` (`strength 0.9`, `radius 0.8`, `threshold 0.7`) so the curved Einstein-ring arcs above/below the black core and the glowing horizontal streaks match `vittesh.com` closely.
  2. **Composited Auxiliary Layers:**
     - Theme-aware SVG feather mask (`fill: var(--background)`) with the exact `feGaussianBlur` + `feTurbulence` wobble + grain displacement pipeline (adaptive light/dark background fill so the feathered rectangle melts naturally into `jdhruv.dev`'s `#ffffff` light and `#060607` dark page surface).
     - Periodic Canvas 2D gravitationally-lensed shooting star / comet streak overlay (`mix-blend-mode: screen`).
     - Soft radial backdrop glow matching the active palette.
  3. **Interactivity & Reliability:**
     - Click cycles cleanly through all 3 color palettes with smooth exponential color interpolation (`2.6/s`).
     - Hold-and-drag translates the black hole within the plane (boosting gravitational lensing while held) and springs smoothly back to center on release.
     - Full `ResizeObserver`, DPR cap (`<= 1.75` desktop / `1.25` mobile), `IntersectionObserver` + `visibilitychange` RAF pause/resume, `prefers-reduced-motion` static CSS/canvas state, `webglcontextlost` recovery & static CSS fallback when WebGL2 is unavailable, and full WebGL resource disposal on unmount.

---

## 10. Unknowns and Limitations

- **Source map absence:** Original TypeScript `.tsx`/`.glsl` source files are not served with source maps, so variable names in the bundled JS chunks were minified; however, GLSL shader source strings (`q`, `$`, `J`, `ee`, `et`, `ei`, `eo`, `er`, `ea`), CSS rules, and parameter objects (`DEFAULT_SINGULARITY_PARAMS`, `SINGULARITY_COLOR_SETS`, `DeskHome` overrides) were unminified literals observed directly in the served chunks.
- **Mobile 500px layout quirk on `vittesh.com`:** At a `390×844` viewport, `vittesh.com`'s outer layout reported `window.innerWidth === 500` because another section/element on `vittesh.com` sets a minimum horizontal extent; inside our `jdhruv.dev` clone container (`max-w-3xl`, `390px` viewport without horizontal overflow), our component will fit cleanly within the actual container width (`~374px`) while preserving the `0.94` mobile aspect ratio.
- **Theme adaptation:** `vittesh.com` (`desk-root`) enforces a light surface (`--desk-bg: #f9f9f7`) even when `.dark` is toggled. Because our portfolio supports both light (`#ffffff`) and dark (`#060607`) themes, our edge-feather veil (`fill: var(--background)`) should dynamically follow `--background` so there is no light-colored rectangle outline in dark mode.
