// Orders live here (reactive) so they survive tab and wholesaler switches. Resets on reload.
import { wholesalers } from './data.js';
export const orders = $state(Object.fromEntries(wholesalers.map((w) => [w.id, w.orders])));

// Draft order used by every create-order variation. Mutate only through set()/add().
export function createCart(w) {
  const qty = $state({});
  let remarks = $state('');
  const lines = $derived([...w.catalog, ...w.returnables].filter((i) => qty[i.sku] > 0).map((i) => ({ ...i, qty: qty[i.sku] })));
  const packs = $derived(lines.reduce((s, l) => s + l.qty, 0));
  const total = $derived(lines.reduce((s, l) => s + l.price * l.qty, 0));
  return {
    get qty() { return qty; },
    get lines() { return lines; },
    get packs() { return packs; },
    get total() { return total; },
    get remarks() { return remarks; },
    set remarks(v) { remarks = v; },
    set(sku, n) { qty[sku] = Math.max(0, Math.min(999, Math.floor(+n) || 0)); },
    add(sku, n = 1) { this.set(sku, (qty[sku] || 0) + n); },
  };
}
export const lastQty = (w, sku) => orders[w.id].find((o) => o.status !== 'Declined' && o.lines.some((l) => l.sku === sku))?.lines.find((l) => l.sku === sku).qty;
