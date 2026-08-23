import { CurrencyCode } from '../types';

export type LanguageCode = 
  | 'en' // English
  | 'es' // Spanish (Español)
  | 'de' // German (Deutsch)
  | 'fr' // French (Français)
  | 'ar' // Arabic (العربية - RTL)
  | 'ja' // Japanese (日本語)
  | 'pt' // Portuguese (Português)
  | 'hi' // Hindi (हिन्दी)
  | 'nl' // Dutch (Nederlands)
  | 'zh' // Chinese (中文)
  | 'it'; // Italian (Italiano)

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  dir: 'ltr' | 'rtl';
  defaultCurrency: CurrencyCode;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English (US/UK)', flag: '🇺🇸', dir: 'ltr', defaultCurrency: 'USD' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr', defaultCurrency: 'EUR' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', dir: 'ltr', defaultCurrency: 'EUR' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr', defaultCurrency: 'EUR' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇦🇪', dir: 'rtl', defaultCurrency: 'AED' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', dir: 'ltr', defaultCurrency: 'JPY' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷', dir: 'ltr', defaultCurrency: 'BRL' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', dir: 'ltr', defaultCurrency: 'INR' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱', dir: 'ltr', defaultCurrency: 'EUR' },
  { code: 'zh', name: 'Chinese', nativeName: '中文 (简体)', flag: '🇨🇳', dir: 'ltr', defaultCurrency: 'USD' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹', dir: 'ltr', defaultCurrency: 'EUR' },
];

export interface UserLocationInfo {
  ip: string;
  countryCode: string;
  countryName: string;
  city: string;
  region: string;
  timezone: string;
  isp: string;
  detectedCurrency: CurrencyCode;
  detectedLanguage: LanguageCode;
  isDetected: boolean;
  source: 'ip_api' | 'ipwhois' | 'browser_intl' | 'cached' | 'simulated';
  flag: string;
  latitude?: number;
  longitude?: number;
}

// Preset simulation locations to allow easy testing of IP geo auto-switching
export interface SimulatedLocation {
  id: string;
  name: string;
  countryName: string;
  countryCode: string;
  city: string;
  region: string;
  sampleIp: string;
  currency: CurrencyCode;
  language: LanguageCode;
  flag: string;
  timezone: string;
  isp: string;
}

