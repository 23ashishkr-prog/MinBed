import React, { useState } from 'react';
import { 
  X, 
  Globe2, 
  MapPin, 
  Network, 
  Coins, 
  Languages, 
  RotateCcw, 
  CheckCircle, 
  Radio,
  Server,
  Zap,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { CurrencyCode } from '../types';
import { 
  UserLocationInfo, 
  LanguageCode, 
  SUPPORTED_LANGUAGES, 
  SIMULATED_LOCATIONS, 
  SimulatedLocation, 
  trackUserIpLocation, 
  clearIpCache 
} from '../services/ipLocationService';
import { SUPPORTED_CURRENCIES } from '../data/coursesData';
import { Translations, getTranslations } from '../services/i18n';

interface IpLocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  locationInfo: UserLocationInfo | null;
  selectedLanguage: LanguageCode;
  selectedCurrency: CurrencyCode;
  onSelectLanguage: (lang: LanguageCode) => void;
  onSelectCurrency: (curr: CurrencyCode) => void;
  onSimulateLocation?: (sim: UserLocationInfo) => void;
  onApplySimulatedLocation?: (sim: SimulatedLocation) => void;
  onResetLocation?: () => void;
  onRefreshIpDetection?: () => Promise<void>;
  t?: Translations;
}

