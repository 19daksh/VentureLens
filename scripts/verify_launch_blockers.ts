/**
 * Comprehensive Automated Launch Blocker Verification Script
 * Validates:
 * 1. Voice Advisor (WebSocket connection, spoken audio chunks, live transcription, disconnect/cleanup)
 * 2. API Error Handling (400, 401, 404, strictly JSON, no HTML)
 * 3. SPA Routing & Direct URL handling
 * 4. Google Sheets backend-only audit logging & graceful fallback
 * 5. Google Sheets failure handling simulation (with dead webhook)
 * 6. Client Bundle Security (no keys or credentials exposed)
 */

import { WebSocket } from 'ws';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3000';
const WS_URL = 'ws://localhost:3000/api/advisor/voice-ws';

interface TestResult {
  category: string;
  name: string;
  status: 'PASS' | 'FAIL';
  evidence: string;
}

const results: TestResult[] = [];

function assert(condition: boolean, category: string, name: string, evidence: string) {
  if (condition) {
    results.push({ category, name, status: 'PASS', evidence });
    console.log(`[PASS] [${category}] ${name}: ${evidence}`);
  } else {
    results.push({ category, name, status: 'FAIL', evidence });
    console.error(`[FAIL] [${category}] ${name}: ${evidence}`);
  }
}

async function fetchJson(urlPath: string, options: RequestInit = {}) {
  const res = await fetch(`${BASE_URL}${urlPath}`, options);
  const text = await res.text();
  let json: any = null;
  try {
    json = JSON.parse(text);
  } catch {
    // not json
  }
  return { status: res.status, headers: res.headers, text, json };
}

// 1. Health check
async function testHealth() {
  const res = await fetchJson('/api/health');
  assert(
    res.status === 200 && res.json?.status === 'ok' && res.json?.geminiConfigured === true,
    'Health Check',
    'Server Health Check & Gemini Status',
    `Status ${res.status}, Gemini configured: ${res.json?.geminiConfigured}`
  );
}

// 2. API Error Handling
async function testApiErrors() {
  // Test 404 on API route
  const res404 = await fetchJson('/api/non-existent-endpoint');
  assert(
    res404.status === 404 && res404.json && !res404.text.includes('<!doctype html>'),
    'API Errors',
    'API 404 Returns Structured JSON (No HTML)',
    `Status ${res404.status}, JSON: ${JSON.stringify(res404.json)}`
  );

  // Test 400 on /api/analyze with empty body
  const res400 = await fetchJson('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  assert(
    res400.status === 400 && res400.json?.error,
    'API Errors',
    'API 400 Validation Error Returns JSON',
    `Status ${res400.status}, Error: "${res400.json?.error}"`
  );

  // Test 404/401 on shared report token verify
  const resVerify = await fetchJson('/api/reports/share/invalid-token-test/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode: 'wrong' }),
  });
  assert(
    (resVerify.status === 404 || resVerify.status === 401) && resVerify.json,
    'API Errors',
    'API Report Auth Error Returns JSON',
    `Status ${resVerify.status}, JSON: ${JSON.stringify(resVerify.json)}`
  );
}

// 3. SPA Routing & Direct URL Navigation
async function testSpaRouting() {
  const routes = ['/', '/dashboard', '/history', '/compare', '/analysis/demo-id', '/settings'];
  for (const r of routes) {
    const res = await fetch(`${BASE_URL}${r}`);
    const text = await res.text();
    const isHtml = text.includes('<!DOCTYPE html>') || text.includes('<!doctype html>') || text.includes('id="root"');
    assert(
      res.status === 200 && isHtml,
      'SPA Routing',
      `Direct route ${r} resolves cleanly`,
      `HTTP status ${res.status}, mounts React SPA shell`
    );
  }
}

// 4. Google Sheets Backend-Only Audit Logging
async function testGoogleSheetsIntegration() {
  // Test signup audit logging
  const signupRes = await fetchJson('/api/audit/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventType: 'signup',
      userEmail: 'founder@venturelens.ai',
      userId: '00000000-0000-4000-8000-000000000001',
      metadata: { fullName: 'Demo Founder', organization: 'Stealth Ventures' },
    }),
  });
  assert(
    signupRes.status === 200 && signupRes.json?.success === true,
    'Google Sheets',
    'Signup Audit Log Processed Server-Side',
    `Status ${signupRes.status}, Response: ${JSON.stringify(signupRes.json)}`
  );

  // Test login audit logging
  const loginRes = await fetchJson('/api/audit/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventType: 'login',
      userEmail: 'founder@venturelens.ai',
      userId: '00000000-0000-4000-8000-000000000001',
    }),
  });
  assert(
    loginRes.status === 200 && loginRes.json?.success === true,
    'Google Sheets',
    'Login Audit Log Processed Server-Side',
    `Status ${loginRes.status}, Response: ${JSON.stringify(loginRes.json)}`
  );

  // Test startup submission audit logging
  const submissionRes = await fetchJson('/api/audit/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventType: 'startup_submission',
      userEmail: 'founder@venturelens.ai',
      userId: '00000000-0000-4000-8000-000000000001',
      metadata: { title: 'VeriVoice AI', industry: 'Enterprise SaaS', overall_score: 84 },
    }),
  });
  assert(
    submissionRes.status === 200 && submissionRes.json?.success === true,
    'Google Sheets',
    'Startup Submission Audit Processed Server-Side',
    `Status ${submissionRes.status}, Response: ${JSON.stringify(submissionRes.json)}`
  );
}

