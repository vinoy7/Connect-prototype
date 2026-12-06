// Orders live here (reactive) so they survive tab and wholesaler switches. Resets on reload.
import { wholesalers, CRATE_SKU, VAT, totals } from './data.js';
export const orders = $state(Object.fromEntries(wholesalers.map((w) => [w.id, w.orders])));

// Draft order used by every create-order variation. Mutate only through set()/add().
export function createCart(w) {
  const qty = $state({});
  let remarks = $state('');
  let last = $state(null); // last item the user changed (gets the red outline when over credit)
  const lines = $derived([...w.catalog, ...w.returnables].filter((i) => qty[i.sku] > 0).map((i) => ({ ...i, qty: qty[i.sku] })));
  const packs = $derived(lines.reduce((s, l) => s + l.qty, 0));
  const total = $derived(lines.reduce((s, l) => s + l.price * l.qty, 0));
  const available = totals(w).available;
  const over = $derived(total * (1 + VAT) > available);
  return {
    get qty() { return qty; },
    get lines() { return lines; },
    get packs() { return packs; },
    get total() { return total; },
    get over() { return over; },
    get last() { return last; },
    get remarks() { return remarks; },
    set remarks(v) { remarks = v; },
    set(sku, n) {
      if (sku === CRATE_SKU) return; // automatic, never set by hand
      qty[sku] = Math.max(0, Math.min(999, Math.floor(+n) || 0));
      last = sku;
      qty[CRATE_SKU] = w.catalog.filter((i) => i.crate).reduce((s, i) => s + (qty[i.sku] || 0), 0);
    },
    add(sku, n = 1) { this.set(sku, (qty[sku] || 0) + n); },
  };
}
export const lastQty = (w, sku) => orders[w.id].find((o) => o.status !== 'Declined' && o.lines.some((l) => l.sku === sku))?.lines.find((l) => l.sku === sku).qty;
