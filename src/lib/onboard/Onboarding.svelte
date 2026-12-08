<script>
  // Invitee onboarding on the RT side: invite SMS -> OTP -> create PIN -> setting up -> account ready.
  // Split layout + PIN / loading / success ported from F360-onboarding. OTP restyled to match (4 digits, any code passes).
  import { cubicOut } from 'svelte/easing';
  import CodeBoxes from './CodeBoxes.svelte';
  import RagLoader from './RagLoader.svelte';
  import RightPanel from './RightPanel.svelte';
  import { demo, join } from '../../connect.svelte.js';
  let { vendor, wholesaler = 'Atlas Wholesale Foods' } = $props();
  let otp = $state('');
  let otpErr = $state('');
  let busy = $state(false);
  let wait = $state(30);
  let pin = $state('');
  let pin2 = $state('');
  let pinErr = $state('');
  let pin2Err = $state('');
  let toast = $state('');
  let pin2Box = $state();
  let caption = $state('Setting things up for you');
  const go = (s) => (demo.stage = s);

  // Clear errors as soon as the user types again.
  $effect(() => { if (pin) pinErr = ''; });
  $effect(() => { if (otp) otpErr = ''; });
  // Confirm filled: match -> clear error, mismatch -> wipe and refocus (as in F360-onboarding).
  $effect(() => {
    if (pin2.length < 4) { if (pin2) pin2Err = ''; return; }
    if (pin2 !== pin) { pin2Err = "PINs don't match"; pin2 = ''; pin2Box?.focus(); } else pin2Err = '';
  });

  $effect(() => {
    if (demo.stage !== 'otp' || wait <= 0) return;
    const t = setTimeout(() => wait--, 1000);
    return () => clearTimeout(t);
  });
  // ponytail: 2.5s per caption (source uses 5s) so the demo doesn't drag.
  $effect(() => {
    if (demo.stage !== 'loading') return;
    caption = 'Setting things up for you';
    const t1 = setTimeout(() => (caption = 'Almost done'), 2500);
    const t2 = setTimeout(() => go('ready'), 5000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  });
  function resend() {
    wait = 30; otp = ''; otpErr = '';
    toast = `OTP sent again to ${demo.phone}`;
    setTimeout(() => (toast = ''), 4000);
  }
  function verify() {
    if (otp.length < 4) { otpErr = 'Enter the 4-digit OTP'; return; }
    busy = true; // ponytail: any 4 digits pass in the demo
    setTimeout(() => { busy = false; go('pin'); }, 900);
  }
  function makePin() {
    if (!pin) { pinErr = 'PIN required'; return; }
    if (pin.length < 4) { pinErr = 'PIN must be 4 digits'; return; }
    if (!pin2) { pin2Err = 'Re-enter the PIN'; return; }
    if (pin2 === pin) go('loading');
  }
  const captionOut = () => ({ duration: 440, easing: cubicOut, css: (t) => `opacity:${t}; filter: blur(${(1 - t) * 8}px);` });
</script>

{#if demo.stage === 'sms'}
  <div class="sms-page">
    <div class="phone stack" aria-label="Invite SMS on the vendor's phone">
      <div class="status row between"><span class="m">9:41</span><span class="sig" aria-hidden="true"></span></div>
      <div class="thread-head stack"><span class="sender-av" aria-hidden="true"></span><span class="small sub">VX_FSPAY</span></div>
      <div class="thread stack">
        <span class="when small muted">Today 9:41 AM</span>
        <p class="bubble">{wholesaler} has invited {vendor.name} to Fuse360. See your dues, statements and place orders online: <button class="sms-link" onclick={() => go('otp')}>fuse360.app/i/7KD2Q</button></p>
      </div>
      <div class="compose row"><span class="plus" aria-hidden="true">+</span><span class="field muted">iMessage</span></div>
    </div>
    <p class="hint muted">Tap the link in the SMS to continue</p>
  </div>
{:else}
  <div class="ob">
    <div class="left">
      <img src="./logo-fuse360.svg" width="92" height="26" alt="fuse360" class="logo" />
      {#if demo.stage === 'otp'}
        <section class="form g24" aria-labelledby="ob-t">
          <div class="intro"><h1 id="ob-t">Verify mobile number</h1><p class="muted">Enter the OTP we sent to <span class="txt">{demo.phone}</span></p></div>
          <div class="pf otp">
            <CodeBoxes n={4} bind:value={otp} label="OTP" invalid={!!otpErr} autofocus />
            {#if otpErr}<p class="err" role="alert">{otpErr}</p>{/if}
          </div>
          <div class="form g12">
            <button class="obtn" class:off={otp.length < 4} aria-disabled={otp.length < 4} disabled={busy} onclick={verify}>{#if busy}<span class="spin" aria-label="Verifying"></span>{:else}Verify{/if}</button>
            <div class="resend">
              {#if wait > 0}<span class="muted">Resend OTP in 00:{String(wait).padStart(2, '0')}</span>
              {:else}<button class="link" onclick={resend}>Resend OTP</button>{/if}
            </div>
          </div>
        </section>
      {:else if demo.stage === 'pin'}
        <section class="form g24" aria-labelledby="ob-t">
          <div class="intro"><h1 id="ob-t">Create 4-digit PIN</h1><p class="muted">PIN allows you to securely authorize important functions throughout the app</p></div>
          <div class="form g12">
            <div class="form g8">
              <div class="pf"><span class="lbl">New PIN</span><CodeBoxes n={4} bind:value={pin} mask label="New PIN" invalid={!!pinErr} autofocus />{#if pinErr}<p class="err" role="alert">{pinErr}</p>{/if}</div>
              <div class="pf"><span class="lbl">Confirm PIN</span><CodeBoxes bind:this={pin2Box} n={4} bind:value={pin2} mask label="Confirm PIN" invalid={!!pin2Err} />{#if pin2Err}<p class="err" role="alert">{pin2Err}</p>{/if}</div>
            </div>
            <button class="obtn" class:off={pin.length < 4 || pin2 !== pin} aria-disabled={pin.length < 4 || pin2 !== pin} onclick={makePin}>Continue</button>
          </div>
        </section>
      {:else if demo.stage === 'loading'}
        <section class="form g16 load" aria-live="polite">
          <div class="loader-fade"><RagLoader label={caption} /></div>
          <div class="cap-row">
            {#key caption}<p out:captionOut class="caption">{caption}</p>{/key}
          </div>
        </section>
      {:else if demo.stage === 'ready'}
        <section class="form g32" aria-labelledby="ob-t">
          <div class="form g16">
            <span class="ok s-item s-head"><img src="figma/ws/thumbs-up.svg" width="32" height="32" alt="" /></span>
            <h1 id="ob-t" class="s-item s-head">Your Fuse360 account is ready to use!</h1>
          </div>
          <button class="obtn s-item s-btn" onclick={join}>Continue</button>
        </section>
      {/if}
    </div>
    <RightPanel />
    {#if toast}<div class="toast" role="status">{toast}</div>{/if}
  </div>
{/if}

<style>
  /* split layout: left form column (42.386%) + illustration panel, per F360-onboarding */
  .ob { position: relative; height: 100vh; overflow: hidden; background: var(--white); font-size: 16px; line-height: 24px; letter-spacing: -0.32px; }
  .left { position: absolute; left: 0; top: 0; height: 100%; width: 42.386%; display: flex; align-items: center; justify-content: center; background: var(--white); }
  .logo { position: absolute; top: 24px; left: calc(50% - 160px); }
  .form { display: flex; flex-direction: column; width: 320px; }
  .form .form { width: 100%; }
  .g8 { gap: 8px; } .g12 { gap: 12px; } .g16 { gap: 16px; } .g24 { gap: 24px; } .g32 { gap: 32px; }
  .intro { display: flex; flex-direction: column; gap: 8px; }
  h1 { font-size: 24px; line-height: 36px; letter-spacing: -0.48px; font-weight: 450; color: var(--text); }
  .txt { color: var(--text); }
  .pf { display: flex; flex-direction: column; gap: 4px; min-height: 96px; }
  .pf.otp { min-height: 68px; } /* boxes + room for the error line */
  .lbl { font-weight: 450; color: var(--text); }
  .err { color: #ef4444; font-size: 12px; line-height: 16px; font-weight: 450; }
  .link { font-size: 16px; }
  .resend { display: flex; justify-content: center; }
  .obtn { width: 100%; height: 40px; padding: 0 16px; border: 0; border-radius: 8px; background: var(--purple); color: var(--white); font: inherit; font-weight: 450; display: inline-flex; align-items: center; justify-content: center; transition: background-color 0.15s; }
  .obtn:hover { background: #4e30bb; }
  .obtn.off, .obtn.off:hover { background: #d7ccff; cursor: not-allowed; }
  .obtn:disabled { cursor: progress; }
  .spin { width: 20px; height: 20px; border-radius: 50%; border: 2px solid rgba(255, 255, 255, 0.4); border-top-color: var(--white); animation: sp 0.8s linear infinite; }
  @keyframes sp { to { transform: rotate(360deg); } }
  .ok { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(to bottom, #15db7f, #0e8f53 130%); }
  .toast { position: fixed; top: 24px; left: 50%; transform: translateX(-50%); z-index: 1700; background: var(--text); color: var(--white); padding: 12px 20px; border-radius: 8px; font-weight: 450; box-shadow: 0 8px 24px rgb(17 17 17 / 0.16); }

  /* loading: loader fades in, caption wipes in blurred -> sharp (F360-onboarding LoadingScreen) */
  .load { align-items: center; }
  .loader-fade { animation: fadein 500ms cubic-bezier(0.23, 1, 0.32, 1) both; }
  .cap-row { position: relative; height: 28px; width: 100%; }
  @property --rp { syntax: '<length-percentage>'; inherits: false; initial-value: 0%; }
  .caption { position: absolute; inset: 0; text-align: center; font-size: 20px; line-height: 28px; font-weight: 450; color: var(--text); will-change: opacity, filter;
    -webkit-mask-image: linear-gradient(to right, #000 var(--rp), transparent calc(var(--rp) + 22%)); mask-image: linear-gradient(to right, #000 var(--rp), transparent calc(var(--rp) + 22%));
    -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; animation: cap-reveal 3000ms cubic-bezier(0.32, 0.72, 0, 1) 45ms both; }
  @keyframes cap-reveal { from { opacity: 0; filter: blur(8px); --rp: -22%; } to { opacity: 1; filter: blur(0); --rp: 120%; } }

  /* success: badge + heading dissolve in, button after */
  .s-item { animation: fadein 600ms ease-out both; }
  .s-head { animation-delay: 150ms; }
  .s-btn { animation-delay: 520ms; }
  @keyframes fadein { from { opacity: 0; } to { opacity: 1; } }

  @media (prefers-reduced-motion: reduce) {
    .spin { animation-duration: 2s; }
    .caption { -webkit-mask-image: none; mask-image: none; animation: fadein 300ms ease both; }
    .s-item, .loader-fade { animation-duration: 200ms; animation-delay: 0ms; }
  }

  /* SMS screen (styled after Figma 2.4 message thread, 375 x 768) */
  .sms-page { min-height: 100vh; background: var(--bg); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding: 24px; font-size: 16px; }
  .phone { width: 375px; height: min(768px, calc(100vh - 96px)); background: var(--white); border-radius: 40px; border: 10px solid #1e1e1f; overflow: hidden; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.18); font-family: -apple-system, 'SF Pro Text', 'DM Sans', sans-serif; }
  .status { padding: 14px 28px 6px; font-size: 15px; }
  .sig { width: 64px; height: 12px; border-radius: 3px; background: linear-gradient(90deg, #1e1e1f 0 40%, transparent 40% 48%, #1e1e1f 48% 100%); opacity: 0.85; }
  .thread-head { align-items: center; gap: 4px; padding: 8px 0 10px; background: #f6f6f6; border-bottom: 1px solid #e5e5ea; }
  .sender-av { width: 40px; height: 40px; border-radius: 50%; background: #c7c7cc; }
  .thread { flex: 1; padding: 12px; gap: 8px; overflow: auto; }
  .when { align-self: center; }
  .bubble { max-width: 82%; padding: 8px 12px; border-radius: 18px; background: #e9e9eb; color: #111; font-weight: 400; font-size: 16px; line-height: 22px; letter-spacing: -0.2px; }
  .sms-link { padding: 0; border: 0; background: none; color: #0a7aff; text-decoration: underline; font: inherit; cursor: pointer; }
  .compose { gap: 10px; padding: 8px 12px 24px; }
  .plus { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: #e9e9eb; color: #8e8e93; font-size: 22px; }
  .field { flex: 1; height: 36px; display: flex; align-items: center; padding: 0 14px; border: 1px solid #d1d1d6; border-radius: 18px; }
  .hint { font-size: 16px; }
</style>
