<script>
  import Avatar from '../Avatar.svelte';
  import Icon from '../Icon.svelte';
  import Signed from './Signed.svelte';
  import InvPills from './InvPills.svelte';
  import CreditBar from './CreditBar.svelte';
  import VendorDrawer from './VendorDrawer.svelte';
  import InviteModal from './InviteModal.svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import { demo, invite } from '../../connect.svelte.js';
  import { vendors } from '../../ws.js';
  let q = $state('');
  let asc = $state(true);
  let open = $state(null);
  const sel = new SvelteSet();
  let inviting = $state(null); // list of vendors in the invite modal
  const st = (v) => demo.status[v.id];
  let pickable = $derived(rows.filter((v) => !st(v)));
  let toast = $state('');
  let allOn = $derived(pickable.length > 0 && pickable.every((v) => sel.has(v.id)));
  let someOn = $derived(!allOn && pickable.some((v) => sel.has(v.id)));
  const toggleAll = () => (allOn ? pickable.forEach((v) => sel.delete(v.id)) : pickable.forEach((v) => sel.add(v.id)));
  const toggle = (id) => (sel.has(id) ? sel.delete(id) : sel.add(id));
  function sent(n) {
    invite(inviting);
    inviting = null; open = null; sel.clear();
    toast = `Invite sent to ${n} vendor${n > 1 ? 's' : ''}. Switch to RT to see it.`;
    setTimeout(() => (toast = ''), 3000);
  }
  let rows = $derived(vendors.filter((v) => v.name.toLowerCase().includes(q.trim().toLowerCase())).sort((a, b) => (asc ? 1 : -1) * a.name.localeCompare(b.name)));
