// Mock data for the retailer's Connect view (the retailer sees each wholesaler they're connected to). "Today" is fixed so statuses stay stable.
export const TODAY = '2026-11-26';

export const wholesalers = [
  {
    id: 'atlas',
    // Catalog as published by the wholesaler: price is per pack (excl. VAT), perPack = units in one pack.
    catalog: [
      { sku: 'AT-101', name: 'Seybrew Lager', size: '500 ml', perPack: 24, price: 912, crate: true },
      { sku: 'AT-114', name: 'Basmati Rice', size: '5 kg', perPack: 4, price: 980 },
      { sku: 'AT-120', name: 'Sunflower Oil', size: '2 L', perPack: 6, price: 438 },
      { sku: 'AT-133', name: 'Corned Beef', size: '340 g', perPack: 12, price: 396 },
      { sku: 'AT-141', name: 'Full Cream Milk Powder', size: '2.5 kg', perPack: 4, price: 1250 },
      { sku: 'AT-152', name: 'Spaghetti', size: '500 g', perPack: 20, price: 270 },
      { sku: 'AT-160', name: 'Sardines in Tomato Sauce', size: '155 g', perPack: 48, price: 528 },
      { sku: 'AT-175', name: 'White Sugar', size: '2 kg', perPack: 10, price: 290 },
      { sku: 'AT-182', name: 'Chocolate Wafer Bar', size: '45 g', perPack: 24, price: 336 },
    ],
    orders: [
      { no: 'PO-1048', placed: '2026-11-25', status: 'Requested', remarks: 'Please deliver before 10am, shop opens at 8.', history: { Requested: '2026-11-25' }, lines: [{ sku: 'AT-101', qty: 4 }, { sku: 'AT-114', qty: 10 }] },
      { no: 'PO-1041', placed: '2026-11-21', status: 'Out for delivery', history: { Requested: '2026-11-21', Accepted: '2026-11-22', 'Out for delivery': '2026-11-26' }, lines: [{ sku: 'AT-120', qty: 5 }, { sku: 'AT-133', qty: 3 }, { sku: 'AT-175', qty: 4 }] },
      { no: 'PO-1032', placed: '2026-11-15', status: 'Delivered', invoice: 'INV-987760', history: { Requested: '2026-11-15', Accepted: '2026-11-16', 'Out for delivery': '2026-11-18', Delivered: '2026-11-18' }, lines: [{ sku: 'AT-101', qty: 10 }, { sku: 'AT-160', qty: 12 }, { sku: 'AT-152', qty: 6 }] },
      { no: 'PO-1019', placed: '2026-11-03', status: 'Delivered', invoice: 'INV-987731', history: { Requested: '2026-11-03', Accepted: '2026-11-04', 'Out for delivery': '2026-11-06', Delivered: '2026-11-06' }, lines: [{ sku: 'AT-114', qty: 10 }, { sku: 'AT-141', qty: 5 }, { sku: 'AT-175', qty: 10 }] },
      { no: 'PO-1007', placed: '2026-10-25', status: 'Declined', reason: 'Seybrew lager 50cl out of stock until December', history: { Requested: '2026-10-25', Declined: '2026-10-26' }, lines: [{ sku: 'AT-101', qty: 20 }] },
    ],
    type: 'Wholesaler', category: 'Food & beverages', tin: '210448731', license: '1873402-2', area: 'Mahé',
    address: 'Unit 7, Providence Industrial Estate', attachment: 'Trade license.pdf', verifiedOn: 'Nov 04, 2025',
    owner: { name: 'Eric Peter', ordersMobile: '+248 2712040', mobile: '+248 2512309', email: 'orders@atlasfoods.sc' },
    name: 'Atlas Wholesale Foods',
    color: 'pink',
    since: '2026-01-01',
    limit: 150000,
    invoices: [
      { no: 'INV-987760', issued: '2026-11-18', due: '2026-12-18', amount: 20000, balance: 20000 },
      { no: 'INV-987731', issued: '2026-11-06', due: '2026-12-06', amount: 32000, balance: 32000 },
      { no: 'INV-987702', issued: '2026-10-28', due: '2026-11-27', amount: 48000, balance: 48000 },
      { no: 'INV-987654', issued: '2026-10-14', due: '2026-11-13', amount: 24210, balance: 20000 },
      { no: 'INV-987590', issued: '2026-09-22', due: '2026-10-22', amount: 36500, balance: 0, paidOn: '2026-10-20', via: 'FusePay' },
      { no: 'INV-987541', issued: '2026-09-03', due: '2026-10-03', amount: 18240, balance: 0, paidOn: '2026-10-01', via: 'Cheque' },
    ],
    passbook: [
      { date: '2026-11-22', type: 'cn', ref: 'CN-1021', note: '6 × Seybrew 50cl returned', credit: 2736, balance: 120000 },
      { date: '2026-11-18', type: 'inv', ref: 'INV-987760', debit: 20000, balance: 122736 },
      { date: '2026-11-15', type: 'cash', ref: 'CS-2207', note: 'SR 3,450.00 settled on the spot', balance: 102736 },
      { date: '2026-11-12', type: 'rec', ref: 'Cheque', note: 'Recorded by Eric Peter', credit: 4210, balance: 102736 },
      { date: '2026-11-06', type: 'inv', ref: 'INV-987731', debit: 32000, balance: 106946 },
      { date: '2026-11-02', type: 'col', ref: 'COL-3312', note: 'Collected by Arjun Kumar', credit: 10000, balance: 74946 },
      { date: '2026-10-28', type: 'inv', ref: 'INV-987702', debit: 48000, balance: 84946 },
      { date: '2026-10-20', type: 'pay', ref: 'FP-77120', credit: 36500, balance: 36946 },
      { date: '2026-10-14', type: 'inv', ref: 'INV-987654', debit: 24210, balance: 73446 },
      { date: '2026-10-01', type: 'open', ref: 'Carried forward', balance: 49236 },
    ],
  },
  {
    id: 'seabreeze',
    // Catalog as published by the wholesaler: price is per pack (excl. VAT), perPack = units in one pack.
    catalog: [
      { sku: 'SB-201', name: 'Laundry Powder', size: '3 kg', perPack: 4, price: 672 },
      { sku: 'SB-208', name: 'Dishwashing Liquid', size: '750 ml', perPack: 12, price: 252 },
      { sku: 'SB-215', name: 'Toilet Tissue, 10 Rolls', size: '10 rolls', perPack: 6, price: 579 },
      { sku: 'SB-222', name: 'Bleach', size: '2 L', perPack: 6, price: 147 },
      { sku: 'SB-230', name: 'Bath Soap', size: '100 g', perPack: 48, price: 204 },
      { sku: 'SB-238', name: 'Garbage Bags, 50 Pcs', size: '50 bags', perPack: 10, price: 58 },
    ],
    orders: [
      { no: 'PO-2012', placed: '2026-11-24', status: 'Accepted', history: { Requested: '2026-11-24', Accepted: '2026-11-25' }, lines: [{ sku: 'SB-201', qty: 20 }, { sku: 'SB-215', qty: 30 }] },
      { no: 'PO-2005', placed: '2026-11-08', status: 'Delivered', invoice: 'SBT-2210', history: { Requested: '2026-11-08', Accepted: '2026-11-08', 'Out for delivery': '2026-11-10', Delivered: '2026-11-10' }, lines: [{ sku: 'SB-208', qty: 25 }, { sku: 'SB-222', qty: 40 }, { sku: 'SB-230', qty: 30 }] },
    ],
    type: 'Wholesaler', category: 'Household & groceries', tin: '233190825', license: '2011576-4', area: 'Praslin',
    address: 'Baie Ste Anne Road, Warehouse 3', attachment: 'Trade license.pdf', verifiedOn: 'Sep 18, 2026',
    owner: { name: 'Marie-Claire Labiche', ordersMobile: '+248 2780155', mobile: '+248 2534871', email: 'sales@seabreeze.sc' },
    name: 'Seabreeze Traders',
    color: 'orange',
    since: '2026-10-01',
    limit: 80000,
    invoices: [
      { no: 'SBT-2210', issued: '2026-11-10', due: '2026-12-10', amount: 18400, balance: 18400 },
      { no: 'SBT-2198', issued: '2026-10-30', due: '2026-11-29', amount: 14000, balance: 14000 },
      { no: 'SBT-2150', issued: '2026-10-02', due: '2026-11-01', amount: 8000, balance: 0, paidOn: '2026-11-21', via: 'FusePay' },
    ],
    passbook: [
      { date: '2026-11-21', type: 'pay', ref: 'FP-77291', credit: 8000, balance: 32400 },
      { date: '2026-11-10', type: 'inv', ref: 'SBT-2210', debit: 18400, balance: 40400 },
      { date: '2026-10-30', type: 'inv', ref: 'SBT-2198', debit: 14000, balance: 22000 },
      { date: '2026-10-02', type: 'inv', ref: 'SBT-2150', debit: 8000, balance: 8000 },
      { date: '2026-10-01', type: 'open', ref: 'New connection', balance: 0 },
    ],
  },
  {
    id: 'island',
    // Catalog as published by the wholesaler: price is per pack (excl. VAT), perPack = units in one pack.
    catalog: [
      { sku: 'IB-301', name: 'Mineral Water', size: '1.5 L', perPack: 12, price: 96 },
      { sku: 'IB-305', name: 'Cola', size: '330 ml', perPack: 24, price: 264 },
      { sku: 'IB-312', name: 'Orange Juice', size: '1 L', perPack: 12, price: 312 },
      { sku: 'IB-318', name: 'Seybrew', size: '330 ml', perPack: 24, price: 432, crate: true },
      { sku: 'IB-324', name: 'Guinness', size: '330 ml', perPack: 24, price: 696 },
      { sku: 'IB-330', name: 'PET Soda', size: '50 cl', perPack: 12, price: 108 },
    ],
    orders: [
      { no: 'PO-3004', placed: '2026-11-17', status: 'Delivered', invoice: 'IBC-4410', history: { Requested: '2026-11-17', Accepted: '2026-11-17', 'Out for delivery': '2026-11-19', Delivered: '2026-11-19' }, lines: [{ sku: 'IB-301', qty: 40 }, { sku: 'IB-305', qty: 20 }, { sku: 'IB-324', qty: 8 }] },
    ],
    type: 'Wholesaler', category: 'Beverages', tin: '228765013', license: '1990321-7', area: 'Mahé',
    address: 'Plot 14, Roche Caiman Commercial Zone', attachment: 'Trade license.pdf', verifiedOn: 'Aug 21, 2026',
    owner: { name: 'Marie Hoareau', ordersMobile: '+248 2764420', mobile: '+248 2598110', email: 'hello@islandbev.sc' },
    name: 'Island Beverages Co.',
    color: 'blue',
    since: '2026-09-01',
    limit: 50000,
    invoices: [
      { no: 'IBC-4410', issued: '2026-11-19', due: '2026-12-19', amount: 12550, balance: 12550 },
      { no: 'IBC-4302', issued: '2026-09-30', due: '2026-10-30', amount: 9400, balance: 6200 },
    ],
    passbook: [
      { date: '2026-11-19', type: 'inv', ref: 'IBC-4410', debit: 12550, balance: 18750 },
      { date: '2026-11-05', type: 'col', ref: 'COL-0871', note: 'Collected by Marie Hoareau', credit: 3200, balance: 6200 },
      { date: '2026-09-30', type: 'inv', ref: 'IBC-4302', debit: 9400, balance: 9400 },
      { date: '2026-09-01', type: 'open', ref: 'New connection', balance: 0 },
    ],
  },
];

