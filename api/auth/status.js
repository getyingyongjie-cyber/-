import { configured, getCookie, googlePicture, verify } from './_shared.js';
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const session = verify(getCookie(req, 'appstreet_google_session'));
  const user = session ? {
    id: session.sub,
    email: session.email,
    name: session.name,
    picture: googlePicture(session.picture)
  } : null;
  res.status(200).json({ provider: 'google', configured, authenticated: Boolean(session), user });
}
