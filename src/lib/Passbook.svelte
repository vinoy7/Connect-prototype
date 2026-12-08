<script>
  import Icon from './Icon.svelte';
  import Amt from './Amt.svelte';
  import { TYPES, fmtDate, monthKey } from '../data.js';
  // Ledger of every transaction. Running balance = what the retailer owes that wholesaler.
  let { entries, showWholesaler = false, grouped = true } = $props();
  const tone = { purple: ['var(--purple)', 'var(--p-tint)'], green: ['var(--green)', 'var(--g-tint)'], amber: ['var(--amber)', 'var(--a-tint)'], grey: ['var(--sub)', 'var(--surf)'] };
  let rows = $derived.by(() => {
    const out = []; let last = '';
    for (const e of entries) { const k = monthKey(e.date); if (grouped && k !== last) { out.push({ group: k }); last = k; } out.push(e); }
    return out;
  });
  const cols = $derived(showWholesaler ? 5 : 4);
</script>
<table class="tbl">
  <thead><tr><th>Transaction</th>{#if showWholesaler}<th>Wholesaler</th>{/if}<th>Debit (SR)</th><th>Credit (SR)</th>{#if !showWholesaler}<th>Balance (SR)</th>{/if}</tr></thead>
  <tbody>
    {#each rows as e}
      {#if e.group}
        <tr class="grp"><td colspan={cols} class="small sub">{e.group}</td></tr>
      {:else}
        {@const t = TYPES[e.type]}
        <tr class:dim={e.type === 'cash'}>
          <td>
            <span class="row" style="gap:12px">
              <span class="ic" style="color:{tone[t.tone][0]};background:{tone[t.tone][1]}"><Icon name={t.icon} /></span>
              <span class="stack"><span class="m t">{t.label}</span><span class="small muted">{e.ref}{e.note ? '  ·  ' + e.note : ''}  ·  {fmtDate(e.date, { month: 'short', day: '2-digit' })}</span></span>
            </span>
          </td>
          {#if showWholesaler}<td>{e.wholesaler}</td>{/if}
          <td>{#if e.debit}<Amt v={e.debit} prefix="" />{:else}<span class="dash">—</span>{/if}</td>
          <td>{#if e.credit}<Amt v={e.credit} prefix="" color="var(--green)" />{:else}<span class="dash">—</span>{/if}</td>
          {#if !showWholesaler}<td><Amt v={e.balance} prefix="" weight={450} color={e.type === 'cash' ? 'var(--muted)' : 'inherit'} /></td>{/if}
        </tr>
      {/if}
    {:else}
      <tr><td colspan={cols} class="muted" style="text-align:center">No transactions of this type.</td></tr>
    {/each}
  </tbody>
</table>
<style>
  .grp td { height: 32px; background: var(--bg); }
  td { height: 60px !important; }
  .grp td { height: 32px !important; }
  .ic { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0; }
  .dim .t { color: var(--muted); }
  .dash { color: var(--line2); }
</style>