export const TYPES = {
  inv: { label: 'Invoice created', icon: 'file', tone: 'purple', group: 'Invoices' },
  pay: { label: 'Payment made via FusePay', icon: 'pay', tone: 'green', group: 'Payments' },
  rec: { label: 'Payment recorded by wholesaler', icon: 'pay', tone: 'green', group: 'Payments' },
  cn: { label: 'Credit note · returned items', icon: 'return', tone: 'amber', group: 'Credit notes' },
  col: { label: 'Credit collection', icon: 'wallet', tone: 'green', group: 'Collections' },
  cash: { label: 'Cash sale', icon: 'cash', tone: 'grey', group: 'Cash sales' },
  open: { label: 'Opening balance', icon: 'book', tone: 'grey', group: 'Opening balance' },
};

// Order status -> Badge kind; steps shown in the order timeline.
export const ORDER_BADGE = { Requested: 'due', Accepted: 'partial', 'Out for delivery': 'partial', Delivered: 'paid', Declined: 'overdue' };
export const orderSteps = (o) => (o.status === 'Declined' ? ['Requested', 'Declined'] : ['Requested', 'Accepted', 'Out for delivery', 'Delivered']);
export const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
export const packLabel = (i) => `${i.size} · Pack of ${i.perPack}`;
export const item = (w, sku) => [...w.catalog, ...w.returnables].find((i) => i.sku === sku);
export const orderTotal = (w, o) => o.lines.reduce((s, l) => s + item(w, l.sku).price * l.qty, 0);
export const VAT = 0.15; // Seychelles VAT
// Crates and bottles every wholesaler takes deposits on / back. Negative price = credit to the retailer.
const RETURNABLES = [['RT-1', 'Empty crate - deposit', 20], ['RT-2', 'Empty crate + bottles - deposit', 116], ['RT-3', 'Empty crate - return', -20], ['RT-4', 'Full crates standard - return', -116], ['RT-5', 'Full crates arranged - return', -117.15]];
// RT-2 is filled by the empty crate counter: 1 crate + bottles deposit per pack of a crate item (crate: true).
export const CRATE_SKU = 'RT-2';
for (const w of wholesalers) w.returnables = RETURNABLES.map(([sku, name, price]) => ({ sku, name, size: '1 pc', perPack: 24, price, auto: sku === CRATE_SKU }));

