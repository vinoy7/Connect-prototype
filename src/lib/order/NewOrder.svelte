<script>
  // Full-screen create-order flow. Variation picker (top right) is prototype-only.
  import Icon from '../Icon.svelte';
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
</script>
<dialog bind:this={d} class="full" {onclose} oncancel={(e) => { e.preventDefault(); tryClose(); }}>
  <div class="wrap stack">
    <header class="row between">
      <div class="stack"><h2 class="h20">Create order</h2><span class="small muted">To {w.name}</span></div>
      <div class="row" style="gap:12px">
        <select class="input" aria-label="Layout variation" bind:value={v}>
          {#each VARS as [k, l]}<option value={k}>Variation {k} · {l}</option>{/each}
        </select>
        <button class="ibtn" aria-label="Close" onclick={tryClose}><Icon name="x" size={20} /></button>
      </div>
    </header>
    <div class="body"><View {w} {cart} oncreate={() => oncreate(cart)} /></div>
  </div>
  <dialog bind:this={cd} class="confirm">
    <div class="stack" style="gap:8px">
      <h3 class="h16">Discard this order?</h3>
      <p class="sub">The {cart.lines.length} items you added will be removed.</p>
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
  header { height: 72px; padding: 0 24px; border-bottom: 1px solid var(--line); background: var(--white); flex-shrink: 0; }
  select { min-width: 240px; }
  .body { flex: 1; min-height: 0; overflow: auto; }
  .confirm { width: 400px; padding: 24px; border-radius: 16px; }
</style>
