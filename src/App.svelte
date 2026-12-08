<script>
  import SideNav from './lib/SideNav.svelte';
  import Avatar from './lib/Avatar.svelte';
  import Amt from './lib/Amt.svelte';
  import Icon from './lib/Icon.svelte';
  import Profile from './Profile.svelte';
  import SmallScreen from './lib/SmallScreen.svelte';
  import DemoBar from './lib/DemoBar.svelte';
  import Vendors from './lib/ws/Vendors.svelte';
  import Onboarding from './lib/onboard/Onboarding.svelte';
  import { demo, resetDemo } from './connect.svelte.js';
  import { vendors } from './ws.js';
  import { wholesalers, totals, status, grandTotals, fromVendor } from './data.js';
  // Route by hash: '' = table, '#atlas' = that wholesaler's profile.
  const hashId = () => (wholesalers.some((w) => '#' + w.id === location.hash) ? location.hash.slice(1) : null);
  let wid = $state(hashId());
  let persona = $state('rt'); // 'rt' retailer (this app) | 'wh' wholesaler
  let empty = $state(false); // ponytail: in memory, reload brings sample data back
  const reset = () => { resetDemo(); empty = true; wid = null; };
  const fill = () => { resetDemo(); empty = false; wid = null; }; // back to the sample RT data
  // Invitee = vendor the wholesaler invited last; once joined they are the RT user, with Atlas as their only wholesaler.
  let invitee = $derived(vendors.find((v) => v.id === demo.invitee));
  let onboarding = $derived(persona === 'rt' && invitee && demo.stage !== 'home');
  const atlas = wholesalers.find((x) => x.id === 'atlas');
  // While someone has been invited, Atlas (the inviting wholesaler) carries that vendor's WS numbers everywhere on RT
  // (home, profile, orders). ponytail: swapped in place so every reader by id agrees; restored on reset.
  const atlasOrig = { ...atlas };
  let atlasNow = $derived(invitee ? fromVendor(atlasOrig, invitee) : atlasOrig);
  $effect.pre(() => { Object.assign(atlas, atlasNow); });
  let at = $derived(totals(atlasNow));
  let atOpen = $derived(atlasNow.invoices.filter((i) => i.balance > 0).length);
  $effect(() => { history.replaceState(null, '', wid ? '#' + wid : location.pathname); });
  let w = $derived(wholesalers.find((x) => x.id === wid));
  const g = grandTotals();
  const count = (kind) => wholesalers.flatMap((x) => x.invoices).filter((i) => i.balance && (kind === 'open' || status(i).kind === kind)).length;
  const rows = wholesalers.map((x) => ({ ...x, t: totals(x), od: x.invoices.filter((i) => i.balance && status(i).kind === 'overdue').length }));
