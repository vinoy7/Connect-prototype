<script>
  // muload rag-retrieve — Svelte port of the licensed registry source
  // (@muload/rag-retrieve + @muload/grid-coords + @muload/loaders-base).
  // The registry ships React .tsx; markup, keyframes, delay formula and the
  // grid-coords seed below are muload's verbatim. "Ring scan": the outer ring
  // sweeps by angle, the mid ring fires pseudo-randomly, the centre lands last.
  // ponytail: only `label` is a prop — dot size/gap/speed/colour stay CSS vars
  // on the root, override with a style attr at the call site if a second
  // variant is ever needed.
  let { label = 'Loading' } = $props();

  const SEED = 0x9e3779b1;

  function pseudoRandom(seed) {
    let t = (seed + SEED) >>> 0;
    t = Math.imul(t ^ (t >>> 16), 2246822507);
    t = Math.imul(t ^ (t >>> 13), 3266489909);
    t ^= t >>> 16;
    return (t >>> 0) / 0xffffffff;
  }

  // grid-coords buildCoords(SIZE), reduced to the two fields rag-retrieve reads.
  // SIZE drives both the delay array and the CSS column count — do not hardcode
  // the grid width anywhere else.
  // ponytail: muload only ships coords5, and their delay formula hardcodes
  // dist 2 / 1 / 0. Keying off CENTER (which is also the max Chebyshev distance)
  // generalises to any size and is byte-identical at SIZE 5. Even sizes have no
  // centre dot, so the dist-0 branch is simply unused there.
  const SIZE = 5;
  const CENTER = (SIZE - 1) / 2;
  const delays = Array.from({ length: SIZE * SIZE }, (_, i) => {
    const dx = (i % SIZE) - CENTER;
    const dy = Math.floor(i / SIZE) - CENTER;
    const dist = Math.max(Math.abs(dx), Math.abs(dy));
    const angle = ((Math.atan2(dy, dx) + Math.PI * 2.5) % (Math.PI * 2)) / (Math.PI * 2);
    // muload's per-ring delay formula: outer ring sweeps by angle, inner rings
    // fire pseudo-randomly, the centre (odd sizes only) lands last.
    if (dist === CENTER) return angle * 1600;
    if (dist === 0) return 2600;
    return 1700 + pseudoRandom(i) * 800;
  });
</script>

<div role="status" aria-label={label}>
  <div
    class="loader rag-retrieve"
    style="--grid-size: {SIZE}; --speed: 1.25; --color-dot: #8b3deb;"
  >
    {#each delays as d}
      <span class="dot" style="--d: {d};"></span>
    {/each}
  </div>
</div>

<style>
  /* loaders-base grid.css, trimmed to what a 5×5 loader uses */
  .loader {
    --grid-size: 5;
    --dot-size: 4px;
    --dot-gap: 3px;
    --dim: 0.16;

    display: grid;
    grid-template-columns: repeat(var(--grid-size), var(--dot-size));
    gap: var(--dot-gap);
    width: max-content;
  }

  .loader .dot {
    width: var(--dot-size);
    height: var(--dot-size);
    border-radius: 50%;
    background: var(--color-dot, #fff);
    opacity: var(--dim);
    transform: translateZ(0) scale(1);
    will-change: transform, opacity;
  }

  /* rag-retrieve.module.css */
  @keyframes rag-retrieve {
    0%,
    100% {
      opacity: 0.12;
      transform: translateZ(0) scale(1);
    }
    6% {
      opacity: 1;
      transform: translateZ(0) scale(1.2);
    }
    16% {
      opacity: 0.12;
      transform: translateZ(0) scale(1);
    }
  }

  .rag-retrieve .dot {
    animation: rag-retrieve calc(3s / var(--speed, 1)) cubic-bezier(0.45, 0.05, 0.55, 0.95)
      infinite;
    animation-delay: calc(var(--d, 0) * 1ms / var(--speed, 1));
  }

  /* loaders-base reduced-motion.css */
  @media (prefers-reduced-motion: reduce) {
    @keyframes loader-rm-pulse {
      0%,
      100% {
        opacity: 0.4;
      }
      50% {
        opacity: 1;
      }
    }

    .loader {
      animation: loader-rm-pulse 2s ease-in-out infinite;
    }

    .loader .dot {
      animation: none !important;
      opacity: 0.85 !important;
      transform: translateZ(0) !important;
    }
  }
</style>