// ---------- helpers ----------
const DAY = 86400000;
const d = (iso) => new Date(iso + 'T00:00:00Z');
export const days = (a, b) => Math.round((d(b) - d(a)) / DAY);
export const fmtDate = (iso, opts = { month: 'short', day: '2-digit', year: 'numeric' }) =>
  d(iso).toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });
export const monthKey = (iso) => fmtDate(iso, { month: 'long', year: 'numeric' });
export const money = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function status(inv) {
  if (inv.balance === 0) return { kind: 'paid', label: `Paid on ${fmtDate(inv.paidOn, { month: 'short', day: '2-digit' })}` };
  const n = days(TODAY, inv.due);
  if (n < 0) return { kind: 'overdue', label: `Overdue by ${-n} days` };
  return { kind: 'due', label: n === 0 ? 'Due today' : n === 1 ? 'Due tomorrow' : `Due in ${n} days` };
}
export const isPartial = (inv) => inv.balance > 0 && inv.balance < inv.amount;

// "Due" = everything still owed, overdue included (same meaning as the wholesaler side); overdue is the part past its date.
export function totals(w) {
  let due = 0, overdue = 0;
  for (const i of w.invoices) if (i.balance) { due += i.balance; if (status(i).kind === 'overdue') overdue += i.balance; }
  return { due, overdue, used: due, limit: w.limit, available: w.limit - due, pct: due / w.limit };
}

