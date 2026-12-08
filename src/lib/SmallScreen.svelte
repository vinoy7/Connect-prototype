<script>
  // Viewport gate for widths under 1200px (Figma node 6968:2507), ported from F360-onboarding.
  // ponytail: pure media query; app.css hides every other #app child at the same breakpoint,
  // which also keeps them out of the tab order.
</script>

<div class="gate">
  <div class="sc">
    <img src="logo-fuse360.svg" alt="fuse360" width="127" height="36" />
    <div class="txt">
      <p>Fuse360 works best on larger screens.<br />You need a screen with resolution width of<br /><b>1200px</b> or higher</p>
      <p>If you're using a small screen, our app<br />might not work properly.</p>
    </div>
  </div>
</div>

<style>
  .gate { position: fixed; inset: 0; display: none; align-items: center; justify-content: center; background: #f9fafb; padding: 0 16px; z-index: 3000; }
  @media (max-width: 1200px) { .gate { display: flex; } }
  .sc { width: 432px; max-width: 100%; display: flex; flex-direction: column; align-items: center; gap: 32px; padding: 48px 24px; border-radius: 12px; background: var(--white); box-shadow: 0 0 6px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.02); }
  .txt { display: flex; flex-direction: column; gap: 24px; text-align: center; font-size: 16px; line-height: 24px; letter-spacing: -0.32px; color: var(--text); }
  b { font-weight: 450; }
</style>
