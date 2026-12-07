export function parsePort(value) {
  const port = Number(value);
  if (!/^\d+$/.test(value) || port < 1 || port > 65535) {
    throw new Error(`Port must be an integer from 1 to 65535, got "${value}"`);
  }
  return port
}
