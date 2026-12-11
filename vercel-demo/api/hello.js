export default function handler(req, res) {
  const naam = req.query.naam || 'onbekend';
  res.status(200).json({
    bericht: `Hallo ${naam}!`,
    tijd: new Date().toISOString(),
    regio: process.env.VERCEL_REGION || 'lokaal'
  });
}
