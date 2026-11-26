<script>
  import Icon from './Icon.svelte';
  import Avatar from './Avatar.svelte';
  const items = [['Accounts', 'accounts'], ['Approvals', 'approvals', 3], ['Transactions', 'transactions'], ['Connect', 'connect'], ['Vendors & Employees', 'vendors'], ['Statements', 'statements']];
</script>
<nav class="nav stack" aria-label="Main">
  <img src="./logo-fusepay.svg" alt="fusepay" height="24" class="logo" />
  <div class="stack items">
    {#each items as [l, ic, n]}
      <a href="#/" class="it" class:on={l === 'Connect'} aria-current={l === 'Connect' ? 'page' : undefined} onclick={(e) => e.preventDefault()}>
        <Icon name={ic} size={16} /><span class="grow">{l}</span>{#if n}<span class="count">{n}</span>{/if}
      </a>
    {/each}
  </div>
  <div class="stack items bottom">
    <a href="#/" class="it" onclick={(e) => e.preventDefault()}><Icon name="help" />Help</a>
    <a href="#/" class="it" onclick={(e) => e.preventDefault()}><Icon name="settings" />Settings</a>
    <hr />
    <a href="#/" class="it" onclick={(e) => e.preventDefault()}><Icon name="logout" />Log Out</a>
    <div class="profile row">
      <Avatar size={44} />
      <div class="stack grow"><span>Hi, Rohan!</span><span class="muted ell">Galaxy Electronics Pvt. Ltd.</span></div>
      <Icon name="chevR" size={20} color="var(--sub)" />
    </div>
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
  .count { background: var(--red); color: var(--white); font-size: 12px; font-weight: 500; border-radius: 4px; padding: 0 8px; }
  hr { border: 0; border-top: 1px solid var(--line2); margin: 8px 0; width: 100%; }
  .profile { background: var(--white); border-radius: 12px; padding: 10px 12px; margin-top: 8px; gap: 12px; }
  .ell { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>
