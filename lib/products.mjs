export const products = Object.freeze({
  front: { name: 'Wifi Digital System', amount: 1, next: '/oto1' },
  oto1: { name: 'Wifi Digital System — Unlimited Upgrade', amount: 1, next: '/oto2' },
  oto1_downsell: { name: 'Wifi Digital System — Unlimited Upgrade Discount', amount: 1, next: '/oto2' },
  oto2: { name: 'Wifi Digital System — Done-For-You Upgrade', amount: 1, next: '/oto3' },
  oto2_downsell: { name: 'Wifi Digital System — Done-For-You Discount', amount: 1, next: '/oto3' },
  oto3: { name: 'Wifi Digital System — Cyber Security Protection', amount: 1, next: '/oto4' },
  oto3_downsell: { name: 'Wifi Digital System — Cyber Security Discount', amount: 1, next: '/oto4' },
  oto4: { name: 'Wifi Digital System — Instant Income Upgrade', amount: 1, next: '/oto5' },
  oto4_downsell: { name: 'Wifi Digital System — Instant Income Discount', amount: 1, next: '/oto5' },
  oto5: { name: 'Wifi Digital System — Autopilot Earnings', amount: 1, next: '/oto6' },
  oto5_downsell: { name: 'Wifi Digital System — Autopilot Earnings Discount', amount: 1, next: '/oto6' },
  oto6: { name: 'Wifi Digital System — High Ticket Payouts', amount: 1, next: '/oto7' },
  oto6_downsell: { name: 'Wifi Digital System — High Ticket Payouts Discount', amount: 1, next: '/oto7' },
  oto7: { name: 'Wifi Digital System — License Rights', amount: 1, next: '/thankyou' },
  oto7_downsell: { name: 'Wifi Digital System — License Rights Discount', amount: 1, next: '/thankyou' }
});

export function getProduct(id) {
  const product = products[id];
  if (!product) throw new Error('Unknown product');
  return { id, ...product, currency: 'USD' };
}
