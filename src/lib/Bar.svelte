<script>
  // segs: [[fraction, cssColor], ...]
  let { segs, h = 8, width = '100%' } = $props();
</script>
<div class="bar" style="height:{h}px;width:{typeof width === 'number' ? width + 'px' : width}" role="img" aria-label="Credit usage">
  {#each segs as [f, c]}<span style="width:{f * 100}%;background:{c}"></span>{/each}
</div>
<style>.bar { display: flex; gap: 2px; background: var(--surf); border-radius: 99px; overflow: hidden; flex-shrink: 0; } span { display: block; height: 100%; }</style>
