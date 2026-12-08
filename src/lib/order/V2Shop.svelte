<script>
  // Variation 2 · Shop and cart: card grid, cart opens a side drawer.
  import Icon from '../Icon.svelte'; import Thumb from '../Thumb.svelte'; import Amt from '../Amt.svelte'; import Qty from './Qty.svelte'; import Summary from './Summary.svelte';
  let { w, cart, oncreate } = $props();
  let q = $state('');
  let drawer = $state(false);
  let shown = $derived(w.catalog.filter((i) => (i.name + ' ' + i.sku).toLowerCase().includes(q.trim().toLowerCase())));
</script>
<div class="shop stack">
  <div class="row between">
    <input class="input" style="width:360px" type="search" placeholder="Search by item name or SKU" aria-label="Search items" bind:value={q} />
    <button class="btn" class:ghost={!cart.lines.length} onclick={() => (drawer = true)}>
      <Icon name="cart" />Cart{#if cart.lines.length}<span class="pill">{cart.lines.length}</span><Amt v={cart.total} />{/if}
    </button>
  </div>
  <div class="grid">
    {#each shown as i (i.sku)}
      <div class="card it stack">
        <Thumb sku={i.sku} fill />
        <div class="stack" style="gap:2px"><span class="iname">{i.name}</span><span class="imeta">{i.size} · Pack of {i.perPack}</span></div>
        <span class="row" style="gap:4px;align-items:baseline"><Amt v={i.price} weight={450} /><span class="small muted">per pack</span></span>
        <Qty {cart} sku={i.sku} label={i.name} />
      </div>
    {:else}
      <p class="muted">No items match "{q}".</p>
    {/each}
  </div>
</div>
{#if drawer}
  <button class="scrim" aria-label="Close cart" onclick={() => (drawer = false)}></button>
  <aside class="drawer stack">
    <div class="row between"><span class="h20">Cart</span><button class="ibtn" aria-label="Close cart" onclick={() => (drawer = false)}><Icon name="x" size={20} /></button></div>
    <Summary {w} {cart} {oncreate} />
  </aside>
{/if}
<style>
  .shop { gap: 20px; padding: 24px; max-width: 1280px; margin: 0 auto; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
  .it { padding: 12px; gap: 12px; }
  .pill { background: rgb(255 255 255 / 0.24); border-radius: 10px; padding: 0 8px; font-size: 12px; }
  .scrim { position: fixed; inset: 0; border: 0; background: rgb(17 17 17 / 0.32); }
  .drawer { position: fixed; top: 0; right: 0; bottom: 0; width: 440px; background: var(--white); padding: 20px 24px; gap: 16px; overflow: auto; box-shadow: -8px 0 32px rgb(17 17 17 / 0.12); }
</style>
