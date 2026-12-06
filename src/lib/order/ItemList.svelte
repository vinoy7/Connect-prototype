<script>
  import Thumb from '../Thumb.svelte'; import Amt from '../Amt.svelte'; import Qty from './Qty.svelte';
  import { packLabel, plural } from '../../data.js'; import { lastQty } from '../../orders.svelte.js';
  let { w, cart, search = false, hint = false } = $props();
  let q = $state('');
  let shown = $derived(w.catalog.filter((i) => (i.name + ' ' + i.sku).toLowerCase().includes(q.trim().toLowerCase())));
</script>
<div class="stack" style="gap:12px">
  {#if search}<input class="input" type="search" placeholder="Search by item name or SKU" aria-label="Search items" bind:value={q} />{/if}
  <div class="card list">
    {#each shown as i (i.sku)}
      {@const last = hint && lastQty(w, i.sku)}
      <div class="it row">
        <Thumb sku={i.sku} size={48} />
        <div class="grow stack" style="gap:2px">
          <span class="iname">{i.name}</span>
          <span class="imeta">{packLabel(i)}</span>
          {#if last}<span class="small sub">Last ordered: {plural(last, 'pack')}</span>{/if}
        </div>
        <span class="price stack"><Amt v={i.price} /><span class="small muted">per pack</span></span>
        <Qty {cart} sku={i.sku} label={i.name} />
      </div>
    {:else}
      <p class="muted empty">No items match "{q}".</p>
    {/each}
  </div>
</div>
<style>
  .list { overflow: hidden; }
  .it { gap: 16px; padding: 12px 16px; border-top: 1px solid var(--line); }
  .it:first-child { border-top: 0; }
  .price { width: 120px; flex-shrink: 0; }
  .empty { padding: 24px; text-align: center; }
</style>
