// Mock data for the retailer's Connect view (the retailer sees each wholesaler they're connected to). "Today" is fixed so statuses stay stable.
export const TODAY = '2026-11-26';

export const wholesalers = [
  {
    id: 'atlas',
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

export function totals(w) {
  let due = 0, overdue = 0;
  for (const i of w.invoices) if (i.balance) (status(i).kind === 'overdue' ? (overdue += i.balance) : (due += i.balance));
  const used = due + overdue;
  return { due, overdue, used, limit: w.limit, available: w.limit - used, pct: used / w.limit };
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
