<script>
  // Catalog tab: items the wholesaler publishes + the retailer's orders to them.
  import Pills from './Pills.svelte'; import Amt from './Amt.svelte'; import Badge from './Badge.svelte'; import Icon from './Icon.svelte'; import Thumb from './Thumb.svelte';
  import OrderDetail from './OrderDetail.svelte'; import NewOrder from './order/NewOrder.svelte';
  import { plural, fmtDate, orderTotal, ORDER_BADGE, TODAY } from '../data.js';
  import { orders } from '../orders.svelte.js';
  let { w } = $props();
  let view = $state('items');
  let creating = $state(false);
  let openNo = $state(null);
  let toast = $state('');
  let list = $derived(orders[w.id]);
  let open = $derived(list.find((o) => o.no === openNo));
  function create(cart) {
    const no = 'PO-' + (Math.max(1000, ...list.map((o) => +o.no.slice(3))) + 1);
    list.unshift({ no, placed: TODAY, status: 'Requested', history: { Requested: TODAY }, remarks: cart.remarks.trim(), lines: cart.lines.map((l) => ({ sku: l.sku, qty: l.qty })) });
    creating = false;
    view = 'orders';
    toast = `Order ${no} sent to ${w.name}`;
    setTimeout(() => (toast = ''), 3000);
  }
</script>
{#if open}
  <OrderDetail {w} o={open} onback={() => (openNo = null)} />
{:else}
  <div class="row between" style="min-height:40px">
    <Pills items={[{ id: 'items', label: 'Items available' }, { id: 'orders', label: 'Your orders' }]} bind:value={view} label="Catalog view" />
    {#if view === 'items'}<button class="btn" onclick={() => (creating = true)}>Create order</button>{/if}
  </div>
  {#if view === 'items'}
    <div class="grid">
      {#each w.catalog as i (i.sku)}
        <div class="card it stack">
          <Thumb sku={i.sku} fill />
          <div class="stack" style="gap:2px"><span class="iname">{i.name}</span><span class="imeta">{i.size} · Pack of {i.perPack}</span></div>
        </div>
      {/each}
    </div>
  {:else}
    <table class="tbl">
      <thead><tr><th>Order</th><th>Placed on</th><th>Items</th><th>Amount (SR) excl. VAT</th><th>Status</th><th style="width:56px"></th></tr></thead>
      <tbody>
        {#each list as o (o.no)}
          <tr class="click" onclick={() => (openNo = o.no)}>
            <td class="m">{o.no}</td>
            <td>{fmtDate(o.placed)}</td>
            <td>{plural(o.lines.length, 'item')}</td>
            <td><Amt v={orderTotal(w, o)} prefix="" /></td>
            <td><Badge kind={ORDER_BADGE[o.status]}>{o.status}</Badge></td>
            <td><button class="chev" aria-label="View {o.no}" onclick={(e) => { e.stopPropagation(); openNo = o.no; }}><Icon name="chevR" size={20} color="var(--purple)" /></button></td>
          </tr>
        {:else}
          <tr><td colspan="6" class="muted" style="text-align:center">No orders yet. Create one from Items available.</td></tr>
        {/each}
      </tbody>
    </table>
  {/if}
{/if}
{#if creating}<NewOrder {w} oncreate={create} onclose={() => (creating = false)} />{/if}
{#if toast}<div class="toast" role="status">{toast}</div>{/if}
<style>
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
  .it { padding: 12px; gap: 12px; }
  .chev { display: grid; place-items: center; width: 32px; height: 32px; border: 0; border-radius: 8px; background: none; }
  .chev:hover { background: var(--p-tint); }
  .toast { position: fixed; top: 24px; left: 50%; transform: translateX(-50%); z-index: 10; background: var(--text); color: var(--white); padding: 12px 20px; border-radius: 8px; font-weight: 500; box-shadow: 0 8px 24px rgb(17 17 17 / 0.16); }
</style>
