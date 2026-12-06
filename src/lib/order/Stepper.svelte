<script>
  import Icon from '../Icon.svelte';
  let { value, onset, label = 'item' } = $props();
</script>
<span class="st">
  <button aria-label="Decrease {label}" onclick={() => onset(value - 1)}><Icon name="minus" /></button>
  <input class="num" type="number" min="0" {value} aria-label="Packs of {label}" onchange={(e) => onset(e.currentTarget.value)} />
  <button aria-label="Increase {label}" onclick={() => onset(value + 1)}><Icon name="plus" /></button>
</span>
<style>
  .st { display: inline-flex; align-items: center; width: 112px; height: 36px; border: 1px solid var(--line2); border-radius: 8px; overflow: hidden; flex-shrink: 0; background: var(--white); }
  button { width: 36px; height: 100%; border: 0; background: none; display: grid; place-items: center; color: var(--purple); }
  button:hover { background: var(--p-tint); }
  input { width: 40px; height: 100%; border: 0; text-align: center; font: inherit; font-weight: 500; -moz-appearance: textfield; }
  input::-webkit-inner-spin-button, input::-webkit-outer-spin-button { -webkit-appearance: none; }
</style>
