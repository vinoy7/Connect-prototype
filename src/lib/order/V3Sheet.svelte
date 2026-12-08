<script>
  // Variation 3 · Order sheet: keyboard-first PO form, type to add lines.
  import Icon from '../Icon.svelte'; import Thumb from '../Thumb.svelte'; import Amt from '../Amt.svelte'; import Stepper from './Stepper.svelte'; import Summary from './Summary.svelte';
  import { packLabel } from '../../data.js';
  let { w, cart, oncreate } = $props();
  let pick = $state('');
  const label = (i) => `${i.name} · ${packLabel(i)}`;
  // ponytail: native datalist for autocomplete; Enter takes the first partial match.
  function add(exactOnly) {
    const t = pick.trim().toLowerCase();
    if (!t) return;
    const i = w.catalog.find((x) => label(x).toLowerCase() === t) || (!exactOnly && w.catalog.find((x) => (x.name + ' ' + x.sku).toLowerCase().includes(t)));
    if (i) { cart.add(i.sku); pick = ''; }
  }
</script>
<div class="sheet stack">
  <table class="tbl">
    <thead><tr><th style="width:48px">#</th><th>Item</th><th>Pack</th><th>Price per pack (SR)</th><th>Qty (packs)</th><th>Amount (SR)</th><th style="width:56px"></th></tr></thead>
    <tbody>
      {#each cart.lines as l, n (l.sku)}
        <tr>
          <td class="muted">{n + 1}</td>
          <td><span class="row" style="gap:12px"><Thumb sku={l.sku} size={32} /><span class="iname">{l.name}</span></span></td>
          <td class="imeta">{packLabel(l)}</td>
          <td><Amt v={l.price} prefix="" /></td>
          <td>{#if l.auto}<span class="sub" title="Counted automatically from items that need crates">{l.qty}</span>{:else}<Stepper value={l.qty} onset={(x) => cart.set(l.sku, x)} label={l.name} />{/if}</td>
          <td><Amt v={l.price * l.qty} prefix="" weight={450} /></td>
          <td>{#if !l.auto}<button class="ibtn" aria-label="Remove {l.name}" onclick={() => cart.set(l.sku, 0)}><Icon name="trash" /></button>{/if}</td>
        </tr>
      {/each}
      <tr>
        <td class="muted">{cart.lines.length + 1}</td>
        <td colspan="6">
          <input class="input pick" list="cat-{w.id}" placeholder="Type an item name or SKU, then press Enter" aria-label="Add an item"
            bind:value={pick} oninput={() => add(true)} onkeydown={(e) => e.key === 'Enter' && add(false)} />
        </td>
      </tr>
    </tbody>
  </table>
  <datalist id="cat-{w.id}">{#each w.catalog as i}<option value={label(i)}></option>{/each}</datalist>
  <div class="card foot"><Summary {w} {cart} {oncreate} lines={false} /></div>
</div>
<style>
  .sheet { gap: 24px; padding: 24px; max-width: 1080px; margin: 0 auto; }
  .pick { width: 100%; }
  .foot { width: 400px; margin-left: auto; padding: 20px; }
</style>
