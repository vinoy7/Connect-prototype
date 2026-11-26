<script>
  import Icon from './Icon.svelte';
  import Verified from './Verified.svelte';
  // b = the wholesaler being viewed
  let { b } = $props();
  let vendor = $derived([['Business name', b.name], ['Business type', `${b.type} · ${b.category}`], ['Tax identification number', b.tin], ['License number', b.license], ['Area', b.area], ['Address', b.address]]);
  let owner = $derived([['Owner name', b.owner.name], ['Email', b.owner.email], ["Owner's mobile number", b.owner.mobile], ['Orders mobile number', b.owner.ordersMobile]]);
</script>
{#snippet attachment()}<span class="att row"><Icon name="clip" color="var(--sub)" /><span class="m">{b.attachment}</span><Icon name="check" color="var(--green)" /></span>{/snippet}
{#snippet kv(l, v)}<div class="kv stack"><span class="small muted">{l}</span><span>{v}</span></div>{/snippet}

  <section class="stack" style="gap:12px">
    <div class="row between"><h3 class="h16">Wholesaler details</h3><span class="small muted">Verified by FusePay on {b.verifiedOn}</span></div>
    <div class="card grid">
      {#each vendor as [l, v]}{@render kv(l, v)}{/each}
      <div class="kv stack"><span class="small muted">Attachments</span>{@render attachment()}</div>
      <div class="kv stack"><span class="small muted">Verification</span><span><Verified /></span></div>
    </div>
  </section>
  <section class="stack" style="gap:12px;margin-top:24px">
    <h3 class="h16">Owner details</h3>
    <div class="card grid">{#each owner as [l, v]}{@render kv(l, v)}{/each}</div>
  </section>
<style>
  .kv { gap: 4px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; overflow: hidden; }
  .grid .kv { padding: 14px 20px; border-top: 1px solid var(--line); }
  .grid .kv:nth-child(-n + 2) { border-top: 0; }
  .att { align-self: flex-start; border: 1px solid var(--line); border-radius: 8px; padding: 6px 10px; }
</style>
