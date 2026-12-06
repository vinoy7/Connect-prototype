<script>
  // Order summary shared by every create-order variation.
  import Icon from '../Icon.svelte'; import Amt from '../Amt.svelte'; import Stepper from './Stepper.svelte';
  import { totals, plural, VAT } from '../../data.js';
  let { w, cart, oncreate, lines = true, editable = true, create = true } = $props();
  let over = $derived(cart.total * (1 + VAT) - totals(w).available);
</script>
<div class="sum stack">
  {#if lines}
    <h3 class="h16">Your order{#if cart.lines.length}<span class="muted"> · {plural(cart.lines.length, 'item')}, {plural(cart.packs, 'pack')}</span>{/if}</h3>
    {#each cart.lines as l (l.sku)}
      <div class="ln stack">
        <div class="stack" style="gap:2px"><span class="iname">{l.name}</span><span class="imeta">{l.size} · Pack of {l.perPack} · SR {l.price.toFixed(2)} per pack</span></div>
        <div class="row between">
          {#if editable}<Stepper value={l.qty} onset={(n) => cart.set(l.sku, n)} label={l.name} />{:else}<span class="sub">{plural(l.qty, 'pack')}</span>{/if}
          <Amt v={l.price * l.qty} weight={500} />
        </div>
      </div>
    {:else}
      <p class="empty muted">Add items from the list to start your order.</p>
    {/each}
  {/if}
  {#if editable}
    <label class="stack" style="gap:8px">
      <span class="small sub">Remarks for {w.name} (optional)</span>
      <textarea class="input" rows="3" placeholder="Delivery timing, substitutions or anything else" bind:value={cart.remarks}></textarea>
    </label>
  {:else if cart.remarks}
    <div class="stack" style="gap:4px"><span class="small muted">Remarks</span><p>{cart.remarks}</p></div>
  {/if}
  {#if over > 0}
    <div class="warn row"><Icon name="warn" color="var(--amber)" /><span>This order is <Amt v={over} /> more than your available credit with {w.name}. They may ask for payment before delivery.</span></div>
  {/if}
  <div class="stack" style="gap:4px">
    <div class="row between"><span class="m">Total</span><Amt v={cart.total} weight={500} /></div>
    <div class="row between"><span class="m">Total <span class="small muted">(incl. VAT)</span></span><Amt v={cart.total * (1 + VAT)} size={20} weight={500} /></div>
  </div>
  {#if create}<button class="btn" disabled={!cart.lines.length} onclick={oncreate}>Create order</button>{/if}
</div>
<style>
  .sum { gap: 16px; }
  .ln { gap: 8px; padding-bottom: 16px; border-bottom: 1px solid var(--line); }
  .empty { padding: 24px 0; text-align: center; border: 1px dashed var(--line2); border-radius: 8px; }
  .warn { align-items: flex-start; padding: 12px; border-radius: 8px; background: var(--a-tint); color: var(--amber); }
</style>
