import React from 'react';
import { Phone, Mail, Globe, LogIn, LogOut, CheckCircle2, Sparkles } from 'lucide-react';
import { Currency, CurrencyCode } from '../types';
import { SUPPORTED_CURRENCIES } from '../data/coursesData';
import { LanguageCode, SUPPORTED_LANGUAGES } from '../services/ipLocationService';
import { Translations } from '../services/i18n';

interface HeaderProps {
  selectedCurrency: CurrencyCode;
  onSelectCurrency: (code: CurrencyCode) => void;
  selectedLanguage: LanguageCode;
  onSelectLanguage: (lang: LanguageCode) => void;
  user: { displayName?: string | null; email?: string | null; photoURL?: string | null } | null;
  onGoogleSignIn: () => void;
  onLogout: () => void;
  onOpenAdmin?: () => void;
  t: Translations;
}

export const Header: React.FC<HeaderProps> = ({ selectedCurrency, onSelectCurrency, selectedLanguage, onSelectLanguage, user, onGoogleSignIn, onLogout, onOpenAdmin, t }) => (
  <header className="bg-[#171717] text-white border-b border-[#2a2a2a]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-5 text-xs text-[#d7d7d7]">
          <span className="flex items-center gap-2"><Phone className="size-4 text-[#c51f3b]" /> US: +1 470 260 0084</span>
          <span className="hidden md:flex items-center gap-2"><Phone className="size-4 text-[#c51f3b]" /> UK: +44 20 3322 3280</span>
          <a className="hidden lg:flex items-center gap-2 hover:text-white" href="mailto:support@mindbel.com"><Mail className="size-4 text-[#c51f3b]" /> support@mindbel.com</a>
        </div>
        <div className="flex items-center gap-2">
          {onOpenAdmin && <button onClick={onOpenAdmin} className="flex items-center gap-2 rounded-md border border-[#c51f3b] px-3 py-2 text-xs font-semibold text-white hover:bg-[#c51f3b] transition-colors"><Sparkles className="size-4" /> Admin CRM</button>}
          <label className="flex items-center gap-1 rounded-md border border-[#3a3a3a] px-2 py-1.5 text-xs"><Globe className="size-3.5 text-[#e04a5f]" /><span className="sr-only">Language</span><select value={selectedLanguage} onChange={(e) => onSelectLanguage(e.target.value as LanguageCode)} className="bg-transparent text-white outline-none"><option value="en">English</option></select></label>
          <label className="rounded-md border border-[#3a3a3a] px-2 py-1.5 text-xs"><span className="sr-only">Currency</span><select value={selectedCurrency} onChange={(e) => onSelectCurrency(e.target.value as CurrencyCode)} className="bg-transparent text-white outline-none">{SUPPORTED_CURRENCIES.map((c: Currency) => <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>)}</select></label>
          {user ? <div className="flex items-center gap-2"><span className="hidden sm:flex items-center gap-2 text-xs"><CheckCircle2 className="size-4 text-[#e04a5f]" />{user.displayName || user.email}</span><button onClick={onLogout} aria-label={t.signOut} className="rounded p-1 text-[#bdbdbd] hover:text-white"><LogOut className="size-4" /></button></div> : <button onClick={onGoogleSignIn} className="flex items-center gap-2 rounded-md bg-[#c51f3b] px-3 py-2 text-xs font-semibold hover:bg-[#a91932]"><LogIn className="size-4" />{t.signIn}</button>}
        </div>
      </div>
    </div>
  </header>
);
