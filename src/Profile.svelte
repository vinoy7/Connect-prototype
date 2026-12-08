<script>
  // Profile for one wholesaler connection (opened from the Connect table)
  import Avatar from './lib/Avatar.svelte'; import Verified from './lib/Verified.svelte';
  import Amt from './lib/Amt.svelte'; import Bar from './lib/Bar.svelte'; import Pills from './lib/Pills.svelte';
  import InvoiceTable from './lib/InvoiceTable.svelte'; import StatementList from './lib/StatementList.svelte'; import Passbook from './lib/Passbook.svelte'; import Details from './lib/Details.svelte'; import Catalog from './lib/Catalog.svelte';
  import { wholesalers, totals, status, isPartial, statementMonths } from './data.js';
  let { wid } = $props();
  let w = $derived(wholesalers.find((x) => x.id === wid));
  let t = $derived(totals(w));
  let tab = $state('Invoices');
  let filter = $state('All');
  const F = { All: () => true, Due: (i) => status(i).kind === 'due', Overdue: (i) => status(i).kind === 'overdue', 'Partially paid': isPartial, Paid: (i) => i.balance === 0 };
  let list = $derived(w.invoices.filter(F[filter]));
  let dueInv = $derived(w.invoices.filter((i) => status(i).kind === 'due').sort((a, b) => a.due.localeCompare(b.due)));
  let odInv = $derived(w.invoices.filter((i) => status(i).kind === 'overdue'));
  let openN = $derived(w.invoices.filter((i) => i.balance > 0).length);
</script>
<div class="v stack">
  <div class="row between">
    <div class="row" style="gap:12px">
      <Avatar color={w.color} size={44} />
      <div class="stack" style="gap:4px">
        <div class="row"><h2 class="h20">{w.name}</h2><Verified /></div>
        <span class="muted">{w.type} · {w.category}</span>
      </div>
    </div>
  </div>
  <div class="boxes">
    <div class="card bx stack"><span class="m muted">Due</span><Amt v={t.due} size={24} weight={450} /><span class="small muted">{openN} invoice{openN === 1 ? '' : 's'}{dueInv[0] ? ' · next one ' + status(dueInv[0]).label.toLowerCase() : ''}</span></div>
    <div class="card bx stack" class:od={t.overdue > 0}><span class="m">Overdue</span><Amt v={t.overdue} size={24} weight={450} /><span class="small">{t.overdue ? `${odInv.length} invoice · ${status(odInv[0]).label.replace('Overdue by ', '')} late` : 'Nothing overdue'}</span></div>
    <div class="card bx stack"><span class="m muted">Credit available</span><span class="row" style="align-items:baseline"><Amt v={t.available} size={24} weight={450} /><span class="muted">of <Amt v={t.limit} /></span></span><Bar segs={[[t.pct, 'var(--purple)']]} /><span class="small muted"><Amt v={t.used} size={12} /> used ({Math.round(t.pct * 100)}%)</span></div>
  </div>
  <div class="tabs row" role="tablist">
    {#each ['Invoices', 'Catalog', 'Statements', 'Passbook', 'Overview'] as l}
      <button role="tab" aria-selected={tab === l} class:on={tab === l} onclick={() => (tab = l)}>{l}{#if l === 'Invoices'}<span class="cnt">{w.invoices.length}</span>{/if}</button>
    {/each}
  </div>
  {#if tab === 'Invoices'}
    <Pills items={Object.keys(F)} bind:value={filter} label="Invoice status" />
    <InvoiceTable invoices={list} />
  {:else if tab === 'Overview'}<Details b={w} />
  {:else if tab === 'Catalog'}<Catalog {w} />
  {:else if tab === 'Statements'}<StatementList months={statementMonths(w)} />
  {:else}<Passbook entries={w.passbook} />{/if}
</div>
<style>
  .v { padding: 20px 24px 32px; gap: 20px; }
  .boxes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .bx { padding: 20px; gap: 8px; }
  .bx.od { background: var(--r-tint); border-color: var(--r-line); color: var(--red); }
  .tabs { gap: 28px; border-bottom: 1px solid var(--line); }
  .tabs button { border: 0; background: none; padding: 0 0 12px; color: var(--muted); font-weight: 450; display: inline-flex; gap: 6px; align-items: center; border-bottom: 2px solid transparent; margin-bottom: -1px; }
  .tabs button.on { color: var(--purple); border-color: var(--purple); }
  .cnt { font-size: 12px; background: var(--surf); border-radius: 10px; padding: 0 6px; }
  .on .cnt { background: var(--p-tint); }
</style>