export const SIMULATED_LOCATIONS: SimulatedLocation[] = [
  {
    id: 'us-nyc',
    name: 'United States (New York)',
    countryName: 'United States',
    countryCode: 'US',
    city: 'New York',
    region: 'New York',
    sampleIp: '108.45.12.89',
    currency: 'USD',
    language: 'en',
    flag: '🇺🇸',
    timezone: 'America/New_York',
    isp: 'Verizon Fios'
  },
  {
    id: 'uk-lon',
    name: 'United Kingdom (London)',
    countryName: 'United Kingdom',
    countryCode: 'GB',
    city: 'London',
    region: 'England',
    sampleIp: '86.14.120.45',
    currency: 'GBP',
    language: 'en',
    flag: '🇬🇧',
    timezone: 'Europe/London',
    isp: 'BT Broadband'
  },
  {
    id: 'de-fra',
    name: 'Germany (Frankfurt)',
    countryName: 'Germany',
    countryCode: 'DE',
    city: 'Frankfurt am Main',
    region: 'Hesse',
    sampleIp: '185.12.44.102',
    currency: 'EUR',
    language: 'de',
    flag: '🇩🇪',
    timezone: 'Europe/Berlin',
    isp: 'Deutsche Telekom'
  },
  {
    id: 'fr-par',
    name: 'France (Paris)',
    countryName: 'France',
    countryCode: 'FR',
    city: 'Paris',
    region: 'Île-de-France',
    sampleIp: '194.51.18.23',
    currency: 'EUR',
    language: 'fr',
    flag: '🇫🇷',
    timezone: 'Europe/Paris',
    isp: 'Orange S.A.'
  },
  {
    id: 'es-mad',
    name: 'Spain (Madrid)',
    countryName: 'Spain',
    countryCode: 'ES',
    city: 'Madrid',
    region: 'Madrid',
    sampleIp: '80.25.110.15',
    currency: 'EUR',
    language: 'es',
    flag: '🇪🇸',
    timezone: 'Europe/Madrid',
    isp: 'Telefónica de España'
  },
  {
    id: 'ae-dxb',
    name: 'United Arab Emirates (Dubai)',
    countryName: 'United Arab Emirates',
    countryCode: 'AE',
    city: 'Dubai',
    region: 'Dubai',
    sampleIp: '94.200.12.77',
    currency: 'AED',
    language: 'ar',
    flag: '🇦🇪',
    timezone: 'Asia/Dubai',
    isp: 'Etisalat'
  },
  {
    id: 'in-blr',
    name: 'India (Bangalore)',
    countryName: 'India',
    countryCode: 'IN',
    city: 'Bengaluru',
    region: 'Karnataka',
    sampleIp: '122.167.45.18',
    currency: 'INR',
    language: 'en',
    flag: '🇮🇳',
    timezone: 'Asia/Kolkata',
    isp: 'Bharti Airtel Broadband'
  },
  {
    id: 'jp-tyo',
    name: 'Japan (Tokyo)',
    countryName: 'Japan',
    countryCode: 'JP',
    city: 'Tokyo',
    region: 'Tokyo',
    sampleIp: '133.242.18.99',
    currency: 'JPY',
    language: 'ja',
    flag: '🇯🇵',
    timezone: 'Asia/Tokyo',
    isp: 'NTT Communications'
  },
  {
    id: 'ca-tor',
    name: 'Canada (Toronto)',
    countryName: 'Canada',
    countryCode: 'CA',
    city: 'Toronto',
    region: 'Ontario',
    sampleIp: '198.96.88.14',
    currency: 'CAD',
    language: 'en',
    flag: '🇨🇦',
    timezone: 'America/Toronto',
    isp: 'Rogers Communications'
  },
  {
    id: 'au-syd',
    name: 'Australia (Sydney)',
    countryName: 'Australia',
    countryCode: 'AU',
    city: 'Sydney',
    region: 'New South Wales',
    sampleIp: '139.130.4.5',
    currency: 'AUD',
    language: 'en',
    flag: '🇦🇺',
    timezone: 'Australia/Sydney',
    isp: 'Telstra Internet'
  },
  {
    id: 'br-sao',
    name: 'Brazil (São Paulo)',
    countryName: 'Brazil',
    countryCode: 'BR',
    city: 'São Paulo',
    region: 'São Paulo',
    sampleIp: '177.18.200.55',
    currency: 'BRL',
    language: 'pt',
    flag: '🇧🇷',
    timezone: 'America/Sao_Paulo',
    isp: 'Claro Brasil'
  },
  {
    id: 'ch-zur',
    name: 'Switzerland (Zurich)',
    countryName: 'Switzerland',
    countryCode: 'CH',
    city: 'Zurich',
    region: 'Zurich',
    sampleIp: '178.209.50.12',
    currency: 'CHF',
    language: 'de',
    flag: '🇨🇭',
    timezone: 'Europe/Zurich',
    isp: 'Swisscom'
  },
  {
    id: 'sa-riy',
    name: 'Saudi Arabia (Riyadh)',
    countryName: 'Saudi Arabia',
    countryCode: 'SA',
    city: 'Riyadh',
    region: 'Riyadh',
    sampleIp: '212.118.140.20',
    currency: 'SAR',
    language: 'ar',
    flag: '🇸🇦',
    timezone: 'Asia/Riyadh',
    isp: 'STC'
  },
  {
    id: 'sg-sin',
    name: 'Singapore',
    countryName: 'Singapore',
    countryCode: 'SG',
    city: 'Singapore',
    region: 'Singapore',
    sampleIp: '116.14.88.20',
    currency: 'SGD',
    language: 'en',
    flag: '🇸🇬',
    timezone: 'Asia/Singapore',
    isp: 'Singtel'
  }
];

