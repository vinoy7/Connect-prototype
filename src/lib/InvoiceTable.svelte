<script>
  import Amt from './Amt.svelte';
  import Badge from './Badge.svelte';
  import { status, fmtDate } from '../data.js';
  let { invoices, showWholesaler = false } = $props();
</script>
<table class="tbl">
  <thead><tr><th>Invoice date</th><th>Invoice number</th>{#if showWholesaler}<th>Wholesaler</th>{/if}<th>Due date</th><th>Amount (SR) incl. VAT</th><th>Balance (SR)</th><th>Status</th></tr></thead>
  <tbody>
    {#each invoices as inv (inv.no)}
      {@const s = status(inv)}
      <tr>
        <td>{fmtDate(inv.issued)}</td>
        <td class="m">{inv.no}</td>
        {#if showWholesaler}<td>{inv.wholesaler}</td>{/if}
        <td>{fmtDate(inv.due)}</td>
        <td><Amt v={inv.amount} prefix="" /></td>
        <td><Amt v={inv.balance} prefix="" color={s.kind === 'overdue' ? 'var(--red)' : inv.balance ? 'inherit' : 'var(--muted)'} /></td>
        <td><Badge kind={s.kind}>{s.label}</Badge></td>
      </tr>
    {:else}
      <tr><td colspan="7" class="muted" style="text-align:center">No invoices match this filter.</td></tr>
    {/each}
  </tbody>
</table>