</script>
{#if onboarding}
  <Onboarding vendor={invitee} />
{:else}
<div class="shell">
  <SideNav {persona} company={persona === 'wh' ? 'Atlas Wholesale Foods' : invitee ? invitee.name : 'Galaxy Electronics Pvt. Ltd.'} />
  <main class="box stack">
    <header class="row">
      {#if w && persona === 'rt'}
        <button class="link h24 crumb" onclick={() => (wid = null)}>Home</button>
        <Icon name="chevR" size={20} color="var(--muted)" />
        <h1 class="h24">{w.name}</h1>
      {:else}
        <h1 class="h24">{persona === 'wh' ? 'Vendors' : 'Home'}</h1>
      {/if}
    </header>
    <div class="body">
      {#if persona === 'wh'}
        <Vendors />
      {:else if w}
        {#key wid}<Profile {wid} />{/key}
      {:else if invitee}
        <div class="list stack">
          <div class="boxes">
            <div class="card bx stack"><span class="m muted">Total due</span><Amt v={at.due} size={24} weight={450} /><span class="small muted">{atOpen ? `${atOpen} invoice${atOpen > 1 ? 's' : ''} across 1 wholesaler` : 'No invoices yet'}</span></div>
            <div class="card bx stack" class:od={at.overdue > 0}><span class="m" class:muted={!at.overdue}>Total overdue</span><Amt v={at.overdue} size={24} weight={450} /><span class="small" class:muted={!at.overdue}>{at.overdue ? 'Past due date' : 'Nothing overdue'}</span></div>
          </div>
          <table class="tbl">
            <thead><tr><th>Wholesaler</th><th>Due</th><th>Overdue</th><th style="width:56px"><span class="sr">View details</span></th></tr></thead>
            <tbody>
              <tr class="click" onclick={() => (wid = 'atlas')}>
                <td><span class="row" style="gap:12px"><Avatar color={atlas.color} /><span class="m">{atlas.name}</span></span></td>
                <td><Amt v={at.due} /></td>
                <td>{#if at.overdue}<Amt v={at.overdue} color="var(--red)" />{:else}<span class="muted">None</span>{/if}</td>
                <td><button class="chev" aria-label="View details for {atlas.name}" onclick={(e) => { e.stopPropagation(); wid = 'atlas'; }}><Icon name="chevR" size={20} color="var(--purple)" /></button></td>
              </tr>
            </tbody>
          </table>
        </div>
      {:else if empty}
        <div class="list stack">
          <div class="boxes">
            <div class="card bx stack"><span class="m muted">Total due</span><Amt v={0} size={24} weight={450} /><span class="small muted">No invoices yet</span></div>
            <div class="card bx stack"><span class="m muted">Total overdue</span><Amt v={0} size={24} weight={450} /><span class="small muted">Nothing overdue</span></div>
          </div>
          <div class="card empty stack"><Icon name="building" size={32} color="var(--muted)" /><span class="m">No wholesalers yet</span><span class="muted">When a wholesaler invites you to Fuse360, they show up here.</span></div>
        </div>
      {:else}
        <div class="list stack">
          <div class="boxes">
            <div class="card bx stack"><span class="m muted">Total due</span><Amt v={g.due} size={24} weight={450} /><span class="small muted">{count('open')} invoices across {wholesalers.length} wholesalers</span></div>
            <div class="card bx stack" class:od={g.overdue > 0}><span class="m">Total overdue</span><Amt v={g.overdue} size={24} weight={450} /><span class="small">{g.overdue ? `${count('overdue')} invoices past due date` : 'Nothing overdue'}</span></div>
          </div>
          <table class="tbl">
            <thead><tr><th>Wholesaler</th><th>Due</th><th>Overdue</th><th style="width:56px"><span class="sr">View details</span></th></tr></thead>
            <tbody>
              {#each rows as r}
                <tr class="click" onclick={() => (wid = r.id)}>
                  <td><span class="row" style="gap:12px"><Avatar color={r.color} /><span class="m">{r.name}</span></span></td>
                  <td><Amt v={r.t.due} /></td>
                  <td>{#if r.t.overdue}<span class="stack"><Amt v={r.t.overdue} color="var(--red)" /><span class="small red">{r.od} invoice{r.od > 1 ? 's' : ''}</span></span>{:else}<span class="muted">None</span>{/if}</td>
                  <td><button class="chev" aria-label="View details for {r.name}" onclick={(e) => { e.stopPropagation(); wid = r.id; }}><Icon name="chevR" size={20} color="var(--purple)" /></button></td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {/if}
    </div>
  </main>
</div>
{/if}
<DemoBar bind:persona onreset={reset} onfill={fill} />
<SmallScreen />
<style>
  .shell { display: flex; gap: 16px; padding: 0 16px 0 16px; min-width: 1280px; }
  .box { flex: 1; min-width: 0; height: calc(100vh - 32px); margin: 16px 0; background: var(--white); border-radius: 16px; overflow: hidden; }
  header { height: 64px; padding: 0 16px; border-bottom: 1px solid var(--line); flex-shrink: 0; }
  .crumb { color: var(--muted); }
  .crumb:hover { color: var(--purple); }
  .body { flex: 1; min-height: 0; overflow: auto; position: relative; }
  .list { padding: 20px 24px 32px; gap: 20px; }
  .boxes { display: grid; grid-template-columns: repeat(2, minmax(0, 320px)); gap: 16px; }
  .bx { padding: 20px; gap: 8px; }
  .bx.od { background: var(--r-tint); border-color: var(--r-line); color: var(--red); }
  .chev { display: grid; place-items: center; width: 32px; height: 32px; border: 0; border-radius: 8px; background: none; }
  .chev:hover { background: var(--p-tint); }
  .empty { align-items: center; justify-content: center; gap: 8px; padding: 64px 24px; text-align: center; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
</style>
