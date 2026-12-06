import { SignJWT, jwtVerify } from 'jose';
import crypto from 'crypto';
import db from './db';

function jwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET environment variable is not set.');
  return new TextEncoder().encode(secret);
}

export interface AdminUser {
  id: number;
  username: string;
  name: string;
}

export function hashPassword(password: string): string {
  return crypto.pbkdf2Sync(password, 'mess-salt-2026', 1000, 64, 'sha512').toString('hex');
}

/** Creates the admin user, or updates its password, from ADMIN_PASSWORD. */
export function syncAdminUser() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return;

  db.prepare(`
    INSERT INTO admin_users (username, password_hash, name, created_at)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(username) DO UPDATE SET password_hash = excluded.password_hash
  `).run('admin', hashPassword(password), 'Operations Manager', new Date().toISOString());
}

export function verifyAdminCredentials(username: string, password: string): AdminUser | null {
  syncAdminUser();
  const user = db.prepare('SELECT * FROM admin_users WHERE username = ?').get(username) as
    | { id: number; username: string; password_hash: string; name: string }
    | undefined;

  if (!user) return null;
  const hash = hashPassword(password);
  if (crypto.timingSafeEqual(Buffer.from(user.password_hash), Buffer.from(hash))) {
    return {
      id: user.id,
      username: user.username,
      name: user.name,
    };
  }
  return null;
}

export async function createSessionToken(user: AdminUser): Promise<string> {
  return new SignJWT({ sub: String(user.id), username: user.username, name: user.name })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(jwtSecret());
}

export async function verifySessionToken(token: string): Promise<AdminUser | null> {
  try {
    const { payload } = await jwtVerify(token, jwtSecret());
    if (!payload.sub || !payload.username) return null;
    return {
      id: Number(payload.sub),
      username: payload.username as string,
      name: (payload.name as string) || 'Admin',
    };
  } catch {
    return null;
  }
}