</script>
<div class="wrap stack">
  <div class="bar row between">
    {#if sel.size}
      <span class="count row">{sel.size} selected<button class="link clr" onclick={() => sel.clear()}>Clear</button></span>
      <button class="btn" onclick={() => (inviting = [...sel].map((id) => vendors.find((v) => v.id === id)))}>Invite to Fuse360</button>
    {:else}
    <span class="count">{vendors.length} vendors</span>
    <div class="row tools">
      <label class="search row"><img src="figma/ws/search.svg" width="20" height="20" alt="" /><input bind:value={q} placeholder="Search by vendor name" aria-label="Search by vendor name" /></label>
      <span class="vr" aria-hidden="true"></span>
      <button class="ibtn" aria-label="Filter"><img src="figma/ws/filter.svg" width="24" height="24" alt="" /></button>
      <button class="btn">Add vendor</button>
    </div>
    {/if}
  </div>
  <div class="tblwrap">
    <table class="tbl">
      <thead>
        <tr>
          <th class="cb"><input type="checkbox" checked={allOn} indeterminate={someOn} disabled={!pickable.length} onchange={toggleAll} aria-label="Select all vendors not yet invited" /></th>
          <th aria-sort={asc ? 'ascending' : 'descending'}><button class="sort" onclick={() => (asc = !asc)}>Vendor name<img src="figma/ws/sort.svg" width="10" height="16" alt="" class:desc={!asc} /></button></th>
          <th style="width:210px">Total due (SR)</th>
          <th style="width:210px">Amount overdue (SR)</th>
          <th style="width:160px">Due invoices</th>
          <th style="width:140px">Fuse360</th>
          <th style="width:300px">Credit limit</th>
          <th style="width:60px"><span class="sr">View details</span></th>
        </tr>
      </thead>
      <tbody>
        {#each rows as v (v.id)}
          <tr class="click" class:on={sel.has(v.id)} onclick={() => (open = v)}>
            <td class="cb" onclick={(e) => e.stopPropagation()} title={st(v) ? `Already ${st(v)}` : undefined}><input type="checkbox" checked={sel.has(v.id)} disabled={!!st(v)} onchange={() => toggle(v.id)} aria-label={st(v) ? `${v.name}, already ${st(v)}` : `Select ${v.name}`} /></td>
            <td><span class="row name"><Avatar color={v.color} /><span class="stack grow"><span class="ell">{v.name}</span><span class="muted">{v.area}</span></span></span></td>
            <td><Signed v={v.due} /></td>
            <td><Signed v={v.overdue} /></td>
            <td><InvPills full={v.full} partial={v.partial} /></td>
            <td>{#if st(v)}<span class="fs {st(v)}">{st(v) === 'joined' ? 'Joined' : 'Invited'}</span>{:else}<span class="fs">Not invited</span>{/if}</td>
            <td><CreditBar left={v.left} limit={v.limit} /></td>
            <td><button class="chev" aria-label="View details for {v.name}" onclick={(e) => { e.stopPropagation(); open = v; }}><Icon name="chevR" size={24} color="var(--purple)" /></button></td>
          </tr>
        {:else}
          <tr><td colspan="8" class="none muted">No vendors match "{q}"</td></tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
{#if inviting}<InviteModal list={inviting} onclose={() => (inviting = null)} onsent={sent} />{/if}
{#if toast}<div class="toast" role="status">{toast}</div>{/if}
{#if open}<VendorDrawer v={open} status={st(open)} onclose={() => (open = null)} oninvite={() => (inviting = [open])} />{/if}
<style>
  .wrap { padding: 16px; gap: 12px; font-size: 16px; line-height: 24px; letter-spacing: -0.32px; }
  .count { font-size: 18px; line-height: 28px; letter-spacing: -0.36px; }
  .tools { gap: 16px; }
  .search { width: 360px; height: 40px; padding: 0 12px; border: 1px solid var(--field); border-radius: 8px; background: var(--white); }
  .search input { flex: 1; min-width: 0; border: 0; outline: 0; font: inherit; color: var(--text); background: none; }
  .search input::placeholder { color: var(--muted); }
  .search:focus-within { border-color: var(--purple); }
  .vr { width: 1px; height: 24px; background: var(--line2); }
  .tools .btn { font-size: 16px; }
  .ibtn { display: grid; place-items: center; width: 40px; height: 40px; border: 1px solid var(--purple); border-radius: 8px; background: var(--white); }
  .ibtn:hover { background: var(--p-tint); }
  .tblwrap { border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
  .tbl { border: 0; border-radius: 0; table-layout: fixed; }
  .tbl th { padding: 0 16px; }
  .tbl td { height: 68px; padding: 0 16px; }
  .tbl tbody tr:first-child td { border-top: 1px solid var(--line); }
  .sort { display: inline-flex; align-items: center; gap: 2px; border: 0; background: none; padding: 2px 4px; margin-left: -4px; border-radius: 4px; color: inherit; font: inherit; }
  .sort:hover { background: var(--line); }
  .desc { transform: scaleY(-1); }
  .name { gap: 12px; min-width: 0; }
  .ell { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .chev { display: grid; place-items: center; width: 32px; height: 32px; border: 0; border-radius: 8px; background: none; margin-left: auto; }
  .chev:hover { background: var(--p-tint); }
  .none { text-align: center; }
  .bar { min-height: 40px; }
  .bar > .btn { font-size: 16px; }
  .clr { margin-left: 8px; font-size: 16px; }
  .tbl th.cb, .tbl td.cb { width: 48px; padding: 0 0 0 16px; }
  .cb input:disabled { cursor: not-allowed; opacity: 0.4; }
  .fs { display: inline-flex; padding: 2px 8px; border-radius: 4px; font-size: 12px; line-height: 16px; font-weight: 450; background: var(--surf); color: var(--sub); }
  .fs.invited { background: var(--a-tint); color: var(--amber); }
  .fs.joined { background: var(--g-tint); color: var(--green); }
  .cb input { width: 16px; height: 16px; margin: 0; accent-color: var(--purple); cursor: pointer; vertical-align: middle; }
  .tbl tr.on td { background: var(--p-wash); }
  .toast { position: fixed; top: 24px; left: 50%; transform: translateX(-50%); z-index: 1700; background: var(--text); color: var(--white); padding: 12px 20px; border-radius: 8px; font-weight: 450; box-shadow: 0 8px 24px rgb(17 17 17 / 0.16); }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
</style>
