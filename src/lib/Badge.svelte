<script>
  let { kind = 'neutral', children } = $props();
</script>
<span class="badge {kind}">{@render children()}</span>
<style>
  .badge { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 12px; font-size: 12px; line-height: 20px; font-weight: 500; white-space: nowrap; }
  .overdue { color: var(--red); background: var(--r-tint); }
  .due { color: var(--amber); background: var(--a-tint); }
  .paid { color: var(--green); background: var(--g-tint); }
  .partial { color: var(--purple); background: var(--p-tint); }
  .neutral { color: var(--sub); background: var(--surf); }
</style>
