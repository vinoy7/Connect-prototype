<script>
  // Floating demo controls (same pattern as the Fuse Credit prototype).
  let { persona = $bindable(), onreset, onfill } = $props();
  const views = [['wh', 'WS', 'Wholesaler'], ['rt', 'RT', 'Retailer']];
</script>
<div class="demo-bar" role="region" aria-label="Demo controls">
  <span>Demo</span>
  <div class="seg" role="group" aria-label="View as">
    {#each views as [k, l, full]}<button class:on={persona === k} aria-pressed={persona === k} title={full} aria-label={full} onclick={() => (persona = k)}>{l}</button>{/each}
  </div>
  <span class="div" aria-hidden="true"></span><button onclick={onreset}>Reset demo</button>{#if persona === 'rt'}<button onclick={onfill}>Filled data</button>{/if}
</div>
<style>
  .demo-bar { position: fixed; right: 16px; bottom: 16px; z-index: 1500; display: flex; align-items: center; gap: 4px; padding: 4px; border-radius: 10px; background: #1e1e1f; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16); }
  span { padding: 0 8px; font-size: 12px; line-height: 16px; color: var(--muted); }
  .seg { display: flex; gap: 2px; }
  button { border: none; background: none; color: #fff; padding: 6px 8px; border-radius: 6px; font-size: 12px; line-height: 16px; cursor: pointer; }
  button:hover { background: #333336; }
  .seg button.on { background: var(--purple); }
  .div { width: 1px; height: 20px; padding: 0; margin: 0 4px; background: #48484b; }
</style>
