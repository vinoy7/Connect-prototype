// Shared demo state linking the WS (wholesaler) and RT (retailer) sides.
// status: vendorId -> 'invited' | 'joined'. invitee: last invited vendor, who becomes the RT user.
// stage: RT onboarding step for the invitee: 'sms' | 'otp' | 'pin' | 'loading' | 'ready' | 'home'.
export const demo = $state({ status: {}, invitee: null, stage: 'home', phone: '' });

export function invite(list) {
  list.forEach((v) => (demo.status[v.id] = 'invited'));
  const first = list[0]; // list is in tick order: the first vendor ticked becomes the RT user
  demo.invitee = first.id;
  demo.phone = first.phone;
  demo.stage = 'sms';
}
export function join() {
  demo.status[demo.invitee] = 'joined';
  demo.stage = 'home';
}
export function resetDemo() {
  demo.status = {};
  demo.invitee = null;
  demo.stage = 'home';
  demo.phone = '';
}
