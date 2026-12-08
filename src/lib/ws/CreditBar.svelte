<script>
  import { money } from '../../data.js';
  let { left, limit, big = false } = $props();
  const [a, b] = $derived(money(left).split('.'));
  const [c, d] = $derived(money(limit).split('.'));
</script>
<div class="cb stack" class:big>
  <div class="track" role="meter" aria-label="Credit left" aria-valuemin="0" aria-valuemax={limit} aria-valuenow={left}><div class="fill" style="width:{(left / limit) * 100}%"></div></div>
  <span class="txt">SR {a}<small>.{b}</small> left <span class="muted">of SR {c}<small>.{d}</small></span></span>
</div>
<style>
  .cb { gap: 8px; min-width: 0; }
  .track { height: 4px; border-radius: 8px; background: var(--line); overflow: hidden; }
  .fill { height: 100%; border-radius: 8px; background: #0a84ff; }
  .txt { font-size: 12px; line-height: 16px; font-weight: 450; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  small { font-size: 10px; }
  .big .txt { font-size: 16px; line-height: 24px; }
  .big small { font-size: 12px; }
</style>
