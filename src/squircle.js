// App-wide lisse squircles. Every element with a CSS border-radius gets Figma-style smoothed corners.
// lisse's own Svelte action draws borders in an overlay that assumes the element fills its parent, so it
// can't be applied blindly across an app. Instead, using @lisse/core paths:
//  - the element is clipped with clip-path: path(<squircle>);
//  - a uniform CSS border is repainted as an SVG stroke (an inline <svg> child, or a background layer for inputs),
//    drawn on a squircle inset by half the border width so all four sides stay exactly the border width;
//  - elements with an outer shadow aren't clipped: their fill + stroke are painted as the squircle in an SVG
//    behind the content and the shadow becomes a drop-shadow filter that follows that shape.
// Styles are re-read on hover, focus and class changes, so state colours keep working (CSS transitions
// on border/background don't animate).
// ponytail: whole-document scan + re-apply on interaction; fine at prototype scale.
import { generatePath } from '@lisse/core';

const SMOOTHING = 0.6;
const PROPS = ['position', 'isolation', 'box-shadow', 'clip-path', 'border-color', 'border-radius', 'background-image', 'background-origin', 'background-size', 'background-repeat', 'background-position', 'background-clip', 'background-color', 'filter'];
const saved = new WeakMap(); // el -> original inline values of PROPS
const strokes = new WeakMap(); // el -> inline <svg> border
const tracked = new Set();
const fixed = new Set(); // position:fixed elements seen (drawer, scrim, toast): ancestors must never be clipped or filtered
const ro = new ResizeObserver((entries) => entries.forEach((e) => apply(e.target)));

const px = (v) => parseFloat(v) || 0;
const svgUrl = (w, h, inner) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${inner}</svg>`)}")`;

function corners(cs, w, h) {
  const r = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map((k) => cs[`border${k}Radius`]);
  if (r.some((v) => v.includes('%') || v.includes(' '))) return null; // circles / elliptical: nothing to smooth
  const n = r.map(px);
  const half = Math.min(w, h) / 2;
  if (n.every((v) => v === 0) || n.every((v) => v >= half - 0.5)) return null; // square, or full pill/circle
  if (n.every((v) => v === n[0])) return { radius: n[0], smoothing: SMOOTHING };
  const [topLeft, topRight, bottomRight, bottomLeft] = n.map((radius) => ({ radius, smoothing: SMOOTHING }));
  return { topLeft, topRight, bottomRight, bottomLeft };
}

