<script>
  // N single-digit boxes, 48px cells per F360-onboarding OtpInput. Masked digits show as an 8px dot. Auto-advance, backspace, paste.
  let { n = 4, value = $bindable(''), mask = false, label, invalid = false, autofocus = false } = $props();
  import { generatePath } from '@lisse/core';
  const SQ = generatePath(48, 48, { radius: 8, smoothing: 0.6 }); // focus ring shape, same as the cells
  const maskId = $props.id();
  let els = $state([]);
  // One shared focus ring that glides between cells (F360-onboarding OtpInput). Hidden while invalid.
  let focused = $state(-1);
  let slot = $state(0); // last focused cell; the ring parks here while hidden
  $effect(() => { if (focused >= 0) slot = focused; });
  let ringOn = $derived(focused >= 0 && !invalid);
  let digits = $derived(Array.from({ length: n }, (_, i) => value[i] || ''));
  function set(i, d) {
    const a = digits.slice(); a[i] = d; value = a.join('').slice(0, n);
  }
  function input(i, e) {
    const d = e.target.value.replace(/\D/g, '');
    if (d.length > 1) { value = (value.slice(0, i) + d).slice(0, n); els[Math.min(value.length, n - 1)]?.focus(); return; }
    e.target.value = d; set(i, d);
    if (d && i < n - 1) els[i + 1].focus();
  }
  function key(i, e) {
    if (e.key === 'Backspace' && !digits[i] && i > 0) { e.preventDefault(); set(i - 1, ''); els[i - 1].focus(); }
    if (e.key === 'ArrowLeft' && i > 0) els[i - 1].focus();
    if (e.key === 'ArrowRight' && i < n - 1) els[i + 1].focus();
  }
  export function focus() { els[Math.min(value.length, n - 1)]?.focus(); }
  $effect(() => { if (autofocus) els[0]?.focus(); });
</script>
<div class="boxes" role="group" aria-label={label}>
  {#each digits as d, i}
    <span class="cell">
      <input bind:this={els[i]} class="box" class:bad={invalid} class:mask value={d} oninput={(e) => input(i, e)} onkeydown={(e) => key(i, e)} onfocus={(e) => { focused = i; e.target.select(); }} onblur={() => (focused = -1)}
        inputmode="numeric" autocomplete={i === 0 ? 'one-time-code' : 'off'} maxlength={n} aria-label="{label} digit {i + 1}" aria-invalid={invalid} type={mask ? 'password' : 'text'} />
      {#if mask && d}<span class="dot" aria-hidden="true"></span>{/if}
    </span>
  {/each}
  <svg class="ring" class:on={ringOn} data-sq="off" style="transform: translateX({slot * 56}px)" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
    <defs><mask id="ring-{maskId}" maskUnits="userSpaceOnUse" x="-4" y="-4" width="56" height="56"><rect x="-4" y="-4" width="56" height="56" fill="white" /><path d={SQ} fill="black" /></mask><clipPath id="ringc-{maskId}"><path d={SQ} /></clipPath></defs>
    <path d={SQ} fill="none" stroke="#623cea" stroke-width="5" opacity="0.2" mask="url(#ring-{maskId})" />
    <path d={SQ} fill="none" stroke="#623cea" stroke-width="2" clip-path="url(#ringc-{maskId})" />
  </svg>
</div>
<style>
  .boxes { position: relative; display: flex; gap: 8px; }
  .cell { position: relative; display: block; }
  .box { width: 48px; height: 48px; border: 1px solid var(--field); border-radius: 8px; background: var(--white); text-align: center; font: inherit; font-size: 20px; line-height: 28px; color: var(--text); outline: none; padding: 0; caret-color: var(--text); transition: border-color 0.15s, box-shadow 0.15s; }
  .box.bad { border-color: #ef4444; box-shadow: none; }
  .box.mask { color: transparent; }
  /* hidden: jump into place instantly and fade out; visible: fade in after the other field's ring is gone, then slide */
  .ring { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; opacity: 0; transition: opacity 180ms ease 0ms, transform 0ms; }
  .ring.on { opacity: 1; transition: opacity 180ms ease 180ms, transform 220ms cubic-bezier(0.32, 0.72, 0, 1); }
  @media (prefers-reduced-motion: reduce) { .ring, .ring.on { transition: none; } }
  .dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: var(--text); pointer-events: none; }
</style>
