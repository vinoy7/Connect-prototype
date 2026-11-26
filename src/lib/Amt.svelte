<script>
  import { money } from '../data.js';
  // Amount with smaller decimals, matching the Fusepay money style.
  let { v, prefix = 'SR ', size = 14, weight = 400, color = 'inherit' } = $props();
  let parts = $derived(money(v).split('.'));
</script>
<span class="num" style="font-size:{size}px;line-height:{Math.round(size * 1.35)}px;font-weight:{weight};color:{color};white-space:nowrap">{prefix}{parts[0]}<span style="font-size:{Math.max(12, Math.round(size * 0.7))}px">.{parts[1]}</span></span>
