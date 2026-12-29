/**
 * Lightweight, privacy-first analytics hook.
 * No personal data is transmitted anywhere in this version.
 * Extension point: plug in Plausible, PostHog, or GA4 inside `trackEvent` later.
 */

export type AnalyticsEventName =
  | 'profile_saved'
  | 'family_member_added'
  | 'family_member_updated'
  | 'family_member_removed'
  | 'share_card_created'
  | 'tradition_switched'
  | 'language_switched'
  | 'theme_switched'
  | 'muhurat_searched'
  | 'error_reported'
  | 'data_deleted'
  | 'whatsapp_community_clicked'
  | 'puja_inquiry_copied'
  | 'puja_whatsapp_clicked'
  | 'puja_email_clicked';

export interface AnalyticsRecord {
  event: AnalyticsEventName;
  props: Record<string, string | number | boolean>;
  timestamp: string;
}

const sessionEventLog: AnalyticsRecord[] = [];

export function trackEvent(
  event: AnalyticsEventName,
  props: Record<string, string | number | boolean> = {}
): void {
  const record: AnalyticsRecord = {
    event,
    props,
    timestamp: new Date().toISOString(),
  };
  sessionEventLog.push(record);

  // Extension point: forward sanitized, non-PII events to your analytics provider here.
  if (typeof console !== 'undefined' && typeof console.debug === 'function') {
    console.debug('[Panchdeep Analytics]', event, props);
  }
}

export function getSessionAnalyticsLog(): readonly AnalyticsRecord[] {
  return sessionEventLog;
}
