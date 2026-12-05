/**
 * Backend-Only Google Sheets Audit Logging Service
 * 
 * Securely logs operational events (signup, login, startup submission)
 * to an external Google Sheet webhook if configured via environment variables.
 * 
 * SECURITY GUARANTEES:
 * 1. Zero frontend UI or components for Google Sheets.
 * 2. Zero Google Sheets URLs or credentials exposed to the client bundle.
 * 3. All requests originate strictly server-side (Node.js runtime).
 * 4. Fault-tolerant: if Google Sheets is unreachable, times out, or unconfigured,
 *    all operations (signup, login, startup analysis) continue smoothly without errors.
 */

export interface AuditEventPayload {
  eventType: 'signup' | 'login' | 'startup_submission';
  userEmail?: string;
  userId?: string;
  metadata?: Record<string, any>;
  timestamp?: string;
}

export interface AuditLogResult {
  success: boolean;
  logged: boolean;
  message: string;
}

export async function logAuditEventToGoogleSheets(
  event: AuditEventPayload
): Promise<AuditLogResult> {
  const sheetsWebhookUrl =
    process.env.GOOGLE_SHEETS_WEBHOOK_URL || process.env.GOOGLE_SHEETS_LOG_URL;

  const eventTime = event.timestamp || new Date().toISOString();

  // If no Google Sheets webhook URL is configured, log server-side and continue cleanly
  if (!sheetsWebhookUrl) {
    return {
      success: true,
      logged: false,
      message: 'Google Sheets webhook URL not configured. Skipped remote logging gracefully.',
    };
  }

  // Attempt server-side dispatch to Google Sheets webhook
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000); // 4s timeout

    const payload = {
      event: event.eventType,
      timestamp: eventTime,
      userId: event.userId || 'anonymous',
      userEmail: event.userEmail || 'unknown',
      details: event.metadata || {},
      environment: process.env.NODE_ENV || 'development',
    };

    const response = await fetch(sheetsWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'VentureLens-Backend-Audit/1.0',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      console.warn(
        `[Sheets Audit] Google Sheets endpoint responded with HTTP ${response.status}. Continuing main app.`
      );
      return {
        success: true,
        logged: false,
        message: `Google Sheets returned HTTP ${response.status}`,
      };
    }

    console.log(`[Sheets Audit] Successfully logged event "${event.eventType}" to Google Sheets.`);
    return {
      success: true,
      logged: true,
      message: 'Event logged to Google Sheets successfully.',
    };
  } catch (err: any) {
    // Failure handling: never break user flow
    console.warn(
      `[Sheets Audit] Non-fatal error sending audit event to Google Sheets: ${err?.message || err}. Application continues normally.`
    );
    return {
      success: true,
      logged: false,
      message: `Failed to reach Google Sheets (${err?.message || 'network error'}). Gracefully continued.`,
    };
  }
}
