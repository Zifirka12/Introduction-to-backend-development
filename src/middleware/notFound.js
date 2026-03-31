export function notFoundHandler(req, res) {
  res.status(404).json({ message: 'Route or entity not found' });
}