// Maps country code to default currency
export function getCurrencyForCountry(countryCode: string): CurrencyCode {
  const code = (countryCode || '').toUpperCase();
  switch (code) {
    case 'US':
    case 'PR':
    case 'GU':
    case 'VI':
    case 'AS':
      return 'USD';
    case 'GB':
    case 'UK':
      return 'GBP';
    case 'DE':
    case 'FR':
    case 'ES':
    case 'IT':
    case 'NL':
    case 'BE':
    case 'AT':
    case 'IE':
    case 'FI':
    case 'PT':
    case 'GR':
    case 'LU':
    case 'CY':
    case 'MT':
    case 'SK':
    case 'SI':
    case 'EE':
    case 'LV':
    case 'LT':
      return 'EUR';
    case 'CA':
      return 'CAD';
    case 'AU':
    case 'NZ':
      return 'AUD';
    case 'IN':
      return 'INR';
    case 'SG':
    case 'MY':
      return 'SGD';
    case 'JP':
      return 'JPY';
    case 'AE':
    case 'QA':
    case 'OM':
    case 'KW':
    case 'BH':
      return 'AED';
    case 'SA':
      return 'SAR';
    case 'CH':
    case 'LI':
      return 'CHF';
    case 'BR':
      return 'BRL';
    case 'MX':
      return 'MXN';
    default:
      return 'USD';
  }
}

// Maps country code to default language
export function getLanguageForCountry(countryCode: string): LanguageCode {
  const code = (countryCode || '').toUpperCase();
  switch (code) {
    case 'US':
    case 'GB':
    case 'AU':
    case 'CA':
    case 'NZ':
    case 'IE':
    case 'SG':
    case 'ZA':
    case 'PH':
    case 'MY':
    case 'NG':
    case 'KE':
    case 'GH':
      return 'en';
    case 'ES':
    case 'MX':
    case 'AR':
    case 'CO':
    case 'CL':
    case 'PE':
    case 'VE':
    case 'EC':
    case 'GT':
    case 'CU':
    case 'BO':
    case 'DO':
    case 'HN':
    case 'PY':
    case 'SV':
    case 'NI':
    case 'CR':
    case 'PA':
    case 'UY':
      return 'es';
    case 'DE':
    case 'AT':
    case 'LI':
    case 'LU':
      return 'de';
    case 'FR':
    case 'MC':
    case 'SN':
    case 'CI':
    case 'CM':
    case 'CD':
    case 'MG':
    case 'ML':
    case 'NE':
    case 'BF':
    case 'GN':
    case 'BJ':
    case 'GA':
      return 'fr';
    case 'AE':
    case 'SA':
    case 'EG':
    case 'IQ':
    case 'JO':
    case 'LB':
    case 'KW':
    case 'OM':
    case 'QA':
    case 'BH':
    case 'DZ':
    case 'MA':
    case 'TN':
    case 'LY':
    case 'SD':
    case 'YE':
    case 'SY':
    case 'PS':
      return 'ar';
    case 'JP':
      return 'ja';
    case 'BR':
    case 'PT':
    case 'AO':
    case 'MZ':
    case 'CV':
      return 'pt';
    case 'IN':
      return 'en'; // English is primary professional training medium, user can toggle Hindi
    case 'NL':
      return 'nl';
    case 'CN':
    case 'TW':
    case 'HK':
      return 'zh';
    case 'IT':
    case 'SM':
    case 'VA':
      return 'it';
    case 'CH':
      return 'de';
    default:
      return 'en';
  }
}

