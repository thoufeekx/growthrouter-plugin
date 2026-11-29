#!/usr/bin/env node
// GrowthRouter sign-in for the Claude Code plugin. No dependencies, Node 18+.
//
//   node auth.mjs start     open the browser sign-in, print the code to confirm
//   node auth.mjs wait      wait (up to ~100 s per run) until the browser confirms, then save the key
//   node auth.mjs status    say who is signed in (never prints the key)
//   node auth.mjs logout    forget the saved key on this computer
//   node auth.mjs headers   print the MCP auth header as JSON (used by the plugin's MCP config)
//
// The key is saved in ~/.config/growthrouter/credentials.json (mode 600), the same file
// `npx growthrouter init` uses, so one sign-in works for both.
// Server: GROWTHROUTER_URL (default https://app.growthrouter.dev). GROWTHROUTER_API_KEY, if set, wins.
import { readFileSync, writeFileSync, mkdirSync, chmodSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { homedir } from 'node:os';
import { spawn } from 'node:child_process';

const BASE = (process.env.GROWTHROUTER_URL || 'https://app.growthrouter.dev').replace(/\/+$/, '');
const DIR = join(process.env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'growthrouter');
const CREDS = join(DIR, 'credentials.json');
const PENDING = join(DIR, 'plugin-pending.json');

const readJson = (f) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
function writeSecret(file, data) {
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n', { mode: 0o600 });
  try { chmodSync(file, 0o600); } catch {}
}
const savedKey = () => process.env.GROWTHROUTER_API_KEY || readJson(CREDS)?.[BASE]?.api_key || null;

async function post(path, body) {
  const r = await fetch(BASE + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  return { status: r.status, data: await r.json().catch(() => ({})) };
}
function openBrowser(url) {
  const [cmd, args] = process.platform === 'darwin' ? ['open', [url]] : process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]] : ['xdg-open', [url]];
  try { spawn(cmd, args, { stdio: 'ignore', detached: true }).on('error', () => {}).unref(); } catch {}
}
async function me(key) {
  const r = await fetch(BASE + '/api/me', { headers: { authorization: `Bearer ${key}` } });
  if (r.status === 401) return null;
  if (!r.ok) throw new Error(`GrowthRouter answered HTTP ${r.status}. Try again in a minute.`);
  const d = await r.json().catch(() => ({}));
  return d.user || d;
}

async function start() {
  const s = await post('/api/device/start', { client: 'Claude Code plugin' });
  if (s.status !== 200) throw new Error(s.data.message || `Sign-in is not available on ${BASE} (HTTP ${s.status}).`);
  const { device_code, user_code, verification_uri_complete, interval = 2, expires_in = 600 } = s.data;
  writeSecret(PENDING, { base: BASE, device_code, interval, expires_at: Date.now() + expires_in * 1000 });
  if (!process.argv.includes('--no-browser')) openBrowser(verification_uri_complete);
  console.log(`Open this page, sign in, and confirm the code ${user_code}:\n${verification_uri_complete}\n(The page should have opened in your browser. The code works for ${Math.round(expires_in / 60)} minutes.)`);
}

async function wait() {
  const p = readJson(PENDING);
  if (!p || p.base !== BASE) throw new Error('No sign-in in progress. Run: node auth.mjs start');
  const stop = Math.min(p.expires_at, Date.now() + 100_000);
  while (Date.now() < stop) {
    const t = await post('/api/device/token', { device_code: p.device_code });
    if (t.status === 200) {
      const all = readJson(CREDS) || {};
      all[BASE] = { api_key: t.data.api_key, email: t.data.email, saved_at: new Date().toISOString(), via: 'claude-code-plugin' };
      writeSecret(CREDS, all);
      rmSync(PENDING, { force: true });
      console.log(`SIGNED_IN as ${t.data.email || 'your account'}. Key saved in ${CREDS}.`);
      return;
    }
    if (t.status !== 428) { rmSync(PENDING, { force: true }); throw new Error(t.data.message || 'Sign-in failed. Run start again.'); }
    await new Promise((r) => setTimeout(r, (p.interval || 2) * 1000));
  }
  if (Date.now() >= p.expires_at) { rmSync(PENDING, { force: true }); throw new Error('The code expired. Run start again.'); }
  console.log('WAITING: not confirmed in the browser yet. Run wait again after confirming.');
}

async function status() {
  const key = savedKey();
  if (!key) { console.log(`NOT_SIGNED_IN to ${BASE}.`); return; }
  const u = await me(key);
  console.log(u ? `SIGNED_IN as ${u.email || 'your account'} on ${BASE}.` : `KEY_REVOKED: the saved key no longer works on ${BASE}. Sign in again.`);
}

function logout() {
  const all = readJson(CREDS) || {};
  delete all[BASE];
  writeSecret(CREDS, all);
  console.log(`Signed out of ${BASE} on this computer. (To revoke the key itself, delete it under API keys in the app.)`);
}

function headers() {
  const key = savedKey();
  // No key: send no auth header. The server then answers 401 and the commands tell the user to sign in.
  process.stdout.write(JSON.stringify(key ? { Authorization: `Bearer ${key}` } : {}));
}

const cmd = process.argv[2];
const run = { start, wait, status, logout, headers }[cmd];
if (!run) { console.error('Usage: node auth.mjs start|wait|status|logout|headers'); process.exit(2); }
Promise.resolve(run()).catch((e) => { console.error(`ERROR: ${e.message}`); process.exit(1); });