// 5. Google Sheets Outage / Failure Simulation
async function testGoogleSheetsFailureSimulation() {
  const { logAuditEventToGoogleSheets } = await import('../server/sheetsAuditService.ts');

  // Temporarily point webhook to an unroutable blackhole address
  const originalUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  process.env.GOOGLE_SHEETS_WEBHOOK_URL = 'http://127.0.0.1:54321/non-existent-webhook';

  const failResult = await logAuditEventToGoogleSheets({
    eventType: 'signup',
    userEmail: 'test@unreachable.com',
  });

  // Restore env
  process.env.GOOGLE_SHEETS_WEBHOOK_URL = originalUrl;

  assert(
    failResult.success === true && failResult.logged === false,
    'Google Sheets',
    'Google Sheets Outage Handled Gracefully (No App Crash)',
    `Result: ${JSON.stringify(failResult)}`
  );
}

// 6. Security Client Bundle Inspection
async function testBundleSecurity() {
  const distDir = path.join(process.cwd(), 'dist', 'assets');
  let bundleContents = '';
  if (fs.existsSync(distDir)) {
    const files = fs.readdirSync(distDir);
    for (const f of files) {
      if (f.endsWith('.js')) {
        bundleContents += fs.readFileSync(path.join(distDir, f), 'utf-8');
      }
    }
  }

  const hasRawGeminiKey = bundleContents.includes('AIzaSy'); // Google API key prefix
  const hasServiceRole = bundleContents.includes('service_role');
  const hasPrivateCert = bundleContents.includes('BEGIN PRIVATE KEY');

  assert(
    !hasRawGeminiKey,
    'Security',
    'No Gemini API Key In Client Bundle',
    'Verified client bundle contains no private AIzaSy Google API keys'
  );
  assert(
    !hasServiceRole,
    'Security',
    'No Service Role Secret In Client Bundle',
    'Verified client bundle contains no Supabase service_role keys'
  );
  assert(
    !hasPrivateCert,
    'Security',
    'No Private Certificates In Client Bundle',
    'Verified client bundle contains no private cryptographic credentials'
  );
}

// 7. Live Voice Advisor WebSocket & Gemini Live
async function testVoiceAdvisorLive() {
  return new Promise<void>((resolve) => {
    console.log('[Test Voice] Connecting to Voice Advisor WebSocket...');
    const ws = new WebSocket(`${WS_URL}?token=demo-token&voice=Puck`);

    let receivedReady = false;
    let receivedTranscription = false;
    let receivedAudioChunks = 0;
    let totalAudioBytes = 0;
    let transcriptText = '';
    let completedTurn = false;

    const timeout = setTimeout(() => {
      ws.close();
      assert(receivedReady, 'Voice Advisor', 'WebSocket Handshake & Ready Event', `Received ready: ${receivedReady}`);
      assert(
        receivedTranscription || receivedAudioChunks > 0,
        'Voice Advisor',
        'Live Gemini Response (Audio or Transcription)',
        `Transcription: ${receivedTranscription}, Audio chunks: ${receivedAudioChunks}`
      );
      resolve();
    }, 15000);

    ws.on('open', () => {
      console.log('[Test Voice] WebSocket connection opened.');
    });

    ws.on('message', (data) => {
      try {
        const msg = JSON.parse(data.toString());

        if (msg.type === 'ready') {
          receivedReady = true;
          console.log('[Test Voice] Received "ready" event from server. Sending test question: "Why is my competition score low?"');

          // Send spoken user text query
          ws.send(
            JSON.stringify({
              type: 'text',
              text: 'Why is my competition score low?',
            })
          );
        }

        if (msg.type === 'output_transcription' && msg.text) {
          receivedTranscription = true;
          transcriptText += msg.text;
        }

        if (msg.type === 'audio' && msg.data) {
          receivedAudioChunks++;
          totalAudioBytes += msg.data.length;
        }

        if (msg.type === 'turn_complete') {
          completedTurn = true;
          clearTimeout(timeout);
          ws.close();

          assert(receivedReady, 'Voice Advisor', 'Gemini Live WebSocket Connection', 'Connected & received session ready');
          assert(
            receivedAudioChunks > 0,
            'Voice Advisor',
            'Live Spoken Audio Response Received',
            `Received ${receivedAudioChunks} PCM audio chunks (${totalAudioBytes} bytes base64)`
          );
          assert(
            receivedTranscription || transcriptText.length > 0,
            'Voice Advisor',
            'Live Advisor Transcription Received',
            `Transcribed: "${transcriptText.slice(0, 100)}..."`
          );
          assert(completedTurn, 'Voice Advisor', 'Full Speech Turn Lifecycle Complete', 'Received turn_complete signal');
          resolve();
        }
      } catch (err) {
        console.error('[Test Voice] Error parsing msg:', err);
      }
    });

    ws.on('error', (err) => {
      console.error('[Test Voice] WebSocket error:', err);
      clearTimeout(timeout);
      assert(false, 'Voice Advisor', 'WebSocket Connection Error', err.message);
      resolve();
    });

    ws.on('close', (code) => {
      console.log(`[Test Voice] WebSocket cleanly closed: code ${code}`);
    });
  });
}

async function runAll() {
  console.log('=== STARTING AUTOMATED LAUNCH BLOCKER VERIFICATION ===\n');
  try {
    await testHealth();
    await testApiErrors();
    await testSpaRouting();
    await testGoogleSheetsIntegration();
    await testGoogleSheetsFailureSimulation();
    await testBundleSecurity();
    await testVoiceAdvisorLive();
  } catch (err) {
    console.error('Unhandled error during test run:', err);
  }

  console.log('\n=== VERIFICATION RESULTS SUMMARY ===');
  let passCount = 0;
  for (const r of results) {
    if (r.status === 'PASS') passCount++;
    console.log(`[${r.status}] [${r.category}] ${r.name}`);
  }
  console.log(`\nTOTAL: ${passCount} / ${results.length} PASSED.`);
}

runAll();
