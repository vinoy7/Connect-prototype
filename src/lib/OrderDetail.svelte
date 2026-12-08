<script>
  // Order details, shown inside the Catalog tab in place of the pills.
  import Icon from './Icon.svelte'; import Badge from './Badge.svelte'; import Amt from './Amt.svelte'; import Thumb from './Thumb.svelte';
  import { plural, fmtDate, item, orderTotal, orderSteps, packLabel, ORDER_BADGE } from '../data.js';
  let { w, o, onback } = $props();
  let steps = $derived(orderSteps(o));
  let total = $derived(orderTotal(w, o));
  let lines = $derived(o.lines.map((l) => ({ ...item(w, l.sku), qty: l.qty })));
</script>
<div class="row" style="gap:8px">
  <button class="ibtn" aria-label="Back to your orders" onclick={onback}><Icon name="chevL" size={20} /></button>
  <h2 class="h20">{o.no}</h2>
  <Badge kind={ORDER_BADGE[o.status]}>{o.status}</Badge>
</div>
<div class="card meta">
  <div class="kv stack"><span class="small muted">Placed on</span><span>{fmtDate(o.placed)}</span></div>
  <div class="kv stack"><span class="small muted">Items</span><span>{plural(lines.length, 'item')}, {plural(lines.reduce((s, l) => s + l.qty, 0), 'pack')}</span></div>
  <div class="kv stack"><span class="small muted">Order total (excl. VAT)</span><Amt v={total} weight={450} /></div>
  <div class="kv stack"><span class="small muted">Invoice</span>{#if o.invoice}<span class="m">{o.invoice}</span>{:else}<span class="muted">{o.status === 'Declined' ? 'Not applicable' : 'Issued on delivery'}</span>{/if}</div>
</div>
<section class="stack" style="gap:12px">
  <h3 class="h16">Status</h3>
  <div class="card tl" style="grid-template-columns:repeat({steps.length}, 1fr)">
    {#each steps as s}
      {@const at = o.history[s]}
      <div class="st stack" class:done={at} class:bad={s === 'Declined'}>
        <span class="dot">{#if s === 'Declined'}<Icon name="x" size={14} />{:else if at}<Icon name="check" size={14} />{/if}</span>
        <span class="m">{s}</span>
        <span class="small muted">{at ? fmtDate(at) : 'Pending'}</span>
      </div>
    {/each}
  </div>
  {#if o.reason}<div class="decl row"><Icon name="info" color="var(--red)" /><span><span class="m">Reason from {w.name}:</span> {o.reason}</span></div>{/if}
</section>
<section class="stack" style="gap:12px">
  <h3 class="h16">Items</h3>
  <table class="tbl">
    <thead><tr><th>Item</th><th>Qty (packs)</th><th>Price per pack (SR)</th><th>Amount (SR)</th></tr></thead>
    <tbody>
      {#each lines as l (l.sku)}
        <tr>
          <td><span class="row" style="gap:12px"><Thumb sku={l.sku} size={40} /><span class="stack"><span class="iname">{l.name}</span><span class="imeta">{packLabel(l)}</span></span></span></td>
          <td>{l.qty}</td>
          <td><Amt v={l.price} prefix="" /></td>
          <td><Amt v={l.price * l.qty} prefix="" /></td>
        </tr>
      {/each}
      <tr class="tot"><td colspan="3" class="m">Total (excl. VAT)</td><td><Amt v={total} prefix="" weight={450} /></td></tr>
    </tbody>
  </table>
</section>
{#if o.remarks}
  <section class="stack" style="gap:12px">
    <h3 class="h16">Your remarks</h3>
    <div class="card" style="padding:16px 20px">{o.remarks}</div>
  </section>
{/if}
<style>
  .meta { display: grid; grid-template-columns: repeat(4, 1fr); }
  .kv { gap: 4px; padding: 16px 20px; border-left: 1px solid var(--line); }
  .kv:first-child { border-left: 0; }
  .tl { display: grid; padding: 20px; }
  .st { gap: 4px; position: relative; padding-right: 16px; }
  .st:not(:last-child)::after { content: ''; position: absolute; left: 32px; right: 8px; top: 12px; height: 2px; background: var(--line2); }
  .st.done:not(:last-child)::after { background: var(--purple); }
  .dot { width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--line2); background: var(--white); display: grid; place-items: center; margin-bottom: 8px; }
  .done .dot { background: var(--purple); border-color: var(--purple); color: var(--white); }
  .done.bad .dot { background: var(--red); border-color: var(--red); }
  .decl { align-items: flex-start; padding: 12px 16px; border-radius: 8px; background: var(--r-tint); color: var(--red); }
  .tot td { background: var(--bg); }
</style>
