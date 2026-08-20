import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import { neon } from '@neondatabase/serverless';

const sessionLifetimeMs = 8 * 60 * 60 * 1000;

function send(res, status, body) {
  res.status(status).json(body);
}

function bodyOf(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch { return {}; }
}

function base64Url(value) {
  return Buffer.from(value).toString('base64url');
}

function sign(value) {
  return crypto.createHmac('sha256', process.env.SESSION_SECRET).update(value).digest('base64url');
}

function createToken() {
  const payload = base64Url(JSON.stringify({ exp: Date.now() + sessionLifetimeMs }));
  return `${payload}.${sign(payload)}`;
}

function validToken(req) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token || !process.env.SESSION_SECRET) return false;
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return false;
  const expected = sign(payload);
  if (signature.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return false;
  try { return JSON.parse(Buffer.from(payload, 'base64url').toString()).exp > Date.now(); } catch { return false; }
}

function validCredential(value, expected) {
  if (typeof value !== 'string' || typeof expected !== 'string' || value.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(value), Buffer.from(expected));
}

async function database() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured.');
  const sql = neon(process.env.DATABASE_URL);
  await sql`CREATE TABLE IF NOT EXISTS messages (
    id BIGSERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    status TEXT NOT NULL DEFAULT 'unread'
  )`;
  return sql;
}

async function notify(message) {
  if (!process.env.SMTP_HOST || !process.env.NOTIFICATION_EMAIL) return;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT || 587) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
  });
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.NOTIFICATION_EMAIL,
    subject: `Portfolio contact: ${message.subject}`,
    text: `Name: ${message.name}\nEmail: ${message.email}\n\n${message.message}`
  });
}

export default async function handler(req, res) {
  const path = Array.isArray(req.query.path) ? req.query.path.join('/') : req.query.path || '';
  try {
    if (req.method === 'POST' && path === 'messages') {
      const { name, email, subject, message } = bodyOf(req);
      if (![name, email, subject, message].every(value => typeof value === 'string' && value.trim())) return send(res, 400, { error: 'All fields are required.' });
      if (!/^\S+@\S+\.\S+$/.test(email)) return send(res, 400, { error: 'Enter a valid email.' });
      if (message.length > 5000) return send(res, 400, { error: 'Message is too long.' });
      const sql = await database();
      const [record] = await sql`INSERT INTO messages (name, email, subject, message) VALUES (${name.trim()}, ${email.trim()}, ${subject.trim()}, ${message.trim()}) RETURNING id`;
      notify({ name, email, subject, message }).catch(() => {});
      return send(res, 201, { ok: true, id: record.id });
    }

    if (req.method === 'POST' && path === 'admin/login') {
      const { username, password } = bodyOf(req);
      if (!validCredential(username, process.env.ADMIN_USERNAME) || !validCredential(password, process.env.ADMIN_PASSWORD)) return send(res, 401, { error: 'Invalid credentials' });
      return send(res, 200, { token: createToken() });
    }

    if (!validToken(req)) return send(res, 401, { error: 'Unauthorized' });
    const sql = await database();
    if (req.method === 'GET' && path === 'admin/messages') {
      const messages = await sql`SELECT id, name, email, subject, message, created_at AS "createdAt", status FROM messages ORDER BY created_at DESC`;
      return send(res, 200, messages);
    }

    const match = path.match(/^admin\/messages\/(\d+)$/);
    if (match && req.method === 'PATCH') {
      const status = bodyOf(req).status === 'read' ? 'read' : 'unread';
      await sql`UPDATE messages SET status = ${status} WHERE id = ${Number(match[1])}`;
      return send(res, 200, { ok: true });
    }
    if (match && req.method === 'DELETE') {
      await sql`DELETE FROM messages WHERE id = ${Number(match[1])}`;
      return send(res, 200, { ok: true });
    }
    return send(res, 404, { error: 'Not found.' });
  } catch (error) {
    console.error(error);
    return send(res, 500, { error: 'Unable to process the request.' });
  }
}
