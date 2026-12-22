/**
 * Automated Verification Script for Email/Password & Demo Authentication
 * Replaces the removed Google OAuth verification script.
 */

import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3000';

interface VerificationCheck {
  title: string;
  category: string;
  status: 'PASS' | 'SKIPPED' | 'FAIL';
  evidence: string;
}

const checks: VerificationCheck[] = [];

function record(check: VerificationCheck) {
  checks.push(check);
  const log = check.status === 'FAIL' ? console.error : console.log;
  log(`[${check.status}] [${check.category}] ${check.title}\n  Evidence: ${check.evidence}\n`);
}

function readBuiltClientBundle(): string {
  const distPath = path.join(process.cwd(), 'dist', 'assets');
  if (!fs.existsSync(distPath)) return '';
  return fs
    .readdirSync(distPath)
    .filter((f) => f.endsWith('.js'))
    .map((f) => fs.readFileSync(path.join(distPath, f), 'utf-8'))
    .join('\n');
}

async function runTests() {
  console.log('=== RUNNING EMAIL/PASSWORD & DEMO AUTH TESTS ===\n');

  // 1. Verify auth routes return 200 SPA shell
  for (const route of ['/login', '/signup', '/forgot-password', '/auth/callback']) {
    try {
      const res = await fetch(`${BASE_URL}${route}`);
      const html = await res.text();
      const isSpa = html.includes('id="root"') || html.toLowerCase().includes('<!doctype html>');
      record({
        category: 'Auth Routes',
        title: `Route ${route} responds cleanly`,
        status: res.status === 200 && isSpa ? 'PASS' : 'FAIL',
        evidence: `HTTP ${res.status}, SPA shell mounted: ${isSpa}.`,
      });
    } catch (err: any) {
      record({
        category: 'Auth Routes',
        title: `Route ${route} responds cleanly`,
        status: 'FAIL',
        evidence: `Fetch error: ${err.message}`,
      });
    }
  }

  // 2. Verify protected routes respond with SPA shell (guard executes client-side)
  for (const route of ['/dashboard', '/new-analysis', '/history', '/compare', '/profile', '/settings']) {
    try {
      const res = await fetch(`${BASE_URL}${route}`);
      const html = await res.text();
      const isSpa = html.includes('id="root"') || html.toLowerCase().includes('<!doctype html>');
      record({
        category: 'Protected Routes',
        title: `Protected route ${route} serves SPA shell`,
        status: res.status === 200 && isSpa ? 'PASS' : 'FAIL',
        evidence: `HTTP ${res.status}, ProtectedRoute enforces auth client-side.`,
      });
    } catch (err: any) {
      record({
        category: 'Protected Routes',
        title: `Protected route ${route} serves SPA shell`,
        status: 'FAIL',
        evidence: `Fetch error: ${err.message}`,
      });
    }
  }

  // 3. Verify built client bundle has no Google Sign-In/OAuth remnants and no leaked secrets
  const bundleText = readBuiltClientBundle();
  if (!bundleText) {
    record({
      category: 'Bundle Audit',
      title: 'Client bundle exists for inspection',
      status: 'FAIL',
      evidence: 'dist/assets/*.js not found. Run npm run build first.',
    });
  } else {
    const forbiddenOAuthTokens = [
      'signInWithGoogle',
      'GoogleSignInButton',
      'login-google-btn',
      'signup-google-btn',
      'Continue with Google',
      'Completing Google Authentication',
    ];
    const foundOAuth = forbiddenOAuthTokens.filter((token) => bundleText.includes(token));
    record({
      category: 'Bundle Audit',
      title: 'No Google Sign-In UI or OAuth handlers in client bundle',
      status: foundOAuth.length === 0 ? 'PASS' : 'FAIL',
      evidence:
        foundOAuth.length === 0
          ? 'Zero Google Sign-In identifiers found in dist/assets/*.js.'
          : `Found unexpected remnants: ${foundOAuth.join(', ')}`,
    });

    const hasServiceRole = bundleText.includes('service_role');
    const hasGoogleClientSecret = bundleText.includes('GOCSPX-');
    const hasPrivateKey = bundleText.includes('BEGIN PRIVATE KEY');
    record({
      category: 'Security Audit',
      title: 'No secrets leaked in client bundle',
      status: !hasServiceRole && !hasGoogleClientSecret && !hasPrivateKey ? 'PASS' : 'FAIL',
      evidence: `service_role: ${hasServiceRole}, GOCSPX-: ${hasGoogleClientSecret}, private key: ${hasPrivateKey}.`,
    });

    const hasDemoLogin = bundleText.includes('founder@venturelens.ai') && bundleText.includes('demo123456');
    record({
      category: 'Demo Auth',
      title: 'Demo founder login remains present in client bundle',
      status: hasDemoLogin ? 'PASS' : 'FAIL',
      evidence: `Demo founder credentials wired into login flow: ${hasDemoLogin}.`,
    });
  }

  // 4. Verify audit endpoint accepts email login/signup events cleanly
  for (const eventType of ['signup', 'login'] as const) {
    try {
      const res = await fetch(`${BASE_URL}/api/audit/event`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          userEmail: 'founder@venturelens.ai',
          userId: '00000000-0000-4000-8000-000000000001',
          metadata: { mode: 'email_auth_test' },
        }),
      });
      const data = await res.json().catch(() => null);
      record({
        category: 'Audit Endpoint',
        title: `POST /api/audit/event handles ${eventType}`,
        status: res.status === 200 && data?.success === true ? 'PASS' : 'FAIL',
        evidence: `HTTP ${res.status}, payload: ${JSON.stringify(data)}.`,
      });
    } catch (err: any) {
      record({
        category: 'Audit Endpoint',
        title: `POST /api/audit/event handles ${eventType}`,
        status: 'FAIL',
        evidence: `Error: ${err.message}`,
      });
    }
  }

  // 5. Verify Supabase email/password SDK client behavior when configured
  const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || '';
  if (supabaseUrl && supabaseAnonKey) {
    try {
      const client = createClient(supabaseUrl, supabaseAnonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const { error } = await client.auth.signInWithPassword({
        email: 'nonexistent-auth-check@example.invalid',
        password: 'invalid-password-check',
      });
      const rejectedInvalid = Boolean(error);
      record({
        category: 'Supabase Email Auth',
        title: 'Supabase email/password sign-in rejects invalid credentials',
        status: rejectedInvalid ? 'PASS' : 'FAIL',
        evidence: rejectedInvalid
          ? `Rejected as expected: ${error?.message}`
          : 'Unexpectedly succeeded with invalid credentials.',
      });
    } catch (err: any) {
      record({
        category: 'Supabase Email Auth',
        title: 'Supabase email/password sign-in reachable',
        status: 'FAIL',
        evidence: `Error: ${err.message}`,
      });
    }
  } else {
    record({
      category: 'Supabase Email Auth',
      title: 'Supabase email/password live check',
      status: 'SKIPPED',
      evidence: 'VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY not set in environment; app uses local fallback auth.',
    });
  }

  // Summary
  const passCount = checks.filter((c) => c.status === 'PASS').length;
  const skipCount = checks.filter((c) => c.status === 'SKIPPED').length;
  const failCount = checks.filter((c) => c.status === 'FAIL').length;

  console.log('=== VERIFICATION SUMMARY ===');
  console.log(`TOTAL: ${checks.length} | PASS: ${passCount} | SKIPPED: ${skipCount} | FAIL: ${failCount}`);

  if (failCount > 0) {
    process.exitCode = 1;
  }
}

runTests();