function shadows(v) {
  if (!v || v === 'none') return [];
  return [...v.matchAll(/(rgba?\([^)]*\)|#[0-9a-f]+)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px(?:\s+(-?[\d.]+)px)?(\s+inset)?/gi)]
    .filter((m) => !m[6])
    .map((m) => ({ color: m[1], x: +m[2], y: +m[3], blur: +m[4] }));
}

function restore(el) {
  strokes.get(el)?.remove();
  strokes.delete(el);
  const s = saved.get(el);
  if (s) PROPS.forEach((p) => (s[p] ? el.style.setProperty(p, s[p]) : el.style.removeProperty(p)));
}

// Transitions are frozen while styles are read and rewritten, otherwise a border-color transition makes the
// read return the in-between colour (e.g. transparent).
function apply(el) {
  if (!el.isConnected) { tracked.delete(el); ro.unobserve(el); return; }
  const t = el.style.getPropertyValue('transition');
  el.style.setProperty('transition', 'none');
  paint(el);
  void el.offsetWidth; // commit with transitions off
  t ? el.style.setProperty('transition', t) : el.style.removeProperty('transition');
}

function paint(el) {
  if (!saved.has(el)) saved.set(el, Object.fromEntries(PROPS.map((p) => [p, el.style.getPropertyValue(p)])));
  restore(el);
  const cs = getComputedStyle(el); // live object: everything needed is read before the first write
  const w = el.offsetWidth, h = el.offsetHeight;
  if (cs.display === 'none' || !w || !h) return;
  const c = corners(cs, w, h);
  if (!c) return;
  const bw = px(cs.borderTopWidth), bl = px(cs.borderLeftWidth);
  const bc = cs.borderTopColor, fill = cs.backgroundColor;
  const uniform = bw > 0 && cs.borderTopStyle !== 'none' &&
    ['Right', 'Bottom', 'Left'].every((s) => px(cs[`border${s}Width`]) === bw && cs[`border${s}Color`] === bc);
  const sh = shadows(cs.boxShadow);
  const bg = { image: cs.backgroundImage, size: cs.backgroundSize, origin: cs.backgroundOrigin, clip: cs.backgroundClip, repeat: cs.backgroundRepeat, position: cs.backgroundPosition };
  // inline SVG needs a host that can hold children and doesn't scroll them
  const host = !/^(INPUT|TEXTAREA|SELECT|IMG)$/.test(el.tagName) && !cs.display.startsWith('table') && cs.overflowX === 'visible' && cs.overflowY === 'visible';
  const isStatic = cs.position === 'static';

  // stroke centred on a squircle inset by half the border width (radius shrunk to match) -> sits fully inside
  const inset = (r) => Math.max(0, r - bw / 2);
  const ci = c.radius !== undefined ? { ...c, radius: inset(c.radius) } : Object.fromEntries(Object.entries(c).map(([k, v]) => [k, { ...v, radius: inset(v.radius) }]));
  const strokeFor = (sw, sh2) => (uniform ? `<path transform='translate(${bw / 2} ${bw / 2})' d='${generatePath(sw - bw, sh2 - bw, ci)}' fill='none' stroke='${bc}' stroke-width='${bw}'/>` : '');

  // Shadowed surface (cards, modal, toast): a clip would cut the shadow off, so instead the squircle fill +
  // stroke are painted in an SVG behind the content and the shadow becomes a drop-shadow that follows it.
  // A clip-path or filter on an ancestor would cut off / trap a fixed overlay (drawer scrim), so containers of
  // one are left with plain CSS corners while it is open.
  if ([...fixed].some((f) => f !== el && el.contains(f))) return;
  const floating = sh.length && host && bg.image === 'none';
  if (!floating) el.style.setProperty('clip-path', `path("${generatePath(w, h, c)}")`);
  if (!floating && !uniform) return;
  if (uniform || floating) el.style.setProperty('border-color', 'transparent');

  if (host) {
    if (isStatic) el.style.setProperty('position', 'relative');
    // snap inwards to the device pixel grid like a CSS border: a sub-pixel position would soften an edge
    const r = el.getBoundingClientRect(), dpr = devicePixelRatio || 1;
    const x0 = Math.ceil(r.left * dpr) / dpr, y0 = Math.ceil(r.top * dpr) / dpr;
    const sw = Math.floor(r.right * dpr) / dpr - x0, sh2 = Math.floor(r.bottom * dpr) / dpr - y0;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('data-sq-stroke', '');
    svg.setAttribute('width', sw);
    svg.setAttribute('height', sh2);
    svg.setAttribute('viewBox', `0 0 ${sw} ${sh2}`);
    svg.style.cssText = `position:absolute;left:${x0 - r.left - bl}px;top:${y0 - r.top - bw}px;pointer-events:none;overflow:visible${floating ? ';z-index:-1' : ''}`;
    svg.innerHTML = (floating ? `<path d='${generatePath(sw, sh2, c)}' fill='${fill}'/>` : '') + strokeFor(sw, sh2);
    if (floating) {
      el.style.setProperty('isolation', 'isolate'); // keeps the z-index:-1 layer inside this element
      el.style.setProperty('background-color', 'transparent');
      el.style.setProperty('border-radius', '0');
      el.style.setProperty('box-shadow', 'none');
      el.style.setProperty('filter', sh.map((s) => `drop-shadow(${s.x}px ${s.y}px ${s.blur / 2}px ${s.color})`).join(' '));
    }
    el.appendChild(svg);
    strokes.set(el, svg);
    return;
  }

  // inputs / table parts / scroll containers: stroke as a background layer
  const layer = (first, rest) => (bg.image === 'none' ? first : `${first}, ${rest}`);
  el.style.setProperty('background-image', layer(svgUrl(w, h, strokeFor(w, h)), bg.image));
  el.style.setProperty('background-size', layer('100% 100%', bg.size));
  el.style.setProperty('background-origin', layer('border-box', bg.origin));
  el.style.setProperty('background-clip', layer('border-box', bg.clip));
  el.style.setProperty('background-repeat', layer('no-repeat', bg.repeat));
  el.style.setProperty('background-position', layer('0 0', bg.position));
}

const skip = (el) => !(el instanceof HTMLElement) || el.dataset.sq === 'off' || (el.tagName === 'INPUT' && /checkbox|radio/.test(el.type));

function scan(root) {
  if (!(root instanceof HTMLElement)) return;
  [root, ...root.querySelectorAll('*')].forEach((el) => {
    if (skip(el)) return;
    const s = getComputedStyle(el);
    if (s.position === 'fixed') fixed.add(el);
    const any = [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomLeftRadius, s.borderBottomRightRadius].some((v) => px(v) > 0);
    if (!any && !tracked.has(el)) return;
    if (!tracked.has(el)) { tracked.add(el); ro.observe(el); }
    apply(el);
  });
}

// re-apply an element and its tracked ancestors (hover / focus-within styles), next frame so :hover/:focus have settled
const queue = new Set();
function refreshUp(el) {
  if (!queue.size) requestAnimationFrame(() => { const q = [...queue]; queue.clear(); q.forEach(apply); });
  for (let n = el; n && n !== document.body; n = n.parentElement) if (tracked.has(n)) queue.add(n);
}

export function startSquircles(root = document.body) {
  scan(root);
  new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'childList') {
        m.addedNodes.forEach(scan);
        for (const f of fixed) if (!f.isConnected) fixed.delete(f);
        const ours = (n) => n.nodeType === 1 && n.hasAttribute('data-sq-stroke');
        if ([...m.addedNodes, ...m.removedNodes].some((n) => !ours(n))) refreshUp(m.target); // an overlay opened/closed inside
      }
      else scan(m.target); // class / state change can restyle the subtree
    }
  }).observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'open', 'disabled', 'aria-pressed', 'aria-selected', 'aria-disabled', 'aria-invalid', 'aria-current'] });
  for (const ev of ['mouseover', 'mouseout', 'focusin', 'focusout']) document.addEventListener(ev, (e) => refreshUp(e.target), true);
}
