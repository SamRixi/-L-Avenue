// Vercel server function: sends a booking to the restaurant's WhatsApp.
// In Vercel, Settings > Environment Variables, add RESTAURANT_NUMBER and CALLMEBOT_KEY.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const b = req.body || {};
  const clean = (v, n) => String(v || '').replace(/\s+/g, ' ').trim().slice(0, n);
  const name = clean(b.name, 60), phone = clean(b.phone, 20), date = clean(b.date, 10),
    time = clean(b.time, 5), guests = clean(b.guests, 2), note = clean(b.note, 300);
  if (!name || phone.replace(/\D/g, '').length < 9 || !/^\d{4}-\d\d-\d\d$/.test(date) ||
      !/^\d\d:\d\d$/.test(time) || !(guests > 0 && guests <= 30)) return res.status(400).json({ ok: false });
  const { RESTAURANT_NUMBER, CALLMEBOT_KEY } = process.env;
  if (!RESTAURANT_NUMBER || !CALLMEBOT_KEY) return res.status(503).json({ ok: false });
  const text = ['Nouvelle réservation (à confirmer)', `Nom : ${name}`, `Téléphone : ${phone}`,
    `Date : ${date} à ${time}${time < '05' ? ' (après minuit)' : ''}`, `Personnes : ${guests}`,
    `Remarque : ${note || '-'}`].join('\n');
  try {
    const query = new URLSearchParams({ phone: RESTAURANT_NUMBER, text, apikey: CALLMEBOT_KEY });
    const r = await fetch('https://api.callmebot.com/whatsapp.php?' + query);
    const ok = r.status === 200 && !/error|invalid/i.test(await r.text());
    res.status(ok ? 200 : 502).json({ ok });
  } catch (e) {
    res.status(502).json({ ok: false });
  }
};
