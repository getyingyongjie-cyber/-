// Baseline catalog has no live overrides. Keep the client update contract valid.
export default function handler(req, res) {
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).json({error:'method_not_allowed'}); }
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({overrides:[]});
};
