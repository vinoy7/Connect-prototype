<script>
  // Variation 5 · Reorder first: start from past orders, then the full list with last-ordered hints.
  import Icon from '../Icon.svelte'; import Amt from '../Amt.svelte';
  import ItemList from './ItemList.svelte'; import Summary from './Summary.svelte';
  import { plural, fmtDate, item, orderTotal } from '../../data.js'; import { orders } from '../../orders.svelte.js';
  let { w, cart, oncreate } = $props();
  let past = $derived(orders[w.id].filter((o) => o.status !== 'Declined').slice(0, 3));
  let rd;
  const names = (o) => { const n = o.lines.map((l) => item(w, l.sku).name); return n.slice(0, 2).join(', ') + (n.length > 2 ? ` and ${n.length - 2} more` : ''); };
</script>
<div class="page stack">
<div class="rf stack">
  <section class="stack" style="gap:12px">
    <h3 class="h16">Reorder from past orders</h3>
    {#if past.length}
      <div class="past">
        {#each past as o (o.no)}
          <div class="card po stack">
            <div class="row between"><span class="m">{o.no}</span><span class="small muted">{fmtDate(o.placed)}</span></div>
            <span class="sub grow">{names(o)}</span>
            <div class="row between"><Amt v={orderTotal(w, o)} weight={450} /><button class="btn ghost" onclick={() => o.lines.forEach((l) => cart.add(l.sku, l.qty))}>Add these items</button></div>
          </div>
        {/each}
      </div>
    {:else}<p class="muted">No past orders yet. Pick items below.</p>{/if}
  </section>
  <section class="stack" style="gap:12px">
    <h3 class="h16">All items</h3>
    <ItemList {w} {cart} search hint />
  </section>
</div>
<footer class="row between">
  <span class="sub">{plural(cart.lines.length, 'item')} · <Amt v={cart.total} weight={450} /></span>
  <button class="btn" disabled={!cart.lines.length} onclick={() => rd.showModal()}>Review order</button>
</footer>
</div>
<dialog bind:this={rd} class="rv">
  <div class="stack" style="gap:16px">
    <div class="row between"><span class="h20">Review order</span><button class="ibtn" aria-label="Close" onclick={() => rd.close()}><Icon name="x" size={20} /></button></div>
    <Summary {w} {cart} {oncreate} />
  </div>
</dialog>
<style>
  .page { min-height: 100%; }
  .rf { flex: 1; width: 100%; gap: 32px; padding: 24px 24px 32px; max-width: 960px; margin: 0 auto; }
  .past { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .po { padding: 16px; gap: 12px; }
  footer { position: sticky; bottom: 0; height: 72px; padding: 0 24px; border-top: 1px solid var(--line); background: var(--white); }
  .rv { width: 480px; max-height: 85vh; padding: 20px 24px; border-radius: 16px; }
</style>
