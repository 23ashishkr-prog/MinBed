import React, { useState } from 'react';
import { 
  X, 
  CreditCard, 
  ShieldCheck, 
  Lock, 
  Globe, 
  Building, 
  FileText, 
  CheckCircle2, 
  Layers, 
  ArrowRight, 
  Receipt, 
  Smartphone, 
  Zap,
  HelpCircle,
  Download,
  DollarSign
} from 'lucide-react';
import { CurrencyCode } from '../types';
import { SUPPORTED_CURRENCIES } from '../data/coursesData';

interface PaymentGatewayInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCurrency: CurrencyCode;
  onOpenDocReader?: (docId: string) => void;
}

export const PaymentGatewayInfoModal: React.FC<PaymentGatewayInfoModalProps> = ({
  isOpen,
  onClose,
  selectedCurrency,
  onOpenDocReader
}) => {
  const [activeTab, setActiveTab] = useState<'stack' | 'india_upi' | 'corporate_po' | 'security' | 'faq'>('stack');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800 p-2 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-600/30 rounded-xl border border-blue-400/40 text-blue-400">
              <CreditCard className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-emerald-500/20 text-emerald-300 text-xs px-2.5 py-0.5 rounded-md border border-emerald-500/40 font-mono font-bold">
                  PCI-DSS Level 1 Compliant
                </span>
                <span className="text-xs text-slate-400">v4.2 Global Setup</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1 font-['Outfit']">
                Invensis Payment Gateway & Invoicing Architecture
              </h2>
            </div>
          </div>

          <p className="text-xs text-slate-300 mt-2 max-w-2xl">
            Detailed breakdown of how the Invensis Learning platform processes multi-currency payments, Indian UPI/GST, corporate purchase orders, and 256-bit encrypted transactions worldwide.
          </p>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 mt-5 pt-3 border-t border-slate-800 text-xs">
            <button
              onClick={() => setActiveTab('stack')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeTab === 'stack' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-slate-200 bg-slate-800/60'
              }`}
            >
              1. Multi-Gateway Stack
            </button>
            <button
              onClick={() => setActiveTab('india_upi')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeTab === 'india_upi' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-slate-200 bg-slate-800/60'
              }`}
            >
              2. India UPI & GST Engine
            </button>
            <button
              onClick={() => setActiveTab('corporate_po')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeTab === 'corporate_po' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-slate-200 bg-slate-800/60'
              }`}
            >
              3. Corporate PO & Net 30
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeTab === 'security' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-slate-200 bg-slate-800/60'
              }`}
            >
              4. Security & Compliance
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeTab === 'faq' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-slate-200 bg-slate-800/60'
              }`}
            >
              5. Refund & Guarantee Terms
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 bg-slate-50 text-slate-800 text-xs sm:text-sm">
          
          {/* TAB 1: Multi-Gateway Stack */}
          {activeTab === 'stack' && (
            <div className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Gateway 1: Stripe */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-base font-['Outfit']">Stripe Global</span>
                    <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-200">Global Primary</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Powers international credit & debit cards (Visa, MasterCard, AMEX, Discover, Diners Club, JCB) and digital wallets across North America, Europe, APAC & Middle East.
                  </p>
                  <div className="space-y-1.5 text-xs text-slate-700 border-t border-slate-100 pt-2">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Apple Pay & Google Pay 1-Click</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>SEPA, iDEAL, BACS Direct Debit</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>3D Secure 2.0 Dynamic Auth</span>
                    </div>
                  </div>
                </div>

                {/* Gateway 2: Razorpay */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-base font-['Outfit']">Razorpay India</span>
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200">INR Domestic</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Dedicated payment rail for India, supporting UPI QR, GPay, PhonePe, Paytm, RuPay cards, NetBanking across 58+ banks, and automated 18% GST tax invoices.
                  </p>
                  <div className="space-y-1.5 text-xs text-slate-700 border-t border-slate-100 pt-2">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Instant UPI Intent & VPA Routing</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>No-Cost EMI (3 to 12 months)</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>GSTIN B2B Invoice Generation</span>
                    </div>
                  </div>
                </div>

                {/* Gateway 3: Corporate PO / PayPal */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-base font-['Outfit']">Corporate PO & BNPL</span>
                    <span className="bg-purple-50 text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded border border-purple-200">Enterprise / BNPL</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Net 30 Purchase Orders for enterprise teams, PayPal for international buyers, and Klarna/Affirm for 3x/4x interest-free student installments.
                  </p>
                  <div className="space-y-1.5 text-xs text-slate-700 border-t border-slate-100 pt-2">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Net 30 Corporate PO Invoicing</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>ACH, SEPA & SWIFT Wire Transfer</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Klarna & Affirm 0% APR split</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Currency Support Table */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
                <h3 className="font-bold text-slate-900 text-sm font-['Outfit'] flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-blue-600" />
                  <span>Dynamic Multi-Currency Settlement Matrix (13 Global Currencies)</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5 text-center">
                  {SUPPORTED_CURRENCIES.map((curr) => (
                    <div key={curr.code} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="text-lg block">{curr.flag}</span>
                      <span className="font-bold text-slate-900 text-xs mt-1 block">{curr.code}</span>
                      <span className="text-[10px] text-slate-500">{curr.symbol}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: India UPI & GST Engine */}
          {activeTab === 'india_upi' && (
            <div className="space-y-6">
              
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base font-['Outfit']">
                      India Real-Time UPI & Direct NetBanking Architecture
                    </h3>
                    <p className="text-xs text-slate-500">
                      Zero-fee instant settlement via National Payments Corporation of India (NPCI) & Razorpay.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <h4 className="font-bold text-slate-900 text-xs">Supported UPI Apps & Handles</h4>
                    <p className="text-xs text-slate-600">
                      Google Pay, PhonePe, Paytm, BHIM, Cred UPI, Amazon Pay, and all bank UPI handles (@okhdfcbank, @oksbi, @ybl, @axl, @paytm).
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <h4 className="font-bold text-slate-900 text-xs">Indian Tax Invoicing (GST 18%)</h4>
                    <p className="text-xs text-slate-600">
                      Invensis Technologies Pvt. Ltd. issues official GST-compliant tax invoices with SAC code <strong>999293</strong> (Commercial Training & Coaching Services). GSTIN input enabled for corporate input tax credit.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-900">
                  <strong>India Entity Details:</strong> Invensis Technologies Pvt. Ltd., GSTIN: 29AAACI3129K1Z5, Registered Office: Bangalore, Karnataka, India.
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: Corporate PO & Net 30 */}
          {activeTab === 'corporate_po' && (
            <div className="space-y-6">
              
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-700">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base font-['Outfit']">
                      Enterprise Purchase Order (PO) & Net 30 Invoicing Workflow
                    </h3>
                    <p className="text-xs text-slate-500">
                      Designed for corporate training coordinators, L&D managers, and procurement teams.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start space-x-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="w-6 h-6 rounded-md bg-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">1</span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs">Instant PO Checkout</h4>
                      <p className="text-xs text-slate-600">Corporate client selects course batches, enters company PO Number, billing address, and Tax ID (EIN / VAT / GSTIN).</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="w-6 h-6 rounded-md bg-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">2</span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs">Automated Proforma & Tax Invoice Generation</h4>
                      <p className="text-xs text-slate-600">System automatically emails official W-9 form (US), vendor registration documents, and Net 30 tax invoice to Accounts Payable.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="w-6 h-6 rounded-md bg-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">3</span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs">Settlement via Wire / ACH</h4>
                      <p className="text-xs text-slate-600">Payment settled within 30 days via ACH Direct Deposit (US), SEPA Bank Transfer (Europe), or SWIFT International Wire.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: Security & Compliance */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base font-['Outfit']">
                      Security Standards, Card Vaulting & Fraud Prevention
                    </h3>
                    <p className="text-xs text-slate-500">
                      Zero card data storage on local servers; 100% tokenized through PCI-DSS Level 1 audited vaults.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                    <div className="flex items-center space-x-2 text-slate-900 font-bold text-xs">
                      <Lock className="w-4 h-4 text-emerald-600" />
                      <span>256-Bit SSL / TLS 1.3</span>
                    </div>
                    <p className="text-xs text-slate-600">
                      All browser-to-server and checkout communications are encrypted with TLS 1.3 using modern AES-256 ciphers.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                    <div className="flex items-center space-x-2 text-slate-900 font-bold text-xs">
                      <ShieldCheck className="w-4 h-4 text-blue-600" />
                      <span>Stripe Radar & 3D Secure 2</span>
                    </div>
                    <p className="text-xs text-slate-600">
                      Automated machine learning fraud detection blocks suspicious transactions and challenges high-risk payments with biometric OTP.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: Refund & Guarantee */}
          {activeTab === 'faq' && (
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-3">
                <h3 className="font-bold text-slate-900 text-sm font-['Outfit']">
                  100% Money-Back & Exam Pass Guarantee Terms
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Invensis Learning provides a 100% money-back guarantee. If you attend Session 1 of any live virtual course and are not completely satisfied, you can request a 100% refund prior to Session 2 with no cancellation penalty.
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Additionally, under our Take2 Retake Guarantee, if a student does not pass their official certification exam on their first attempt, Invensis provides free 1-on-1 mentoring and fully funds their second official exam voucher.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="bg-white p-4 px-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2 text-slate-500">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Secure 256-Bit SSL Checkout Architecture • Invensis Learning Inc.</span>
          </div>

          <div className="flex items-center space-x-2">
            {onOpenDocReader && (
              <button
                onClick={() => {
                  onClose();
                  onOpenDocReader('1_invensis_payment_gateway_manual');
                }}
                className="text-blue-600 hover:text-blue-800 font-bold px-3 py-1.5 rounded-lg text-xs"
              >
                Read Official Payment Manual (.pdf) →
              </button>
            )}

            <button
              onClick={onClose}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2 rounded-lg transition-colors text-xs"
            >
              Close Guide
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