// Convert 2-letter country code to flag emoji
export function getCountryFlag(countryCode: string): string {
  if (!countryCode || countryCode.length !== 2) return '🌐';
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

const IP_CACHE_KEY = 'invensis_ip_location_data_v1';
const IP_CACHE_EXPIRY = 1000 * 60 * 60 * 24; // 24 hours

/**
 * Fetch and track IP Address + Geolocation
 * Cascade fallback strategy:
 * 1. Cache
 * 2. ipapi.co
 * 3. ipwho.is
 * 4. Browser Intl & Timezone fallback
 */
export async function trackUserIpLocation(): Promise<UserLocationInfo> {
  // 1. Check local storage cache
  try {
    const cached = localStorage.getItem(IP_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed.timestamp && Date.now() - parsed.timestamp < IP_CACHE_EXPIRY && parsed.data) {
        return {
          ...parsed.data,
          source: 'cached'
        };
      }
    }
  } catch (e) {
    console.warn('Could not read IP cache', e);
  }

  // 2. Primary API: ipapi.co (JSON)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    const res = await fetch('https://ipapi.co/json/', {
      signal: controller.signal,
      headers: { 'Accept': 'application/json' }
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && data.country_code) {
        const countryCode = data.country_code.toUpperCase();
        const detectedCurrency = getCurrencyForCountry(countryCode);
        const detectedLanguage = getLanguageForCountry(countryCode);
        
        const locationInfo: UserLocationInfo = {
          ip: data.ip || '127.0.0.1',
          countryCode: countryCode,
          countryName: data.country_name || 'Global',
          city: data.city || 'Local Area',
          region: data.region || data.region_code || '',
          timezone: data.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
          isp: data.org || 'Internet Service Provider',
          detectedCurrency,
          detectedLanguage,
          isDetected: true,
          source: 'ip_api',
          flag: getCountryFlag(countryCode),
          latitude: data.latitude,
          longitude: data.longitude
        };

        saveToCache(locationInfo);
        return locationInfo;
      }
    }
  } catch (err) {
    console.warn('ipapi.co lookup failed or timed out, trying secondary fallback...', err);
  }

  // 3. Secondary API: ipwho.is
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    const res = await fetch('https://ipwho.is/', {
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && data.success !== false && data.country_code) {
        const countryCode = data.country_code.toUpperCase();
        const detectedCurrency = getCurrencyForCountry(countryCode);
        const detectedLanguage = getLanguageForCountry(countryCode);

        const locationInfo: UserLocationInfo = {
          ip: data.ip || '127.0.0.1',
          countryCode: countryCode,
          countryName: data.country || 'Global',
          city: data.city || '',
          region: data.region || '',
          timezone: data.timezone?.id || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
          isp: data.connection?.isp || data.connection?.org || 'Internet Provider',
          detectedCurrency,
          detectedLanguage,
          isDetected: true,
          source: 'ipwhois',
          flag: getCountryFlag(countryCode),
          latitude: data.latitude,
          longitude: data.longitude
        };

        saveToCache(locationInfo);
        return locationInfo;
      }
    }
  } catch (err) {
    console.warn('ipwho.is lookup failed or timed out, using browser heuristics fallback...', err);
  }

  // 4. Client-side Browser Intl & Timezone fallback
  return getBrowserFallbackLocation();
}

