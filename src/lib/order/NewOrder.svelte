<script>
  // Full-screen create-order flow. Header follows Figma Fuse360 node 4479:101967. Variation picker is prototype-only.
  import V1 from './V1Table.svelte'; import V2 from './V2Shop.svelte'; import V3 from './V3Sheet.svelte'; import V4 from './V4Steps.svelte'; import V5 from './V5Reorder.svelte';
  import { createCart } from '../../orders.svelte.js';
  let { w, oncreate, onclose } = $props();
  const cart = createCart(w);
  const VARS = [['1', 'Order table', V1], ['2', 'Shop and cart', V2], ['3', 'Order sheet', V3], ['4', 'Guided steps', V4], ['5', 'Reorder first', V5]];
  let v = $state(localStorage.getItem('orderVariation') || '1');
  $effect(() => localStorage.setItem('orderVariation', v));
  let View = $derived(VARS.find((x) => x[0] === v)[2]);
  let d, cd;
  $effect(() => d.showModal());
  const tryClose = () => (cart.lines.length ? cd.showModal() : d.close());
  // Credit-limit toast: shows each time the order crosses over the limit, hides when back under or closed.
  let toast = $state(false);
  let wasOver = false;
  $effect(() => { const o = cart.over; if (o && !wasOver) toast = true; if (!o) toast = false; wasOver = o; });
</script>
<dialog bind:this={d} class="full" {onclose} oncancel={(e) => { e.preventDefault(); tryClose(); }}>
  <div class="wrap stack">
    <header class="top row between">
      <img src="./logo-fuse360.svg" width="118" height="32" alt="fuse360" />
      <button class="help"><img src="figma/help.svg" width="20" height="20" alt="" />Help</button>
    </header>
    <div class="sub row between">
      <h2 class="title">Create order for delivery <span class="muted">· {w.name}</span></h2>
      <div class="row" style="gap:12px">
        <select class="input" aria-label="Layout variation" bind:value={v}>
          {#each VARS as [k, l]}<option value={k}>Variation {k} · {l}</option>{/each}
        </select>
        <button class="x" aria-label="Close" onclick={tryClose}><img src="figma/close.svg" width="24" height="24" alt="" /></button>
      </div>
    </div>
    <div class="body"><View {w} {cart} oncreate={() => oncreate(cart)} /></div>
  </div>
  {#if toast}
    <div class="toast row" role="alert">
      <span class="ic"><img src="figma/toast-error.svg" width="20" height="20" alt="" /></span>
      <p class="grow">Order total exceeds your available credit limit. Reduce the quantity to continue.</p>
      <button class="x" aria-label="Dismiss" onclick={() => (toast = false)}><img src="figma/toast-close.svg" width="24" height="24" alt="" /></button>
    </div>
  {/if}
  <dialog bind:this={cd} class="confirm">
    <div class="stack" style="gap:8px">
      <h3 class="h16">Discard this order?</h3>
      <p class="sub-t">The {cart.lines.length} items you added will be removed.</p>
    </div>
    <div class="row" style="justify-content:flex-end;gap:12px;margin-top:24px">
      <button class="btn ghost" onclick={() => cd.close()}>Keep editing</button>
      <button class="btn danger" onclick={() => { cd.close(); d.close(); }}>Discard</button>
    </div>
  </dialog>
</dialog>
<style>
  .full { width: 100vw; height: 100dvh; max-width: none; max-height: none; margin: 0; background: var(--bg); }
  .wrap { height: 100%; }
  .top { height: 64px; padding: 16px 19px; background: var(--white); box-shadow: 0 1px 1.5px rgb(0 0 0 / 0.06); flex-shrink: 0; position: relative; z-index: 1; }
  .help { display: inline-flex; align-items: center; gap: 8px; padding: 4px 6px; border: 0; border-radius: 8px; background: none; color: var(--purple); font-size: 16px; line-height: 24px; font-weight: 450; }
  .help:hover { background: var(--p-tint); }
  .sub { padding: 16px 19px; border-bottom: 1px solid var(--line); background: var(--bg); flex-shrink: 0; }
  .title { font-size: 20px; line-height: 28px; font-weight: 400; letter-spacing: -0.02em; }
  .title .muted { font-size: 16px; }
  select { min-width: 240px; }
  .x { display: grid; place-items: center; padding: 2px; border: 0; border-radius: 6px; background: none; }
  .x:hover { background: var(--surf); }
  .body { flex: 1; min-height: 0; overflow: auto; }
  .toast { position: fixed; top: 76px; left: 50%; transform: translateX(-50%); width: 400px; gap: 12px; align-items: flex-start; padding: 12px; border-radius: 12px; background: var(--white); box-shadow: 0 2px 4px rgb(0 0 0 / 0.04), 0 0 10px rgb(0 0 0 / 0.08); z-index: 5; animation: drop 0.25s cubic-bezier(0.16, 1, 0.3, 1); }
  .toast p { font-weight: 450; }
  .ic { width: 32px; height: 32px; border-radius: 50%; background: #fee2e0; display: grid; place-items: center; flex-shrink: 0; }
  @keyframes drop { from { opacity: 0; transform: translate(-50%, -12px); } }
  @media (prefers-reduced-motion: reduce) { .toast { animation: none; } }
  .confirm { width: 400px; padding: 24px; border-radius: 16px; }
  .sub-t { color: var(--sub); }
</style>
