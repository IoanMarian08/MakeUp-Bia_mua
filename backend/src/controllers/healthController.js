export function healthCheck(_req, res) {
  res.json({ status: 'ok', message: 'Beauty booking API is running' });
}
