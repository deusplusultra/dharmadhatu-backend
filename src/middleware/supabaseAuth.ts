import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

export interface PilgrimAuthContext {
  userId: string;
  isAnonymous: boolean;
  email?: string;
  provider: 'supabase_jwt' | 'guest_header';
}

declare global {
  namespace Express {
    interface Request {
      pilgrim?: PilgrimAuthContext;
    }
  }
}

function base64UrlDecode(segment: string): Buffer {
  const pad = segment.length % 4 === 0 ? '' : '='.repeat(4 - (segment.length % 4));
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/') + pad;
  return Buffer.from(normalized, 'base64');
}

function verifySupabaseHs256Jwt(token: string, secret: string): Record<string, unknown> | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [headerB64, payloadB64, sigB64] = parts;
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(`${headerB64}.${payloadB64}`)
    .digest('base64url');

  const sigBuf = Buffer.from(sigB64);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(base64UrlDecode(payloadB64).toString('utf8')) as Record<string, unknown>;
    if (typeof payload.exp === 'number' && payload.exp * 1000 < Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

/**
 * Frictionless Guest First + 1-Click Supabase Auth Upgrade middleware.
 * - If Authorization: Bearer <supabase_access_token> is present and SUPABASE_JWT_SECRET is set,
 *   verifies the JWT and binds req.pilgrim to the Supabase auth.users UUID.
 * - Otherwise allows anonymous guest pilgrimage via X-Pilgrim-Id or body.userId.
 */
export function supabasePilgrimAuth(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  const jwtSecret = process.env.SUPABASE_JWT_SECRET;

  if (authHeader?.startsWith('Bearer ') && jwtSecret) {
    const token = authHeader.slice(7).trim();
    const payload = verifySupabaseHs256Jwt(token, jwtSecret);
    if (payload && typeof payload.sub === 'string') {
      req.pilgrim = {
        userId: payload.sub,
        isAnonymous: payload.is_anonymous === true,
        email: typeof payload.email === 'string' ? payload.email : undefined,
        provider: 'supabase_jwt',
      };
      return next();
    }
  }

  const headerId = typeof req.headers['x-pilgrim-id'] === 'string' ? req.headers['x-pilgrim-id'].trim() : '';
  const fallbackId = headerId || 'guest-pilgrim';
  req.pilgrim = {
    userId: fallbackId,
    isAnonymous: true,
    provider: 'guest_header',
  };
  next();
}
