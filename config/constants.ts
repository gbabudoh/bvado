/**
 * Bvado Platform - Configuration Constants
 * Regional routing, currencies, and compliance settings
 */

export const REGIONS = {
  US: 'us',
  EU: 'eu',
} as const;

export type Region = typeof REGIONS[keyof typeof REGIONS];

export const REGION_COUNTRIES: Record<string, Region> = {
  // North America
  US: REGIONS.US,
  CA: REGIONS.US,
  MX: REGIONS.US,
  
  // Europe & UK
  GB: REGIONS.EU,
  IE: REGIONS.EU,
  FR: REGIONS.EU,
  DE: REGIONS.EU,
  IT: REGIONS.EU,
  ES: REGIONS.EU,
  NL: REGIONS.EU,
  BE: REGIONS.EU,
  AT: REGIONS.EU,
  PT: REGIONS.EU,
  GR: REGIONS.EU,
  SE: REGIONS.EU,
  DK: REGIONS.EU,
  FI: REGIONS.EU,
  PL: REGIONS.EU,
  CZ: REGIONS.EU,
  HU: REGIONS.EU,
  RO: REGIONS.EU,
  BG: REGIONS.EU,
  HR: REGIONS.EU,
  SK: REGIONS.EU,
  SI: REGIONS.EU,
  LT: REGIONS.EU,
  LV: REGIONS.EU,
  EE: REGIONS.EU,
  LU: REGIONS.EU,
  MT: REGIONS.EU,
  CY: REGIONS.EU,
} as const;

export const REGION_CURRENCIES: Record<Region, string[]> = {
  [REGIONS.US]: ['USD', 'CAD'],
  [REGIONS.EU]: ['EUR', 'GBP'],
} as const;

export const REGION_DEFAULT_CURRENCY: Record<Region, string> = {
  [REGIONS.US]: 'USD',
  [REGIONS.EU]: 'EUR',
} as const;

export const REGION_COMPLIANCE: Record<Region, string[]> = {
  [REGIONS.US]: ['CCPA', 'CPRA'],
  [REGIONS.EU]: ['GDPR', 'UK GDPR'],
} as const;

export const COOKIE_REGION = 'bvado-region';
export const COOKIE_CONSENT = 'bvado-consent';

export const STRIPE_ACCOUNTS = {
  [REGIONS.US]: 'STRIPE_SECRET_KEY_US',
  [REGIONS.EU]: 'STRIPE_SECRET_KEY_EU',
} as const;

