<script>
  // Selection pills (Fusepay "Selection Pill - Web").
  let { items, value = $bindable(), label = 'Filter' } = $props();
</script>
<div class="pills" role="group" aria-label={label}>
  {#each items as it}
    {@const id = typeof it === 'string' ? it : it.id}
    <button aria-pressed={value === id} class:on={value === id} onclick={() => (value = id)}>{typeof it === 'string' ? it : it.label}</button>
  {/each}
</div>
<style>
  .pills { display: flex; gap: 8px; flex-wrap: wrap; }
  button { border: 1px solid var(--line2); background: var(--white); color: var(--sub); padding: 5px 14px; border-radius: 99px; white-space: nowrap; }
  button.on { border-color: var(--purple); background: var(--p-tint); color: var(--purple); }
</style>