function getBrowserFallbackLocation(): UserLocationInfo {
  const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const browserLang = navigator.language || 'en-US';
  
  // Extract country from timezone string (e.g. America/New_York -> US, Europe/Berlin -> DE)
  let countryCode = 'US';
  let countryName = 'United States';
  let city = 'Local Region';

  if (browserTz.includes('America/New_York') || browserTz.includes('America/Chicago') || browserTz.includes('America/Los_Angeles') || browserTz.includes('America/Denver')) {
    countryCode = 'US'; countryName = 'United States'; city = browserTz.split('/')[1]?.replace('_', ' ') || 'New York';
  } else if (browserTz.includes('Europe/London')) {
    countryCode = 'GB'; countryName = 'United Kingdom'; city = 'London';
  } else if (browserTz.includes('Europe/Berlin') || browserTz.includes('Europe/Frankfurt')) {
    countryCode = 'DE'; countryName = 'Germany'; city = 'Frankfurt';
  } else if (browserTz.includes('Europe/Paris')) {
    countryCode = 'FR'; countryName = 'France'; city = 'Paris';
  } else if (browserTz.includes('Europe/Madrid')) {
    countryCode = 'ES'; countryName = 'Spain'; city = 'Madrid';
  } else if (browserTz.includes('Asia/Kolkata') || browserTz.includes('Asia/Calcutta')) {
    countryCode = 'IN'; countryName = 'India'; city = 'Bengaluru';
  } else if (browserTz.includes('Asia/Tokyo')) {
    countryCode = 'JP'; countryName = 'Japan'; city = 'Tokyo';
  } else if (browserTz.includes('Australia/')) {
    countryCode = 'AU'; countryName = 'Australia'; city = 'Sydney';
  } else if (browserTz.includes('America/Toronto') || browserTz.includes('America/Vancouver')) {
    countryCode = 'CA'; countryName = 'Canada'; city = 'Toronto';
  } else if (browserTz.includes('Asia/Dubai')) {
    countryCode = 'AE'; countryName = 'United Arab Emirates'; city = 'Dubai';
  } else if (browserTz.includes('Asia/Riyadh')) {
    countryCode = 'SA'; countryName = 'Saudi Arabia'; city = 'Riyadh';
  } else if (browserTz.includes('America/Sao_Paulo')) {
    countryCode = 'BR'; countryName = 'Brazil'; city = 'São Paulo';
  } else if (browserTz.includes('Europe/Zurich')) {
    countryCode = 'CH'; countryName = 'Switzerland'; city = 'Zurich';
  } else if (browserTz.includes('Asia/Singapore')) {
    countryCode = 'SG'; countryName = 'Singapore'; city = 'Singapore';
  } else if (browserLang.startsWith('de')) {
    countryCode = 'DE'; countryName = 'Germany'; city = 'Berlin';
  } else if (browserLang.startsWith('es')) {
    countryCode = 'ES'; countryName = 'Spain'; city = 'Madrid';
  } else if (browserLang.startsWith('fr')) {
    countryCode = 'FR'; countryName = 'France'; city = 'Paris';
  } else if (browserLang.startsWith('ja')) {
    countryCode = 'JP'; countryName = 'Japan'; city = 'Tokyo';
  } else if (browserLang.startsWith('ar')) {
    countryCode = 'AE'; countryName = 'United Arab Emirates'; city = 'Dubai';
  }

  const detectedCurrency = getCurrencyForCountry(countryCode);
  const detectedLanguage = getLanguageForCountry(countryCode);

  const fallback: UserLocationInfo = {
    ip: 'Tracking active via Local Client',
    countryCode,
    countryName,
    city,
    region: 'Browser Locale',
    timezone: browserTz,
    isp: 'Local ISP Connection',
    detectedCurrency,
    detectedLanguage,
    isDetected: true,
    source: 'browser_intl',
    flag: getCountryFlag(countryCode)
  };

  return fallback;
}

function saveToCache(data: UserLocationInfo) {
  try {
    localStorage.setItem(IP_CACHE_KEY, JSON.stringify({
      timestamp: Date.now(),
      data
    }));
  } catch (e) {
    // Ignore storage errors
  }
}

export function setUserLocationOverride(data: UserLocationInfo) {
  saveToCache(data);
}

export function clearUserLocationCache() {
  clearIpCache();
}

export function clearIpCache() {
  try {
    localStorage.removeItem(IP_CACHE_KEY);
  } catch (e) {
    // Ignore
  }
}

