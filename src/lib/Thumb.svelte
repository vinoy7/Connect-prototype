<script>
  // Item photo (wholesaler uploads in the product; prototype uses /items/<sku>.jpg). Falls back to an image icon.
  import Icon from './Icon.svelte';
  let { sku = '', size = 48, fill = false } = $props();
  let broken = $state(false);
</script>
<span class="th" class:fill style={fill ? '' : `width:${size}px;height:${size}px`}>
  {#if sku && !broken}<img src="items/{sku}.jpg" alt="" loading="lazy" onerror={() => (broken = true)} />
  {:else}<Icon name="image" size={fill ? 32 : Math.round(size * 0.42)} color="var(--muted)" />{/if}
</span>
<style>
  .th { display: grid; place-items: center; background: var(--surf); border-radius: 8px; flex-shrink: 0; overflow: hidden; }
  .fill { width: 100%; aspect-ratio: 4 / 3; background: var(--white); border: 1px solid var(--line); position: relative; }
  .fill img { position: absolute; inset: 0; }
  img { width: 100%; height: 100%; object-fit: contain; background: var(--white); }
</style>
