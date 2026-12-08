<script>
  let { full = 0, partial = 0 } = $props();
</script>
{#if full || partial}
  <span class="pills">
    {#if full}<span class="pill"><img src="figma/ws/pill-full.svg" width="12" height="12" alt="" />{full} full</span>{/if}
    {#if partial}<span class="pill"><img src="figma/ws/pill-partial.svg" width="12" height="12" alt="" />{partial} partial</span>{/if}
  </span>
{:else}<span class="muted">-</span>{/if}
<style>
  .pills { display: inline-flex; flex-direction: column; align-items: flex-start; gap: 8px; }
  .pill { display: inline-flex; align-items: center; gap: 6px; padding: 2px 8px 2px 6px; border-radius: 4px; background: var(--surf); color: var(--muted); font-size: 12px; line-height: 16px; font-weight: 450; }
</style>
