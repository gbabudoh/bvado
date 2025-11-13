import { Region, REGIONS } from '@/config/constants';
import { cookies } from 'next/headers';

/**
 * Compliance utilities for GDPR/CCPA
 * Handles consent management and data privacy
 */

export interface ConsentData {
  gdpr_consent?: boolean;
  gdpr_consent_date?: Date;
  ccpa_opt_out?: boolean;
  ccpa_opt_out_date?: Date;
  analytics_consent?: boolean;
  marketing_consent?: boolean;
}

/**
 * Get user consent status from cookies
 */
export async function getConsentStatus(region: Region): Promise<ConsentData> {
  const cookieStore = await cookies();
  const consentCookie = cookieStore.get('bvado-consent');
  
  if (!consentCookie) {
    return {};
  }
  
  try {
    return JSON.parse(consentCookie.value);
  } catch {
    return {};
  }
}

/**
 * Set consent status in cookie
 */
export function setConsentStatus(consent: ConsentData): void {
  // This would typically be done via an API route that sets the cookie
  // For now, this is a utility function
}

/**
 * Check if analytics tracking is allowed
 */
export async function canTrackAnalytics(region: Region): Promise<boolean> {
  const consent = await getConsentStatus(region);
  
  if (region === REGIONS.EU) {
    // GDPR: Explicit opt-in required
    return consent.analytics_consent === true;
  } else {
    // CCPA: Opt-out model (default allow, unless opted out)
    return consent.ccpa_opt_out !== true;
  }
}

/**
 * Check if marketing emails are allowed
 */
export async function canSendMarketing(region: Region): Promise<boolean> {
  const consent = await getConsentStatus(region);
  
  if (region === REGIONS.EU) {
    // GDPR: Explicit opt-in required
    return consent.marketing_consent === true;
  } else {
    // CCPA: Opt-out model
    return consent.ccpa_opt_out !== true;
  }
}

/**
 * Generate GDPR-compliant privacy policy URL
 */
export function getPrivacyPolicyUrl(region: Region): string {
  return `/${region}/privacy-policy`;
}

/**
 * Generate CCPA/GDPR data deletion request handler
 */
export async function requestDataDeletion(userId: string, region: Region): Promise<boolean> {
  // TODO: Implement actual data deletion logic
  // This should:
  // 1. Anonymize user data
  // 2. Delete or anonymize orders (may need to keep for tax/legal reasons)
  // 3. Remove from analytics
  // 4. Send confirmation email
  
  return true;
}

