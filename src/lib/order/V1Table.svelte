<script>
  // Variation 1 · Order table (from Figma Fuse360 node 8152:192060): grouped table, type packages per row, totals bar.
  import Amt from '../Amt.svelte'; import AiBadge from '../AiBadge.svelte';
  import { VAT } from '../../data.js';
  let { w, cart, oncreate } = $props();
  let q = $state('');
  const match = (i) => (i.name + ' ' + i.sku).toLowerCase().includes(q.trim().toLowerCase());
  let groups = $derived([['Items', w.catalog.filter(match)], ['Returnable', w.returnables.filter(match)]].filter((g) => g[1].length));
</script>
<div class="v1 stack">
  <div class="panel stack">
    <label class="search row">
      <img src="figma/search.svg" width="20" height="20" alt="" />
      <input type="search" placeholder="Search an item" aria-label="Search an item" bind:value={q} />
    </label>
    <div class="wrap">
      <table>
        <thead><tr><th>Name</th><th class="w120">Package</th><th class="w120">Price (SR)</th><th class="w132">Package to order</th><th class="w160">Amount (SR)</th></tr></thead>
        {#each groups as [g, items] (g)}
          <tbody>
            <tr class="grp"><td colspan="5">{g}</td></tr>
            {#each items as i (i.sku)}
              {@const n = cart.qty[i.sku] || 0}
              <tr>
                <td class="name">{i.name}</td>
                <td>{i.size} x {i.perPack}</td>
                <td><Amt v={i.price} prefix="" /></td>
                <td class="in"><input class="qty" class:zero={!n} class:err={cart.over && cart.last === i.sku} disabled={i.auto} title={i.auto ? 'Counted automatically from items that need crates' : undefined} type="number" min="0" value={n} aria-label="Packages of {i.name}"
                  onfocus={(e) => e.currentTarget.select()} oninput={(e) => cart.set(i.sku, e.currentTarget.value)} /></td>
                <td><Amt v={i.price * n} prefix="" color={n ? 'inherit' : 'var(--muted)'} /></td>
              </tr>
            {/each}
          </tbody>
        {:else}
          <tbody><tr><td colspan="5" class="muted" style="text-align:center">No items match "{q}".</td></tr></tbody>
        {/each}
      </table>
    </div>
    <div class="tot">
      <div class="r row">
        <span class="grow ai"><AiBadge label="Empty crate counter is on: crates + bottles deposit follows packages of items that need crates" /></span>
        <span class="w120 c">Total</span><span class="w132 c">{cart.packs}</span><span class="w160 c"><Amt v={cart.total} prefix="" size={16} color={cart.over ? 'var(--red)' : 'inherit'} /></span>
      </div>
      <div class="line"></div>
      <div class="r row">
        <span class="grow"></span>
        <span class="w252 c">Total <span class="small muted">(incl. VAT)</span></span>
        <span class="w160 c"><Amt v={cart.total * (1 + VAT)} prefix="" size={18} weight={450} color={cart.over ? 'var(--red)' : 'inherit'} /></span>
      </div>
    </div>
  </div>
  <div class="foot row">
    <textarea class="input grow" rows="2" placeholder="Remarks for {w.name} (optional)" aria-label="Remarks for {w.name}" bind:value={cart.remarks}></textarea>
    <div class="stack" style="gap:8px;align-items:flex-end">
      <button class="btn" disabled={!cart.lines.length || cart.over} onclick={oncreate}>Create order</button>
    </div>
  </div>
</div>
<style>
  .v1 { height: 100%; padding: 24px; gap: 16px; max-width: 1080px; margin: 0 auto; }
  .panel { flex: 1; min-height: 0; gap: 12px; padding: 12px; background: var(--white); border: 1px solid var(--surf); border-radius: 12px; }
  .search { width: 360px; gap: 8px; padding: 6px 10px; border: 1px solid #d4d4d6; border-radius: 8px; background: var(--white); }
  .search input { flex: 1; border: 0; outline: 0; font: inherit; font-size: 16px; line-height: 24px; color: var(--text); }
  .search input::placeholder { color: var(--muted); }
  .search:focus-within { outline: 2px solid var(--purple); outline-offset: 1px; }
  .wrap { flex: 1; min-height: 0; overflow: auto; border: 1px solid var(--line); border-radius: 8px; }
  table { width: 100%; border-collapse: collapse; }
  th { position: sticky; top: 0; z-index: 1; background: var(--surf); color: var(--muted); font-size: 12px; line-height: 16px; font-weight: 450; text-align: left; padding: 10px 16px; white-space: nowrap; }
  td { padding: 12px 16px; border-bottom: 1px solid var(--line); white-space: nowrap; }
  td.in { padding: 6px 16px; }
  .name { white-space: normal; }
  .grp td { background: var(--bg); font-weight: 450; padding: 6px 16px; border-bottom: 0; }
  .w120 { width: 120px; } .w132 { width: 132px; } .w160 { width: 160px; } .w252 { width: 252px; }
  .qty { width: 100%; height: 36px; padding: 4px 10px; border: 1px solid #d4d4d6; border-radius: 6px; font: inherit; font-size: 16px; line-height: 24px; color: var(--text); -moz-appearance: textfield; }
  .qty.zero { color: var(--muted); }
  .qty:disabled { background: #fafafa; color: var(--sub); cursor: not-allowed; }
  .qty.zero:disabled { color: #c1c1c3; }
  .qty::-webkit-inner-spin-button, .qty::-webkit-outer-spin-button { -webkit-appearance: none; }
  .qty:focus { outline: 2px solid var(--purple); outline-offset: -1px; border-color: transparent; }
  .qty.err, .qty.err:focus { border-color: var(--red); outline: 0; box-shadow: 0 0 0 2px rgb(239 65 54 / 0.2); }
  .tot { border: 1px solid #d4d4d6; border-radius: 8px; background: var(--white); flex-shrink: 0; }
  .tot .r { gap: 0; min-height: 36px; }
  .tot .c { padding: 6px 16px; font-size: 16px; line-height: 24px; }
  .ai { padding-left: 12px; display: flex; }
  .line { height: 1px; background: var(--line2); margin: 0 12px; }
  .foot { gap: 16px; align-items: flex-end; justify-content: space-between; flex-shrink: 0; }
</style>
