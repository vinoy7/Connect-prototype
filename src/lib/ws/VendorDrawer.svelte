<script>
  import Avatar from '../Avatar.svelte';
  import Icon from '../Icon.svelte';
  import Signed from './Signed.svelte';
  import InvPills from './InvPills.svelte';
  import CreditBar from './CreditBar.svelte';
  import { money } from '../../data.js';
  let { v, status, onclose, oninvite } = $props();
  let panel;
  const invCount = $derived(v.full + v.partial);
  const details = $derived([['Tax identification number', v.tin], ['License number', v.license], ['Address', v.address]]);
  const owner = $derived([['Owner name', v.owner], ['Orders mobile number', v.phone], ["Owner's mobile number", v.phone], ['Email', v.email]]);
  $effect(() => { panel.focus(); });
</script>
<svelte:window onkeydown={(e) => e.key === 'Escape' && !document.querySelector('dialog[open]') && onclose()} />
<div class="scrim" onclick={onclose} aria-hidden="true"></div>
<div class="drawer stack" role="dialog" aria-modal="true" aria-labelledby="vd-title" tabindex="-1" bind:this={panel}>
  <header class="row between">
    <h2 id="vd-title" class="h20">Vendor details</h2>
    <button class="x" aria-label="Close" onclick={onclose}><img src="figma/close.svg" width="24" height="24" alt="" /></button>
  </header>
  <div class="body stack">
    <div class="sec hero stack">
      <Avatar color={v.color} size={44} />
      <div class="stack"><span class="h16">{v.name}</span><span class="muted">{v.area}</span></div>
    </div>

    <section class="stack">
      <h3>Invoices</h3>
      <div class="sec stack g12">
        <div class="row between top">
          <div class="stack g2"><span>{invCount ? `${invCount} invoice${invCount > 1 ? 's' : ''}` : 'No due invoices'}</span>{#if invCount}<InvPills full={v.full} partial={v.partial} />{/if}</div>
          <button class="link">View all invoices<Icon name="chevR" size={16} color="var(--purple)" /></button>
        </div>
        <div class="tiles">
          <div class="tile row"><img src="figma/ws/due.svg" width="40" height="40" alt="" /><div class="stack grow"><span class="muted">Total due</span><span class="m"><Signed v={v.due} prefix="SR " /></span></div></div>
          <div class="tile row" class:od={v.overdue > 0}><img src="figma/ws/overdue.svg" width="40" height="40" alt="" /><div class="stack grow"><span class="muted">Amount overdue</span><span class="m"><Signed v={v.overdue} prefix="SR " /></span></div></div>
        </div>
      </div>
    </section>

    <section class="stack">
      <h3>Credit limit usage</h3>
      <div class="sec cu"><CreditBar left={v.left} limit={v.limit} big /></div>
    </section>

    <section class="stack">
      <h3>Vendor details</h3>
      <dl class="sec stack">
        <div class="f"><dt>Category</dt><dd class="row cat">{v.category[0]}<span class="dot" aria-hidden="true"></span>{v.category[1]}</dd></div>
        {#each details as [k, val]}<div class="f"><dt>{k}</dt><dd>{val}</dd></div>{/each}
        <div class="f"><dt>Credit limit</dt><dd>SR {money(v.limit)}</dd></div>
        <div class="f"><dt>Credit period</dt><dd>{v.period} days</dd></div>
        <div class="f"><dt>Attachments</dt><dd><span class="att"><img src={v.attachment} alt="Business license" /><span class="ok"><img src="figma/ws/tick.svg" width="20" height="20" alt="" /></span></span></dd></div>
      </dl>
    </section>

    <section class="stack">
      <h3>Owner details</h3>
      <dl class="sec stack">{#each owner as [k, val]}<div class="f"><dt>{k}</dt><dd>{val}</dd></div>{/each}</dl>
    </section>

    <section class="stack">
      <h3>Edit history</h3>
      <ol class="sec hist">
        {#each v.history as [who, act, when, changes, remark], i}
          <li class="row ev" class:last={i === v.history.length - 1}>
            <span class="rail stack"><span class="ic"><img src="figma/ws/{act === 'created' ? 'hist-add' : 'hist-edit'}.svg" width="16" height="16" alt="" /></span></span>
            <div class="stack grow g4">
              <span class="who"><b>{who}</b> <span class="muted">{act} on {when}</span></span>
              {#if changes}
                <div class="chg stack">{#each changes as [f, from, to]}<span class="row wrapr"><span class="muted">{f}:</span><span class="tag">{from}</span><img src="figma/ws/arrow.svg" width="16" height="16" alt="" /><span class="tag">{to}</span></span>{/each}</div>
              {/if}
              {#if remark}<div class="chg"><span class="muted">Remarks:</span> {remark}</div>{/if}
            </div>
          </li>
        {/each}
      </ol>
    </section>
  </div>
  <footer class="row">{#if status}<span class="fsnote muted">{status === 'joined' ? 'Joined Fuse360' : 'Invite sent'}</span>{:else}<button class="btn tert" onclick={oninvite}>Invite to Fuse360</button>{/if}<button class="btn">Edit</button></footer>
</div>
<style>
  .scrim { position: fixed; inset: 0; z-index: 1600; background: rgba(38, 38, 38, 0.24); animation: fade 0.3s ease; }
  .drawer { position: fixed; top: 0; right: 0; bottom: 0; z-index: 1601; width: 508px; background: var(--bg); box-shadow: -8px 0 24px rgba(0, 0, 0, 0.08); outline: none; animation: slide 0.3s cubic-bezier(0.16, 1, 0.3, 1); font-size: 16px; line-height: 24px; letter-spacing: -0.32px; }
  @keyframes slide { from { transform: translateX(100%); } }
  @keyframes fade { from { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .drawer, .scrim { animation: none; } }
  header { padding: 16px; background: var(--white); border-bottom: 1px solid var(--line); flex-shrink: 0; z-index: 1; }
  .x { display: grid; place-items: center; padding: 2px; border: 0; border-radius: 8px; background: none; }
  .x:hover { background: var(--surf); }
  .body { flex: 1; min-height: 0; overflow: auto; padding: 16px; gap: 16px; }
  section { gap: 4px; }
  h3 { font-size: 16px; line-height: 24px; padding: 0 12px; }
  .sec { background: var(--white); border: 1px solid var(--surf); border-radius: 12px; padding: 16px; margin: 0; }
  .hero { align-items: center; gap: 12px; padding: 24px 16px; text-align: center; }
  .g2 { gap: 2px; align-items: flex-start; }
  .g4 { gap: 4px; }
  .g12 { gap: 12px; padding: 12px; }
  .top { align-items: flex-start; }
  .tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .tile { gap: 12px; padding: 8px 12px; border: 1px solid var(--line); border-radius: 8px; background: var(--white); }
  .tile.od { background: var(--r-wash); border-color: var(--r-wash-line); }
  .cu { padding: 16px 12px 12px; }
  dl.sec { gap: 16px; }
  .f { display: flex; flex-direction: column; gap: 4px; }
  .f + .f { border-top: 1px solid var(--surf); padding-top: 16px; }
  dt { color: var(--muted); }
  dd { margin: 0; font-weight: 450; }
  .cat { gap: 8px; }
  .dot { width: 4px; height: 4px; border-radius: 50%; background: var(--muted); }
  .att { position: relative; display: block; width: 140px; height: 120px; border: 2px solid var(--white); border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02), 0 0 6px rgba(0, 0, 0, 0.04); }
  .att > img { width: 100%; height: 100%; object-fit: cover; }
  .ok { position: absolute; right: 8px; bottom: 8px; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--green); }
  .hist { list-style: none; }
  .ev { align-items: stretch; gap: 8px; }
  .ev:not(.last) > div { padding-bottom: 24px; }
  .rail { align-items: center; position: relative; }
  .ev:not(.last) .rail::after { content: ''; flex: 1; width: 1px; background: var(--line2); }
  .ic { display: grid; place-items: center; padding: 6px; border: 1px solid var(--line2); border-radius: 50%; background: var(--white); }
  .who { padding-top: 4px; }
  b { font-weight: 450; }
  .chg { padding: 8px 12px; border: 1px solid var(--line); border-radius: 8px; gap: 8px; }
  .wrapr { flex-wrap: wrap; gap: 8px; }
  .tag { padding: 2px 4px; border: 1px solid var(--line); border-radius: 4px; background: var(--surf); font-size: 12px; line-height: 16px; font-weight: 450; }
  footer { justify-content: flex-end; padding: 16px; background: var(--white); border-top: 1px solid var(--line); flex-shrink: 0; }
  footer { gap: 12px; }
  footer .btn { font-size: 16px; }
  .fsnote { margin-right: auto; }
  .btn.tert { margin-right: auto; }
  .btn.tert { background: none; border-color: transparent; color: var(--purple); }
  .btn.tert:hover { background: var(--p-tint); filter: none; }
</style>
