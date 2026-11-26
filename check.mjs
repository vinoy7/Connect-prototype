// Run: node check.mjs — fails if mock ledger balances or totals drift.
import assert from 'node:assert';
import { wholesalers, totals, grandTotals, statementMonths, status } from './src/data.js';
for (const w of wholesalers) {
  const pb = [...w.passbook].reverse();
  for (let i = 1; i < pb.length; i++) assert.equal(pb[i].balance, pb[i - 1].balance + (pb[i].debit || 0) - (pb[i].credit || 0), `${w.id} ledger @ ${pb[i].date}`);
  assert.equal(totals(w).used, pb.at(-1).balance, `${w.id} outstanding = latest balance`);
}
const g = grandTotals();
assert.deepEqual([g.due, g.overdue, g.limit, g.available], [144950, 26200, 280000, 108850]);
assert.equal(statementMonths(wholesalers[0])[0], '2026-10-01');
assert.equal(statementMonths(wholesalers[0]).length, 10);
assert.equal(status(wholesalers[0].invoices[3]).label, 'Overdue by 13 days');
console.log('data ok');
