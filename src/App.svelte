<script>
  import SideNav from './lib/SideNav.svelte';
  import Avatar from './lib/Avatar.svelte';
  import Amt from './lib/Amt.svelte';
  import Icon from './lib/Icon.svelte';
  import Profile from './Profile.svelte';
  import { wholesalers, totals, status, grandTotals } from './data.js';
  // Route by hash: '' = table, '#atlas' = that wholesaler's profile.
  const hashId = () => (wholesalers.some((w) => '#' + w.id === location.hash) ? location.hash.slice(1) : null);
  let wid = $state(hashId());
  $effect(() => { history.replaceState(null, '', wid ? '#' + wid : location.pathname); });
  let w = $derived(wholesalers.find((x) => x.id === wid));
  const g = grandTotals();
  const count = (kind) => wholesalers.flatMap((x) => x.invoices).filter((i) => i.balance && status(i).kind === kind).length;
  const rows = wholesalers.map((x) => ({ ...x, t: totals(x), od: x.invoices.filter((i) => i.balance && status(i).kind === 'overdue').length }));
</script>
<div class="shell">
  <SideNav />
  <main class="box stack">
    <header class="row">
      {#if w}
        <button class="link h24 crumb" onclick={() => (wid = null)}>Connect</button>
        <Icon name="chevR" size={20} color="var(--muted)" />
        <h1 class="h24">{w.name}</h1>
      {:else}
        <h1 class="h24">Connect</h1>
      {/if}
    </header>
    <div class="body">
      {#if w}
        {#key wid}<Profile {wid} />{/key}
      {:else}
        <div class="list stack">
          <div class="boxes">
            <div class="card bx stack"><span class="m muted">Total due</span><Amt v={g.due} size={24} weight={500} /><span class="small muted">{count('due')} invoices across {wholesalers.length} wholesalers</span></div>
            <div class="card bx stack" class:od={g.overdue > 0}><span class="m">Total overdue</span><Amt v={g.overdue} size={24} weight={500} /><span class="small">{g.overdue ? `${count('overdue')} invoices past due date` : 'Nothing overdue'}</span></div>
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
<style>
  .shell { display: flex; gap: 16px; padding: 0 16px 0 16px; min-width: 1280px; }
  .box { flex: 1; min-width: 0; height: calc(100vh - 32px); margin: 16px 0; background: var(--white); border-radius: 16px; overflow: hidden; }
  header { height: 64px; padding: 0 16px; border-bottom: 1px solid var(--line); flex-shrink: 0; }
  .crumb { color: var(--muted); }
  .crumb:hover { color: var(--purple); }
  .body { flex: 1; min-height: 0; overflow: auto; position: relative; }
  .list { padding: 20px 24px 32px; gap: 20px; }
  .boxes { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
  .bx { padding: 20px; gap: 8px; }
  .bx.od { background: var(--r-tint); border-color: var(--r-line); color: var(--red); }
  .chev { display: grid; place-items: center; width: 32px; height: 32px; border: 0; border-radius: 8px; background: none; }
  .chev:hover { background: var(--p-tint); }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
</style>