// RT view of a wholesaler built from the invited vendor's numbers on the WS side (ws.js), so both sides match:
// open invoices = full + partial, balances sum to the vendor's total due, the oldest carries the overdue amount,
// the last `partial` ones are part-paid. Catalog, orders and details stay the wholesaler's own.
const round50 = (n) => Math.round(n / 50) * 50;
const addDays = (iso, n) => new Date(d(iso).getTime() + n * DAY).toISOString().slice(0, 10);
export function fromVendor(base, v) {
  const n = v.full + v.partial;
  const due = Math.max(0, v.due), od = Math.min(v.overdue, due);
  const open = [];
  if (n && due) {
    const odCount = od ? 1 : 0;
    const rest = n - odCount;
    if (od) open.push({ issued: '2026-10-12', balance: rest ? od : due });
    const share = rest ? round50((due - od) / rest) : 0;
    for (let k = 0; k < rest; k++) open.push({ issued: addDays('2026-11-20', -8 * k), balance: k === rest - 1 ? due - od - share * (rest - 1) : share });
    open.forEach((inv, k) => (inv.partial = k >= n - v.partial));
  }
  const invoices = open.map((inv, k) => ({
    no: `INV-${988200 - k * 37}`, issued: inv.issued, due: addDays(inv.issued, 30),
    amount: inv.partial ? inv.balance + round50(inv.balance * 0.3) : inv.balance, balance: inv.balance,
  }));
  invoices.sort((a, b) => b.issued.localeCompare(a.issued));
  const paid = base.invoices.filter((i) => i.balance === 0);
  // passbook: replay invoices and payments oldest-first for running balances
  const ev = [];
  for (const i of [...invoices, ...paid]) {
    ev.push({ date: i.issued, type: 'inv', ref: i.no, debit: i.amount });
    if (i.paidOn) ev.push(i.via === 'FusePay' ? { date: i.paidOn, type: 'pay', ref: 'FP-' + i.no.slice(-5), credit: i.amount } : { date: i.paidOn, type: 'rec', ref: i.via, note: `Recorded by ${base.owner.name}`, credit: i.amount });
    else if (i.amount > i.balance) ev.push({ date: addDays(i.issued, 10), type: 'rec', ref: 'Cash', note: 'Part payment recorded', credit: i.amount - i.balance });
  }
  ev.sort((a, b) => a.date.localeCompare(b.date));
  let bal = 0;
  const passbook = [{ date: base.since, type: 'open', ref: 'New connection', balance: 0 }, ...ev.map((e) => ({ ...e, balance: (bal += (e.debit || 0) - (e.credit || 0)) }))].reverse();
  return { ...base, limit: v.limit, invoices: [...invoices, ...paid], passbook };
}

// Statements exist for every closed month since the connection started (current month still open).
export function statementMonths(w) {
  const out = [];
  const start = d(w.since);
  const cur = d(TODAY);
  let y = cur.getUTCFullYear(), m = cur.getUTCMonth() - 1;
  while (true) {
    if (m < 0) { m = 11; y--; }
    const first = new Date(Date.UTC(y, m, 1));
    if (first < start) break;
    out.push(first.toISOString().slice(0, 10));
    m--;
  }
  return out;
}

export const allInvoices = () => wholesalers.flatMap((w) => w.invoices.map((i) => ({ ...i, wholesaler: w.name }))).sort((a, b) => b.issued.localeCompare(a.issued));
export const allPassbook = () => wholesalers.flatMap((w) => w.passbook.map((p) => ({ ...p, wholesaler: w.name }))).sort((a, b) => b.date.localeCompare(a.date));
export function grandTotals() {
  const t = wholesalers.map(totals);
  const sum = (k) => t.reduce((s, x) => s + x[k], 0);
  return { due: sum('due'), overdue: sum('overdue'), used: sum('used'), limit: sum('limit'), available: sum('available') };
}
