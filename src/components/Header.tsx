import React from 'react';
import { Phone, Mail, Globe, FolderGit2, LogIn, LogOut, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { Currency, CurrencyCode } from '../types';
import { SUPPORTED_CURRENCIES } from '../data/coursesData';
import { User } from 'firebase/auth';
import { TARGET_DRIVE_FOLDER_ID } from '../services/googleDriveService';
import { LanguageCode, SUPPORTED_LANGUAGES, UserLocationInfo } from '../services/ipLocationService';
import { Translations } from '../services/i18n';

interface HeaderProps {
  selectedCurrency: CurrencyCode;
  onSelectCurrency: (code: CurrencyCode) => void;
  selectedLanguage: LanguageCode;
  onSelectLanguage: (lang: LanguageCode) => void;
  locationInfo: UserLocationInfo | null;
  onOpenIpModal: () => void;
  user: User | null;
  onOpenDriveModal: () => void;
  onGoogleSignIn: () => void;
  onLogout: () => void;
  onOpenAdmin?: () => void;
  driveFileCount: number;
  isDriveSyncing: boolean;
  t: Translations;
}

export const Header: React.FC<HeaderProps> = ({
  selectedCurrency,
  onSelectCurrency,
  selectedLanguage,
  onSelectLanguage,
  locationInfo,
  onOpenIpModal,
  user,
  onOpenDriveModal,
  onGoogleSignIn,
  onLogout,
  onOpenAdmin,
  driveFileCount,
  isDriveSyncing,
  t
}) => {
  return (
    <header className="bg-slate-900 text-slate-300 text-xs border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between py-2 gap-y-2">
          
          {/* Left: Contact Helplines */}
          <div className="flex items-center space-x-3 sm:space-x-5 flex-wrap">
            <div className="flex items-center space-x-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>{t.topHelpUS || 'US: +1 470 260 0084'}</span>
            </div>
            <div className="hidden md:flex items-center space-x-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>{t.topHelpUK || 'UK: +44 20 3322 3280'}</span>
            </div>
            <div className="hidden lg:flex items-center space-x-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>{t.topHelpIND || 'IND: +91 96202 00784'}</span>
            </div>
            <div className="hidden sm:flex items-center space-x-1.5 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <a href="mailto:support@invensislearning.com" className="hover:underline">support@invensislearning.com</a>
            </div>
          </div>

          {/* Right: IP Location Pill, Language, Currency & User Auth & Admin CRM */}
          <div className="flex items-center space-x-2 sm:space-x-3 flex-wrap">
            
            {/* Admin / CRM Portal Toggle */}
            {onOpenAdmin && (
              <button
                id="header-admin-crm-btn"
                onClick={onOpenAdmin}
                className="flex items-center space-x-1 bg-blue-900/60 hover:bg-blue-800 text-blue-200 hover:text-white px-2 py-1 rounded-md border border-blue-700/60 text-[11px] font-bold transition-colors"
                title="Open Backend Admin CRM & SEO Portal"
              >
                <Sparkles className="w-3 h-3 text-blue-400" />
                <span>Admin CRM</span>
              </button>
            )}

            {/* IP Geolocation Pill */}
            <button
              id="header-ip-location-btn"
              onClick={onOpenIpModal}
              className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-750 text-slate-200 px-2 py-1 rounded-md border border-slate-700 hover:border-blue-500 transition-all text-[11px] font-medium group"
              title="Tracked IP Geolocation: Click to view details or test other countries"
            >
              <span className="text-sm">{locationInfo?.flag || '🌐'}</span>
              <span className="max-w-[100px] truncate text-slate-200 group-hover:text-blue-300 font-semibold">
                {locationInfo?.countryName || 'Global'}
              </span>
              <Sparkles className="w-2.5 h-2.5 text-blue-400 opacity-70 group-hover:opacity-100" />
            </button>

            {/* Language Selector */}
            <div className="flex items-center space-x-1 bg-slate-800 px-2 py-0.5 rounded-md border border-slate-700">
              <Globe className="w-3 h-3 text-slate-400 shrink-0" />
              <select
                id="language-selector"
                value={selectedLanguage}
                onChange={(e) => onSelectLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-slate-200 text-xs font-medium focus:outline-none cursor-pointer"
                aria-label="Select Language"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                    {l.flag} {l.name} ({l.nativeName})
                  </option>
                ))}
              </select>
            </div>

            {/* Currency Selector */}
            <div className="flex items-center space-x-1 bg-slate-800 px-2 py-0.5 rounded-md border border-slate-700">
              <select
                id="currency-selector"
                value={selectedCurrency}
                onChange={(e) => onSelectCurrency(e.target.value as CurrencyCode)}
                className="bg-transparent text-slate-200 text-xs font-semibold focus:outline-none cursor-pointer"
                aria-label="Select Currency"
              >
                {SUPPORTED_CURRENCIES.map((c: Currency) => (
                  <option key={c.code} value={c.code} className="bg-slate-900 text-white">
                    {c.flag} {c.code} ({c.symbol})
                  </option>
                ))}
              </select>
            </div>

            {/* Google Drive Sync Pill */}
            <button
              id="header-drive-sync-btn"
              onClick={onOpenDriveModal}
              className="hidden sm:flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-2 py-1 rounded-md border border-slate-700 transition-colors text-[11px] font-medium"
              title={`Target Drive Folder: ${TARGET_DRIVE_FOLDER_ID}`}
            >
              <FolderGit2 className={`w-3.5 h-3.5 ${isDriveSyncing ? 'text-blue-400 animate-spin' : 'text-emerald-400'}`} />
              <span className="hidden md:inline">{t.driveDataHub}</span>
              <span className="bg-emerald-500/20 text-emerald-300 font-mono text-[10px] px-1.5 py-0.2 rounded border border-emerald-500/30">
                {driveFileCount}
              </span>
            </button>

            {/* Admin CRM Access Button */}
            {onOpenAdmin && (
              <button
                id="header-admin-crm-btn"
                onClick={onOpenAdmin}
                className="flex items-center space-x-1 bg-blue-950/90 hover:bg-blue-900 text-blue-300 hover:text-white px-2 py-1 rounded-md border border-blue-800/80 transition-colors text-[11px] font-semibold cursor-pointer"
                title="Admin & CRM Portal Login"
              >
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span>Admin CRM</span>
              </button>
            )}

            {/* Auth / Account */}
            {user ? (
              <div className="flex items-center space-x-1.5">
                <div className="flex items-center space-x-1.5 bg-slate-800 px-2 py-1 rounded-md border border-slate-700">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || 'User'} className="w-4 h-4 rounded-full" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  )}
                  <span className="text-slate-200 font-medium max-w-[80px] truncate text-[11px]">
                    {user.displayName || user.email?.split('@')[0]}
                  </span>
                </div>
                <button
                  id="logout-btn"
                  onClick={onLogout}
                  className="text-slate-400 hover:text-rose-400 p-1 transition-colors rounded"
                  title={t.signOut}
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                id="header-signin-btn"
                onClick={onGoogleSignIn}
                className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-2.5 py-1 rounded-md transition-colors text-[11px]"
              >
                <LogIn className="w-3 h-3" />
                <span>{t.signIn}</span>
              </button>
            )}

          </div>

        </div>
      </div>
    </header>
  );
};

