<script>
  // Static illustration panel, ported from F360-onboarding RightPanel (Tailwind -> scoped CSS).
  // One fixed 787x768 composition scaled to cover the fluid panel; overflow crops from the top-centre.
  const W = 787;
  const H = 768;
  let panel = $state();
  let scale = $state(1);
  $effect(() => {
    if (!panel) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      scale = Math.max(width / W, height / H);
    });
    ro.observe(panel);
    return () => ro.disconnect();
  });
</script>

<div bind:this={panel} class="panel">
  <div class="art" style="width: {W}px; height: {H}px; transform: translateX(-50%) scale({scale});">
    <img src="figma/onb/bg-illustration.svg" alt="" class="fill" />
    <svg class="fill" viewBox="0 0 787 768" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="blinds" width="12" height="768" patternUnits="userSpaceOnUse"><rect x="0" width="4" height="768" fill="#180851" /></pattern>
      </defs>
      <rect x="8" width="772" height="768" fill="url(#blinds)" />
    </svg>
    <p class="tag">A one-stop solution to track your inventory, invoices, deliveries, and payments.</p>
    <div class="lip"></div>
    <div class="shot"><img src="figma/onb/product.png" alt="Fuse360 dashboard" /></div>
    <div class="vignette"></div>
  </div>
</div>

<style>
  .panel { position: absolute; right: 0; top: 0; height: 100%; width: 57.614%; overflow: hidden; background: #180851; }
  .art { position: absolute; left: 50%; top: 0; transform-origin: top; }
  .fill { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
  .tag { position: absolute; left: 112px; top: 92px; width: 432px; font-size: 26px; line-height: 36px; letter-spacing: -0.52px; font-weight: 450; color: #fff; }
  .lip { position: absolute; left: 112px; top: 267px; width: 1382px; height: 784px; border-radius: 24px; background-image: linear-gradient(161.02deg, rgb(231, 231, 231) 0%, rgba(129, 129, 129, 0) 44.4%); }
  .shot { position: absolute; left: 128px; top: 283px; width: 1366px; overflow: hidden; border-radius: 12px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 0 6px rgba(0, 0, 0, 0.06); }
  .shot img { display: block; width: 100%; }
  .vignette { position: absolute; inset: 0; pointer-events: none; box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.12); }
</style>
