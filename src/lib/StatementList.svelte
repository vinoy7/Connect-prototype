<script>
  import Icon from './Icon.svelte';
  import { monthKey } from '../data.js';
  let { months, title = '' } = $props();
</script>
<div class="card list">
  {#if title}<div class="head small sub">{title}</div>{/if}
  {#each months as m}
    <div class="r row between">
      <span class="row" style="gap:12px"><span class="ic"><Icon name="file" color="var(--sub)" /></span><span class="m">{monthKey(m)}</span></span>
      <button class="link"><Icon name="download" />Download PDF</button>
    </div>
  {/each}
</div>
<style>
  .list { overflow: hidden; }
  .head { background: var(--bg); padding: 8px 16px; }
  .r { height: 52px; padding: 0 16px; border-top: 1px solid var(--line); }
  .head + .r, .r:first-child { border-top: 0; }
  .head + .r { border-top: 1px solid var(--line); }
  .ic { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 8px; background: var(--surf); }
</style>
