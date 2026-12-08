<script>
  import Icon from './Icon.svelte';
  import Avatar from './Avatar.svelte';
  let { company, persona = 'rt' } = $props();
  // Wholesaler side = Fuse360 nav (Figma 6824:205027); only Vendors is live.
  const wsNav = ['Dashboard', 'Warehouse', 'Vendors', 'Orders', 'Delivery', 'Payments', 'Reports'];
</script>
<nav class="nav stack" aria-label="Main">
  <img src="./logo-fuse360.svg" alt="fuse360" height="24" class="logo" />
  <div class="stack items">
    <div class="profile row">
      <Avatar size={40} />
      <div class="stack grow mw0"><span class="ell co">{company}</span><span class="muted">Owner</span></div>
      <Icon name="chevD" size={24} color="var(--sub)" />
    </div>
    {#if persona === 'wh'}
      {#each wsNav as l}
        <a href="#/" class="it" class:on={l === 'Vendors'} aria-current={l === 'Vendors' ? 'page' : undefined} onclick={(e) => e.preventDefault()}><img src="figma/ws/nav-{l.toLowerCase()}.svg" width="16" height="16" alt="" />{l}</a>
      {/each}
    {:else}
      <a href="#/" class="it on" aria-current="page" onclick={(e) => e.preventDefault()}><Icon name="home" size={16} />Home</a>
    {/if}
  </div>
  <div class="stack items bottom">
    <a href="#/" class="it" onclick={(e) => e.preventDefault()}><Icon name="help" />Help</a>
    <a href="#/" class="it" onclick={(e) => e.preventDefault()}><Icon name="settings" />Settings</a>
    <hr />
    <a href="#/" class="it" onclick={(e) => e.preventDefault()}><Icon name="logout" />Log Out</a>
  </div>
</nav>
<style>
  .nav { width: 234px; padding: 20px 0 16px; height: 100vh; position: sticky; top: 0; flex-shrink: 0; }
  .logo { align-self: flex-start; margin: 0 4px 24px; height: 24px; }
  .items { gap: 4px; border-top: 1px solid var(--line2); padding-top: 16px; }
  .bottom { margin-top: auto; border: 0; }
  .it { display: flex; align-items: center; gap: 10px; padding: 10px 10px; border-radius: 8px; color: var(--text); text-decoration: none; }
  .it:hover { background: var(--white); }
  .it.on { background: var(--white); color: var(--purple); }
  hr { border: 0; border-top: 1px solid var(--line2); margin: 8px 0; width: 100%; }
  .profile { background: var(--white); border-radius: 8px; padding: 10px 8px 10px 12px; margin-bottom: 12px; gap: 8px; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05); }
  .co { font-weight: 450; }
  .mw0 { min-width: 0; }
  .ell { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>