export const IpLocationModal: React.FC<IpLocationModalProps> = ({
  isOpen,
  onClose,
  locationInfo,
  selectedLanguage,
  selectedCurrency,
  onSelectLanguage,
  onSelectCurrency,
  onSimulateLocation,
  onApplySimulatedLocation,
  onResetLocation,
  onRefreshIpDetection,
  t
}) => {
  const [activeTab, setActiveTab] = useState<'details' | 'simulator' | 'manual'>('details');
  const [isRefreshing, setIsRefreshing] = useState(false);

  if (!isOpen) return null;

  const currentT = t || getTranslations(selectedLanguage);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    clearIpCache();
    if (onResetLocation) {
      onResetLocation();
    } else if (onRefreshIpDetection) {
      await onRefreshIpDetection();
    }
    setIsRefreshing(false);
  };

  const handleApplyPreset = (loc: SimulatedLocation) => {
    const simulatedInfo: UserLocationInfo = {
      ip: loc.sampleIp,
      countryCode: loc.countryCode,
      countryName: loc.countryName,
      city: loc.city,
      region: loc.region,
      timezone: loc.timezone,
      isp: loc.isp,
      detectedCurrency: loc.currency,
      detectedLanguage: loc.language,
      isDetected: true,
      source: 'simulated',
      flag: loc.flag,
    };

    if (onSimulateLocation) {
      onSimulateLocation(simulatedInfo);
    } else if (onApplySimulatedLocation) {
      onApplySimulatedLocation(loc);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ip-modal-title"
      >
        
        {/* Modal Header */}
        <header className="bg-slate-900 text-white px-6 py-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-blue-600 rounded-xl text-white shadow-xs">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <h2 id="ip-modal-title" className="text-base font-bold text-white font-['Outfit'] flex items-center space-x-2">
                <span>IP Address Tracking & Auto-Localization</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Real-time IP geolocation with automatic country, currency & language mapping
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Tab Navigation */}
        <nav className="flex border-b border-slate-200 bg-slate-50 px-6 pt-2 gap-2 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('details')}
            className={`pb-3 px-3.5 border-b-2 flex items-center space-x-1.5 transition-colors ${
              activeTab === 'details'
                ? 'border-blue-600 text-blue-600 font-bold bg-white rounded-t-lg border-t border-x border-slate-200 -mb-px'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Detected IP Details</span>
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className={`pb-3 px-3.5 border-b-2 flex items-center space-x-1.5 transition-colors ${
              activeTab === 'simulator'
                ? 'border-blue-600 text-blue-600 font-bold bg-white rounded-t-lg border-t border-x border-slate-200 -mb-px'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Test Country Simulator ({SIMULATED_LOCATIONS.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('manual')}
            className={`pb-3 px-3.5 border-b-2 flex items-center space-x-1.5 transition-colors ${
              activeTab === 'manual'
                ? 'border-blue-600 text-blue-600 font-bold bg-white rounded-t-lg border-t border-x border-slate-200 -mb-px'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>Manual Settings</span>
          </button>
        </nav>

        {/* Tab Content Body */}
        <main className="p-6 overflow-y-auto space-y-5 text-xs text-slate-700">
          
          {/* TAB 1: DETECTED IP DETAILS */}
          {activeTab === 'details' && (
            <div className="space-y-4">
              
              {/* Primary Detected Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4.5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">{locationInfo?.flag || '🌐'}</span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {locationInfo?.countryName || 'Detecting country...'} ({locationInfo?.countryCode || '--'})
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        {locationInfo?.city ? `${locationInfo.city}, ` : ''}{locationInfo?.region || 'Detected Region'}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Live Tracking</span>
                  </span>
                </div>

                {/* Grid details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">IP Address</span>
                    <span className="font-mono font-bold text-slate-900 text-sm flex items-center space-x-1.5">
                      <Network className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{locationInfo?.ip || '127.0.0.1'}</span>
                    </span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Auto-Assigned Currency</span>
                    <span className="font-bold text-blue-700 text-sm flex items-center space-x-1.5">
                      <Coins className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{selectedCurrency} ({SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency)?.symbol})</span>
                    </span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Auto-Assigned Language</span>
                    <span className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
                      <Languages className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{SUPPORTED_LANGUAGES.find(l => l.code === selectedLanguage)?.nativeName} ({selectedLanguage.toUpperCase()})</span>
                    </span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Network & Timezone</span>
                    <span className="font-semibold text-slate-800 text-xs truncate block">
                      {locationInfo?.timezone || 'UTC'} • {locationInfo?.isp || 'ISP Provider'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Geo Detection Methodology Note */}
              <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3.5 text-[11px] text-slate-600 leading-relaxed space-y-1">
                <div className="flex items-center space-x-1.5 text-blue-900 font-bold text-xs mb-1">
                  <Zap className="w-4 h-4 text-blue-600" />
                  <span>How Invensis IP Geolocation Works</span>
                </div>
                <p>
                  1. When a user opens Invensis Learning, the system executes an automated IP lookup to pinpoint their country of origin.
                </p>
                <p>
                  2. The application automatically maps the country to its official localized currency (e.g. USD, EUR, GBP, AED, INR, JPY, CAD, AUD) and official language (e.g. English, Spanish, German, French, Arabic with RTL layout, Japanese, Hindi).
                </p>
                <p>
                  3. If you are behind a VPN or wish to test other international pricing, you can use the <strong>Test Country Simulator</strong> tab.
                </p>
              </div>

              {/* Refresh Action */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-slate-400">
                  Data source: <code className="text-slate-600 font-mono">{locationInfo?.source || 'IP Geolocation Engine'}</code>
                </span>
                <button
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-3.5 py-1.5 rounded-lg flex items-center space-x-1.5 transition-colors disabled:opacity-50"
                >
                  <RotateCcw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
                  <span>{isRefreshing ? 'Retracking IP...' : 'Force Re-detect IP'}</span>
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: TEST COUNTRY SIMULATOR */}
          {activeTab === 'simulator' && (
            <div className="space-y-3">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-slate-600 text-[11px]">
                <p className="font-semibold text-slate-900 mb-0.5">Simulate Traffic From Any Country</p>
                Click any preset location below to simulate an IP visit from that country. The website will instantly convert prices into local currency and translate all content into the country's native language.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SIMULATED_LOCATIONS.map((loc) => {
                  const isCurrent = locationInfo?.countryCode === loc.countryCode;
                  return (
                    <button
                      key={loc.id}
                      onClick={() => {
                        handleApplyPreset(loc);
                        onClose();
                      }}
                      className={`p-3 rounded-xl border text-left transition-all flex items-start justify-between group ${
                        isCurrent
                          ? 'border-blue-600 bg-blue-50/50 shadow-xs'
                          : 'border-slate-200 hover:border-blue-400 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start space-x-2.5">
                        <span className="text-2xl shrink-0">{loc.flag}</span>
                        <div>
                          <div className="font-bold text-slate-900 text-xs flex items-center space-x-1">
                            <span>{loc.name}</span>
                            {isCurrent && (
                              <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            )}
                          </div>
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                            IP: {loc.sampleIp}
                          </p>
                          <div className="flex items-center space-x-2 mt-1 text-[10px]">
                            <span className="font-bold text-blue-700 bg-blue-100/60 px-1.5 py-0.2 rounded">
                              {loc.currency}
                            </span>
                            <span className="text-slate-500 font-medium">
                              Lang: {loc.language.toUpperCase()}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span className="text-[10px] font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity mt-1">
                        Apply →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: MANUAL SETTINGS */}
          {activeTab === 'manual' && (
            <div className="space-y-4">
              {/* Language Selection */}
              <div>
                <label className="block font-bold text-slate-900 mb-2 text-xs">
                  Preferred Website Language
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => onSelectLanguage(lang.code)}
                      className={`p-2.5 rounded-lg border text-left flex items-center justify-between text-xs transition-colors ${
                        selectedLanguage === lang.code
                          ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <span>{lang.flag}</span>
                        <span className="truncate">{lang.nativeName}</span>
                      </div>
                      {selectedLanguage === lang.code && (
                        <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 ml-1" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Currency Selection */}
              <div className="pt-3 border-t border-slate-200">
                <label className="block font-bold text-slate-900 mb-2 text-xs">
                  Preferred Currency
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SUPPORTED_CURRENCIES.map((curr) => (
                    <button
                      key={curr.code}
                      onClick={() => onSelectCurrency(curr.code)}
                      className={`p-2.5 rounded-lg border text-left flex items-center justify-between text-xs transition-colors ${
                        selectedCurrency === curr.code
                          ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center space-x-1.5">
                        <span>{curr.flag}</span>
                        <span className="font-bold">{curr.code}</span>
                        <span className="text-slate-400">({curr.symbol})</span>
                      </div>
                      {selectedCurrency === curr.code && (
                        <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 ml-1" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>

        {/* Modal Footer */}
        <footer className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-1 text-[11px] text-slate-500">
            <Radio className="w-3 h-3 text-emerald-500 animate-ping shrink-0" />
            <span>Tracking active for your session</span>
          </div>

          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2 rounded-lg text-xs transition-colors shadow-xs"
          >
            {currentT?.close || 'Done'}
          </button>
        </footer>

      </div>
    </div>
  );
};
