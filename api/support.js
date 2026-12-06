function stripeCheckoutUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.origin === 'https://buy.stripe.com' &&
      !url.username && !url.password &&
      /^\/[A-Za-z0-9]+$/.test(url.pathname) ? url.href : null;
  } catch {
    return null;
  }
}

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end();
  }
  return res.status(200).json({
    checkoutUrl: stripeCheckoutUrl(process.env.SUPPORT_PAYMENT_LINK)
  });
}
