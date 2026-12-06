<script>
  // "Add" until the item is in the order, then a stepper.
  import Stepper from './Stepper.svelte';
  let { cart, sku, label } = $props();
  let q = $derived(cart.qty[sku] || 0);
</script>
{#if q}<Stepper value={q} onset={(n) => cart.set(sku, n)} {label} />
{:else}<button class="btn ghost add" aria-label="Add {label}" onclick={() => cart.add(sku)}>Add</button>{/if}
<style>.add { width: 112px; height: 36px; flex-shrink: 0; }</style>
