import crypto from 'crypto';

/**
 * Protect admin-only endpoints (such as GET /api/contact).
 * Clients must send the admin key via:
 *   Authorization: Bearer <ADMIN_API_KEY>
 *   OR
 *   x-admin-key: <ADMIN_API_KEY>
 */
export function requireAdmin(req, res, next) {
  const configuredKey = process.env.ADMIN_API_KEY;

  if (!configuredKey) {
    return res.status(503).json({
      success: false,
      message: 'Admin authentication is not configured on the server.',
    });
  }

  const authHeader = req.headers.authorization || '';
  const bearerToken = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : '';
  const headerKey = typeof req.headers['x-admin-key'] === 'string'
    ? req.headers['x-admin-key'].trim()
    : '';

  const providedKey = bearerToken || headerKey;

  if (!providedKey) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized. Admin credentials are required.',
    });
  }

  const providedBuf = Buffer.from(providedKey);
  const expectedBuf = Buffer.from(configuredKey);

  const isMatch =
    providedBuf.length === expectedBuf.length &&
    crypto.timingSafeEqual(providedBuf, expectedBuf);

  if (!isMatch) {
    return res.status(403).json({
      success: false,
      message: 'Forbidden. Invalid admin credentials.',
    });
  }

  return next();
}
