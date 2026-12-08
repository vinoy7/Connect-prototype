<script>
  // "+ 120,000.00" / "- 4,000.00" (green, credit) / "0.00", smaller decimals.
  import { money } from '../../data.js';
  let { v, prefix = '' } = $props();
  let parts = $derived(money(Math.abs(v)).split('.'));
</script>
<span class="num" class:cr={v < 0}>{v > 0 ? '+ ' : v < 0 ? '- ' : ''}{prefix}{parts[0]}<span class="dec">.{parts[1]}</span></span>
<style>
  span { white-space: nowrap; }
  .cr { color: var(--green); }
  .dec { font-size: 12px; font-weight: 450; }
</style>
