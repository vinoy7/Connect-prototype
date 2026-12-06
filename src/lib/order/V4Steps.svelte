<script>
  // Variation 4 · Guided steps: pick → review → confirm.
  import Icon from '../Icon.svelte'; import Amt from '../Amt.svelte';
  import ItemList from './ItemList.svelte'; import Summary from './Summary.svelte';
  import { plural } from '../../data.js';
  let { w, cart, oncreate } = $props();
  const S = ['Pick items', 'Review', 'Confirm'];
  let step = $state(1);
</script>
<div class="wz stack">
  <ol class="bar row">
    {#each S as s, n}
      <li class="row" class:on={step === n + 1} class:done={step > n + 1}>
        <span class="dot">{#if step > n + 1}<Icon name="check" size={14} />{:else}{n + 1}{/if}</span>{s}
      </li>
    {/each}
  </ol>
  <div class="body">
    {#if step === 1}<ItemList {w} {cart} search />
    {:else if step === 2}<div class="card pad"><Summary {w} {cart} create={false} /></div>
    {:else}<div class="card pad"><Summary {w} {cart} editable={false} create={false} /></div>{/if}
  </div>
  <footer class="row between">
    <span class="sub">{plural(cart.lines.length, 'item')} · <Amt v={cart.total} weight={500} /></span>
    <span class="row" style="gap:12px">
      {#if step > 1}<button class="btn ghost" onclick={() => step--}>Back</button>{/if}
      {#if step < 3}<button class="btn" disabled={!cart.lines.length} onclick={() => step++}>Next</button>
      {:else}<button class="btn" disabled={!cart.lines.length || cart.over} onclick={oncreate}>Create order</button>{/if}
    </span>
  </footer>
</div>
<style>
  .wz { min-height: 100%; }
  .bar { list-style: none; margin: 0 auto; padding: 24px 24px 0; gap: 32px; }
  .bar li { gap: 8px; color: var(--muted); font-weight: 500; }
  .bar li.on { color: var(--purple); }
  .bar li.done { color: var(--text); }
  .dot { width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; border: 1px solid var(--line2); font-size: 12px; }
  .on .dot { background: var(--purple); border-color: var(--purple); color: var(--white); }
  .done .dot { background: var(--g-tint); border-color: var(--g-tint); color: var(--green); }
  .body { flex: 1; width: 100%; max-width: 880px; margin: 0 auto; padding: 24px; }
  .pad { padding: 20px; }
  footer { position: sticky; bottom: 0; height: 72px; padding: 0 24px; border-top: 1px solid var(--line); background: var(--white); }
</style>
