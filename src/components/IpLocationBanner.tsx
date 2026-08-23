import React from 'react';
import { MapPin, ArrowRight, X, Sparkles, Network, Coins, Languages } from 'lucide-react';
import { UserLocationInfo, LanguageCode, SUPPORTED_LANGUAGES } from '../services/ipLocationService';
import { CurrencyCode } from '../types';
import { SUPPORTED_CURRENCIES } from '../data/coursesData';
import { Translations } from '../services/i18n';

interface IpLocationBannerProps {
  locationInfo: UserLocationInfo | null;
  selectedLanguage: LanguageCode;
  selectedCurrency: CurrencyCode;
  onOpenIpModal: () => void;
  onDismiss: () => void;
  isDismissed: boolean;
  t: Translations;
}

export const IpLocationBanner: React.FC<IpLocationBannerProps> = ({
  locationInfo,
  selectedLanguage,
  selectedCurrency,
  onOpenIpModal,
  onDismiss,
  isDismissed,
  t
}) => {
  if (isDismissed || !locationInfo) return null;

  const currentCurrency = SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency);
  const currentLang = SUPPORTED_LANGUAGES.find(l => l.code === selectedLanguage);

  return (
    <aside 
      className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-slate-200 border-b border-blue-800/40 py-2 px-4 text-xs relative"
      role="region"
      aria-label="IP Geolocation Detection"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
        
        {/* Left: Location & IP detail */}
        <div className="flex items-center space-x-2.5 min-w-0">
          <span className="text-base shrink-0">{locationInfo.flag}</span>
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs flex-wrap">
            <span className="font-semibold text-white">
              {t.detectedLocation}:
            </span>
            <span className="text-blue-300 font-bold">
              {locationInfo.city ? `${locationInfo.city}, ` : ''}{locationInfo.countryName}
            </span>
            <span className="hidden md:inline-block text-slate-400">
              (IP: <span className="font-mono text-slate-300">{locationInfo.ip}</span>)
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-300 flex items-center space-x-1">
              <span>Auto-Currency:</span>
              <strong className="text-amber-400 font-mono">{selectedCurrency} ({currentCurrency?.symbol})</strong>
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-300 flex items-center space-x-1">
              <span>Language:</span>
              <strong className="text-blue-200">{currentLang?.nativeName || 'English'}</strong>
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={onOpenIpModal}
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-2.5 py-1 rounded-md text-[11px] flex items-center space-x-1.5 transition-colors shadow-2xs"
          >
            <Sparkles className="w-3 h-3 text-blue-200" />
            <span>{t.switchCountry || 'Change / Test IP'}</span>
          </button>

          <button
            onClick={onDismiss}
            className="text-slate-400 hover:text-white p-1 rounded transition-colors"
            title={t.dismiss || 'Dismiss'}
            aria-label="Dismiss location banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </aside>
  );
};
