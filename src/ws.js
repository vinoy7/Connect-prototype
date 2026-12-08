// Wholesaler side (Atlas Wholesale Foods) vendor data, from Figma "Vendors" 6824:204870.
// due/overdue: + = vendor owes, - = credit balance. left = limit - due, capped at limit.
const base = { category: ['Retailer', 'Supermarket'], period: 30, attachment: 'figma/ws/attachment.png' };
export const vendors = [
  { id: 'atlas', name: 'Atlas Digital Systems', area: 'Mahé', color: 'pink', due: 0, overdue: 0, full: 0, partial: 0, limit: 150000,
    tin: '245365108', license: '2154811-2', address: 'Unit 4, Providence Industrial Estate, Mahé', owner: 'Marie-Claire Hoareau', phone: '+248 2715304', email: 'marie@atlasdigital.sc',
    history: [['Marie-Claire Hoareau', 'created', 'Aug 21']] },
  { id: 'horizon', name: 'Horizon Systems Group', area: 'Grand Anse', color: 'yellow', due: 120000, overdue: 60000, full: 2, partial: 0, limit: 150000,
    tin: '245365214', license: '2154879-6', address: 'Victoria House, Floor 2, Suite 204, Victoria Business Park', owner: 'Rohan Ramanujan', phone: '+248 3928666', email: 'rohan.ramanujan@gmail.com',
    history: [
      ['Rohan Ramanujan', 'created', 'Sep 09'],
      ['Adam George', 'edited', 'Sep 02', [['Owner number', '3928666', '2485698']], 'Wrong number entered'],
      ['Eric Thomas', 'edited', 'Sep 09', [['Area', 'Mahé', 'Grand Anse']]],
      ['Adam George', 'edited', 'Sep 12', [['Credit limit', 'SR 120,000.00', 'SR 150,000.00'], ['Vendor name', 'Horizon Systems', 'Horizon Systems Group']], 'Updated after annual review'],
    ] },
  { id: 'meridian', name: 'Meridian Dynamics Solutions', area: 'Grand Anse', color: 'orange', due: -4000, overdue: 0, full: 0, partial: 0, limit: 100000,
    tin: '245365377', license: '2154902-1', address: 'Plot 12, Grand Anse Road, Mahé', owner: 'Jean-Paul Pillay', phone: '+248 2584417', email: 'jp.pillay@meridian.sc',
    history: [['Jean-Paul Pillay', 'created', 'Jul 30']] },
  { id: 'mitsuishi', name: 'Mitsuishi Engineering & Shipbuilding Co Ltd', area: 'Mahé', color: 'brown', due: 0, overdue: 0, full: 0, partial: 0, limit: 1000000,
    tin: '245365490', license: '2154933-8', address: 'Port Victoria, New Port Building, Mahé', owner: 'Kenji Morel', phone: '+248 2630092', email: 'kenji.morel@mitsuishi.sc',
    history: [['Kenji Morel', 'created', 'Jun 14']] },
  { id: 'quantum', name: 'Quantum Dynamics Solutions and Innovations LLC', area: 'Anse Royale', color: 'lavender', due: 170000, overdue: 0, full: 2, partial: 1, limit: 250000,
    tin: '245365563', license: '2154967-4', address: 'Les Canelles Road, Anse Royale, Mahé', owner: 'Sabrina Labrosse', phone: '+248 2771845', email: 'sabrina@quantumdynamics.sc',
    history: [['Sabrina Labrosse', 'created', 'Aug 03'], ['Eric Thomas', 'edited', 'Oct 18', [['Credit limit', 'SR 200,000.00', 'SR 250,000.00']]]] },
  { id: 'stellar', name: 'Stellar Innovations Inc.', area: 'Mahé', color: 'blue', due: 120500, overdue: 20000, full: 4, partial: 1, limit: 150000,
    tin: '245365629', license: '2154990-3', address: 'Revolution Avenue, Victoria, Mahé', owner: 'Daniel Esparon', phone: '+248 2519736', email: 'daniel@stellarinnovations.sc',
    history: [['Daniel Esparon', 'created', 'May 27']] },
].map((v) => ({ ...base, ...v, left: v.limit - Math.max(0, Math.min(v.due, v.limit)) }));
