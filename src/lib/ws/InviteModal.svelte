<script>
  import Avatar from '../Avatar.svelte';
  // Seychelles mobile: +248 then 7 digits.
  let { list, onclose, onsent } = $props();
  let dlg;
  let phones = $state(Object.fromEntries(list.map((v) => [v.id, v.phone.replace('+248', '').trim()])));
  let editing = $state(null);
  let draft = $state('');
  let err = $state('');
  $effect(() => { dlg.showModal(); });
  const fmt = (d) => `+248 ${d}`;
  function edit(id) { editing = id; draft = phones[id]; err = ''; }
  function save() {
    if (!/^\d{7}$/.test(draft)) { err = 'Enter a 7-digit mobile number'; return; }
    phones[editing] = draft; editing = null;
  }
  function key(e) {
    if (e.key === 'Enter') { e.preventDefault(); save(); }
    if (e.key === 'Escape') { e.preventDefault(); editing = null; }
  }
  function send() {
    list.forEach((v) => (v.phone = fmt(phones[v.id]))); // ponytail: plain mutation, drawer re-reads on open
    onsent(list.length);
  }
</script>
<dialog bind:this={dlg} class="inv" aria-labelledby="inv-title" onclose={onclose} onclick={(e) => e.target === dlg && dlg.close()}>
  <div class="stack">
    <header class="stack">
      <h2 id="inv-title" class="h20">Invite to Fuse360</h2>
      <p class="muted">{list.length} vendor{list.length > 1 ? 's' : ''} will get an SMS invite to join Fuse360. Check the numbers before sending.</p>
    </header>
    <div class="list">
      <div class="hd row"><span class="grow">Vendor</span><span class="ph">Mobile number</span></div>
      {#each list as v (v.id)}
        <div class="it row">
          <span class="row grow nm"><Avatar color={v.color} size={32} /><span class="ell">{v.name}</span></span>
          <span class="ph">
            {#if editing === v.id}
              <span class="stack g4">
                <span class="row g8">
                  <label class="fld row" class:bad={err}><span class="muted">+248</span><input bind:value={draft} oninput={() => { draft = draft.replace(/\D/g, '').slice(0, 7); err = ''; }} onkeydown={key} inputmode="numeric" maxlength="7" aria-label="Mobile number for {v.name}" aria-invalid={!!err} aria-describedby={err ? 'inv-err' : undefined} autofocus /></label>
                  <button class="link" onclick={save}>Save</button>
                </span>
                {#if err}<span id="inv-err" class="small red">{err}</span>{/if}
              </span>
            {:else}
              <span class="row g8"><span class="num">{fmt(phones[v.id])}</span><button class="edit" aria-label="Edit mobile number for {v.name}" disabled={!!editing} onclick={() => edit(v.id)}><img src="figma/ws/hist-edit.svg" width="16" height="16" alt="" /></button></span>
            {/if}
          </span>
        </div>
      {/each}
    </div>
    <footer class="row">
      <button class="btn ghost" onclick={() => dlg.close()}>Cancel</button>
      <button class="btn" disabled={!!editing} onclick={send}>Send invite{list.length > 1 ? 's' : ''}</button>
    </footer>
  </div>
</dialog>
<style>
  .inv { width: 640px; max-width: calc(100vw - 32px); border-radius: 16px; background: var(--white); font-size: 16px; line-height: 24px; letter-spacing: -0.32px; }
  .inv::backdrop { background: rgb(38 38 38 / 0.24); }
  header { gap: 4px; padding: 24px 24px 16px; }
  .list { margin: 0 24px; border: 1px solid var(--line); border-radius: 8px; max-height: 360px; overflow: auto; }
  .hd { position: sticky; top: 0; z-index: 1; background: var(--surf); color: var(--muted); font-size: 12px; line-height: 16px; font-weight: 450; padding: 12px 16px; }
  .it { padding: 12px 16px; border-top: 1px solid var(--line); min-height: 64px; }
  .nm { gap: 12px; }
  .ell { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ph { width: 240px; flex-shrink: 0; }
  .g4 { gap: 4px; }
  .g8 { gap: 8px; }
  .edit { display: grid; place-items: center; width: 32px; height: 32px; border: 0; border-radius: 8px; background: none; }
  .edit:hover:not(:disabled) { background: var(--p-tint); }
  .edit:disabled { opacity: 0.4; cursor: not-allowed; }
  .fld { gap: 8px; height: 40px; width: 160px; padding: 0 12px; border: 1px solid var(--line2); border-radius: 8px; }
  .fld:focus-within { border-color: var(--purple); }
  .fld.bad { border-color: var(--red); }
  .fld input { width: 100%; min-width: 0; border: 0; outline: 0; font: inherit; color: var(--text); background: none; font-variant-numeric: tabular-nums; }
  .red { color: var(--red); }
  footer { justify-content: flex-end; gap: 12px; padding: 24px; }
  footer .btn { font-size: 16px; }
</style>
