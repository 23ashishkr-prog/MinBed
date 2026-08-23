import React, { useState } from 'react';
import { 
  X, 
  CheckCircle, 
  CreditCard, 
  Calendar, 
  Clock, 
  Award, 
  ShieldCheck, 
  Sparkles, 
  Download, 
  FileCheck, 
  ArrowRight,
  User,
  Mail,
  Phone,
  Building,
  Globe,
  Tag,
  Lock,
  Smartphone,
  Receipt,
  FileText,
  Percent,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Course, BatchSchedule, CurrencyCode, LearnerEnrollment, PaymentMethodType } from '../types';
import { SUPPORTED_CURRENCIES } from '../data/coursesData';

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
  selectedBatch?: BatchSchedule | null;
  allBatches: BatchSchedule[];
  selectedCurrency: CurrencyCode;
  onOpenPaymentInfo?: () => void;
  onEnrollmentSuccess?: (enrollment: LearnerEnrollment) => void;
}

export const EnrollmentModal: React.FC<EnrollmentModalProps> = ({
  isOpen,
  onClose,
  course,
  selectedBatch,
  allBatches,
  selectedCurrency,
  onOpenPaymentInfo,
  onEnrollmentSuccess
}) => {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);
  const [chosenBatchId, setChosenBatchId] = useState<string>(selectedBatch?.id || '');
  const [includeExamVoucher, setIncludeExamVoucher] = useState(true);
  const [includeSimulator, setIncludeSimulator] = useState(true);

  // Promo Code State
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError: boolean } | null>(null);

  // Form Fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: selectedCurrency === 'INR' ? 'India' : selectedCurrency === 'GBP' ? 'United Kingdom' : 'United States',
    company: '',
    jobTitle: '',
    poNumber: '',
    gstinOrTaxId: '',
    street: '',
    city: '',
    postalCode: ''
  });

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>(
    selectedCurrency === 'INR' ? 'razorpay_upi' : 'credit_card'
  );
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '4242 •••• •••• 4242',
    cardExpiry: '12/28',
    cardCvc: '888',
    cardName: ''
  });
  const [upiId, setUpiId] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedEnrollment, setConfirmedEnrollment] = useState<LearnerEnrollment | null>(null);

  if (!isOpen || !course) return null;

  const currencyObj = SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency) || SUPPORTED_CURRENCIES[0];
  const formatPrice = (usdAmount: number) => {
    const converted = Math.round(usdAmount * currencyObj.rateToUSD);
    return `${currencyObj.symbol}${converted.toLocaleString()}`;
  };

  const courseBatches = allBatches.filter(b => b.courseId === course.id);
  const activeBatch = courseBatches.find(b => b.id === (chosenBatchId || selectedBatch?.id)) || courseBatches[0] || selectedBatch;

  // Calculation
  const baseBatchPrice = activeBatch ? activeBatch.priceUSD : course.discountPriceUSD;
  const examVoucherFeeUSD = includeExamVoucher && !course.examDetails.isIncludedInFee ? 495 : 0;
  const simulatorFeeUSD = includeSimulator ? 99 : 0;
  const subtotalUSD = baseBatchPrice + examVoucherFeeUSD + simulatorFeeUSD;

  // Discount Calculation
  const discountAmountUSD = Math.round(subtotalUSD * (discountPercent / 100));
  const subtotalAfterDiscount = subtotalUSD - discountAmountUSD;

  // Tax calculation (18% GST if India / INR, or 0% inclusive for international)
  const isIndia = selectedCurrency === 'INR' || formData.country.toLowerCase().includes('india');
  const taxAmountUSD = isIndia ? Math.round(subtotalAfterDiscount * 0.18) : 0;
  const finalTotalUSD = subtotalAfterDiscount + taxAmountUSD;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === 'INVENSIS20') {
      setDiscountPercent(20);
      setCouponMessage({ text: '20% Global Discount Applied Successfully!', isError: false });
    } else if (code === 'EARLYBIRD') {
      setDiscountPercent(15);
      setCouponMessage({ text: '15% Early Bird Discount Applied!', isError: false });
    } else if (code === 'CERTIFY10') {
      setDiscountPercent(10);
      setCouponMessage({ text: '10% Certification Voucher Discount Applied!', isError: false });
    } else if (!code) {
      setDiscountPercent(0);
      setCouponMessage(null);
    } else {
      setDiscountPercent(0);
      setCouponMessage({ text: 'Invalid promo code. Try INVENSIS20 for 20% off.', isError: true });
    }
  };

  const handleInputChange = (field: string, val: string) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const handleCompletePaymentAndEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const txId = `TXN-${Math.random().toString(36).substring(2, 9).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const enrollmentResult: LearnerEnrollment = {
        courseId: course.id,
        batchId: activeBatch?.id || 'standard-batch',
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        country: formData.country,
        company: formData.company,
        jobTitle: formData.jobTitle,
        includeExamVoucher,
        includePracticeSimulator: includeSimulator,
        selectedCurrency,
        totalAmount: finalTotalUSD,
        paymentMethod,
        paymentTransactionId: txId,
        discountCodeApplied: discountPercent > 0 ? couponCode : undefined,
        discountAmount: discountAmountUSD,
        taxAmount: taxAmountUSD,
        poNumber: formData.poNumber,
        billingAddress: {
          street: formData.street,
          city: formData.city,
          state: '',
          postalCode: formData.postalCode,
          country: formData.country,
          gstinOrTaxId: formData.gstinOrTaxId
        }
      };
      setConfirmedEnrollment(enrollmentResult);
      if (onEnrollmentSuccess) {
        onEnrollmentSuccess(enrollmentResult);
      }
      setActiveStep(4);

      // Confetti celebration
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Safe fallback
      }
    }, 1200);
  };

  const handleDownloadInvoice = () => {
    if (!confirmedEnrollment) return;
    const invoiceText = `
================================================================================
INVENSIS LEARNING - OFFICIAL TAX INVOICE & ENROLLMENT RECEIPT
================================================================================
Invoice No: INV-2026-${confirmedEnrollment.paymentTransactionId || '78912'}
Date of Issue: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
Payment Status: CONFIRMED & SETTLED (PCI-DSS Level 1)
Payment Method: ${confirmedEnrollment.paymentMethod?.toUpperCase() || 'CREDIT_CARD'}
Transaction Reference: ${confirmedEnrollment.paymentTransactionId}

1. BILLED TO:
--------------------------------------------------------------------------------
Learner Name: ${confirmedEnrollment.firstName} ${confirmedEnrollment.lastName}
Company: ${confirmedEnrollment.company || 'Individual Registration'}
Job Title: ${confirmedEnrollment.jobTitle || 'Professional'}
Email: ${confirmedEnrollment.email}
Phone: ${confirmedEnrollment.phone}
Country: ${confirmedEnrollment.country}
${confirmedEnrollment.billingAddress?.gstinOrTaxId ? `Tax / GSTIN ID: ${confirmedEnrollment.billingAddress.gstinOrTaxId}` : ''}
${confirmedEnrollment.poNumber ? `Corporate PO Number: ${confirmedEnrollment.poNumber}` : ''}

2. COURSE & BATCH PARTICULARS:
--------------------------------------------------------------------------------
Course Title: ${course.title}
Accrediting Body: ${course.certificationBody}
PDUs / Contact Hours: ${course.pduOrContactHours} Hours
Scheduled Batch: ${activeBatch?.startDate} to ${activeBatch?.endDate} (${activeBatch?.days})
Time Slot: ${activeBatch?.timeSlot} (${activeBatch?.timezone})
Instructor: ${activeBatch?.instructor.name} (${activeBatch?.instructor.designation})
Delivery Mode: Live Virtual Interactive Classroom

3. FINANCIAL BREAKDOWN:
--------------------------------------------------------------------------------
Base Tuition Fee: ${formatPrice(baseBatchPrice)}
${includeExamVoucher && !course.examDetails.isIncludedInFee ? `Official Exam Voucher + Take2 Insurance: ${formatPrice(495)}\n` : ''}${includeSimulator ? `1,000+ Mock Exam Simulator Access: ${formatPrice(99)}\n` : ''}${discountPercent > 0 ? `Promotional Discount (${discountPercent}%): -${formatPrice(discountAmountUSD)}\n` : ''}${taxAmountUSD > 0 ? `Commercial Coaching GST (18% - SAC 999293): ${formatPrice(taxAmountUSD)}\n` : ''}
TOTAL AMOUNT PAID: ${formatPrice(finalTotalUSD)} (${currencyObj.code})

4. ACCREDITATION & GUARANTEE POLICY:
--------------------------------------------------------------------------------
- 100% Exam Pass Guarantee with free Take2 Re-examination voucher.
- 100% Money-back guarantee applicable upon completion of Day 1.
- Invensis Learning Inc. | Global Training Partner (PMI Premier ATP, AXELOS, Scrum Alliance)
================================================================================
`;
    const blob = new Blob([invoiceText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invensis_Receipt_${confirmedEnrollment.paymentTransactionId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const resetAndClose = () => {
    setActiveStep(1);
    setConfirmedEnrollment(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 sm:p-7 relative">
          <button
            onClick={resetAndClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800 p-2 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-blue-600 text-white font-bold text-[10px] uppercase px-2.5 py-0.5 rounded tracking-wide">
              Official Enrollment Checkout
            </span>
            <span className="text-xs text-slate-300">
              {course.certificationBody} • 100% Pass Guarantee
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1.5 font-['Outfit']">
            {course.title}
          </h2>

          {/* Stepper tracker */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-4 pt-3 border-t border-slate-800 text-xs">
            <div className={`flex items-center space-x-1.5 ${activeStep >= 1 ? 'text-blue-400 font-bold' : 'text-slate-500'}`}>
              <span className="w-5 h-5 rounded-md border border-current flex items-center justify-center text-[10px]">1</span>
              <span>Batch & Add-ons</span>
            </div>
            <span className="text-slate-600">→</span>
            <div className={`flex items-center space-x-1.5 ${activeStep >= 2 ? 'text-blue-400 font-bold' : 'text-slate-500'}`}>
              <span className="w-5 h-5 rounded-md border border-current flex items-center justify-center text-[10px]">2</span>
              <span>Learner Info</span>
            </div>
            <span className="text-slate-600">→</span>
            <div className={`flex items-center space-x-1.5 ${activeStep >= 3 ? 'text-blue-400 font-bold' : 'text-slate-500'}`}>
              <span className="w-5 h-5 rounded-md border border-current flex items-center justify-center text-[10px]">3</span>
              <span>Payment Gateway</span>
            </div>
            <span className="text-slate-600">→</span>
            <div className={`flex items-center space-x-1.5 ${activeStep === 4 ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>
              <span className="w-5 h-5 rounded-md border border-current flex items-center justify-center text-[10px]">4</span>
              <span>Confirmed</span>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 text-slate-800 bg-white">
          
          {/* STEP 1: Batch Selection & Add-ons */}
          {activeStep === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 font-['Outfit']">
                  Step 1: Choose Your Live Training Batch
                </h3>

                {courseBatches.length > 0 ? (
                  <div className="space-y-2.5">
                    {courseBatches.map((b) => {
                      const isSelected = (chosenBatchId || activeBatch?.id) === b.id;
                      return (
                        <div
                          key={b.id}
                          onClick={() => setChosenBatchId(b.id)}
                          className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                            isSelected
                              ? 'border-blue-600 bg-blue-50/50 shadow-2xs ring-2 ring-blue-600'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <input
                              type="radio"
                              name="batchSelection"
                              checked={isSelected}
                              onChange={() => setChosenBatchId(b.id)}
                              className="accent-blue-600 w-4 h-4"
                            />
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs font-bold text-slate-900">
                                  {new Date(b.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – {new Date(b.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </span>
                                <span className="text-[10px] font-medium bg-slate-100 text-slate-700 px-2 py-0.2 rounded">
                                  {b.days}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5">
                                🕒 {b.timeSlot} • {b.timezone} ({b.instructor.name})
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="text-sm font-extrabold text-slate-900 font-['Outfit']">
                              {formatPrice(b.priceUSD)}
                            </span>
                            <p className="text-[10px] text-emerald-700 font-semibold">
                              {b.availableSeats} seats left
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
                    Standard live virtual batch allocation will be scheduled with your dedicated course advisor.
                  </div>
                )}
              </div>

              {/* Add-ons & Included Benefits */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-['Outfit']">
                  Included Benefits & Optional Add-ons
                </h4>

                {/* Exam voucher add-on if not already in fee */}
                {!course.examDetails.isIncludedInFee && (
                  <label className="flex items-start space-x-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100/70 transition-colors">
                    <input
                      type="checkbox"
                      checked={includeExamVoucher}
                      onChange={(e) => setIncludeExamVoucher(e.target.checked)}
                      className="accent-blue-600 w-4 h-4 mt-0.5"
                    />
                    <div className="flex-1 text-xs">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>Official {course.certificationBody} Exam Voucher + Take2 Retake Insurance</span>
                        <span className="text-slate-900">+{formatPrice(495)}</span>
                      </div>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        Guaranteed official online proctored exam voucher with free retake insurance.
                      </p>
                    </div>
                  </label>
                )}

                {/* Simulator add-on */}
                <label className="flex items-start space-x-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100/70 transition-colors">
                  <input
                    type="checkbox"
                    checked={includeSimulator}
                    onChange={(e) => setIncludeSimulator(e.target.checked)}
                    className="accent-blue-600 w-4 h-4 mt-0.5"
                  />
                  <div className="flex-1 text-xs">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>1,000+ Question Exam Simulator & Analytics Dashboard</span>
                      <span className="text-slate-900">+{formatPrice(99)}</span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-0.5">
                      4 Full-length mock simulations, performance analytics, and topic heatmaps.
                    </p>
                  </div>
                </label>
              </div>

              {/* Promo Code Input */}
              <div className="pt-4 border-t border-slate-200">
                <form onSubmit={handleApplyCoupon} className="flex items-center space-x-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Enter promo code (e.g. INVENSIS20 for 20% off)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-lg text-xs transition-colors"
                  >
                    Apply Code
                  </button>
                </form>
                {couponMessage && (
                  <p className={`text-xs mt-1.5 font-medium ${couponMessage.isError ? 'text-red-600' : 'text-emerald-600'}`}>
                    {couponMessage.text}
                  </p>
                )}
              </div>

              {/* Total & Next Button */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-500">Subtotal:</span>
                    {discountPercent > 0 && (
                      <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                        -{discountPercent}% OFF
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-extrabold text-slate-900 font-['Outfit']">{formatPrice(subtotalAfterDiscount)}</p>
                </div>

                <button
                  id="enroll-step1-continue-btn"
                  onClick={() => setActiveStep(2)}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-lg text-xs sm:text-sm shadow-xs transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Continue to Learner Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Learner Details */}
          {activeStep === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 font-['Outfit']">
                  Step 2: Enter Learner Registration Details
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveStep(1)}
                  className="text-xs text-blue-600 hover:underline font-semibold"
                >
                  ← Back to Batch Selection
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">First Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      required
                      type="text"
                      placeholder="e.g. John"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Last Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      required
                      type="text"
                      placeholder="e.g. Smith"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email Address (For LMS Access) *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      required
                      type="email"
                      placeholder="john.smith@company.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone / WhatsApp Number *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      required
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Country *</label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Company / Organization</label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="e.g. Microsoft / Acme Corp"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Order Summary & Proceed to Payment Button */}
              <div className="pt-4 border-t border-slate-200 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500">Order Subtotal:</p>
                  <p className="text-2xl font-extrabold text-slate-900 font-['Outfit']">{formatPrice(subtotalAfterDiscount)}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
                      alert('Please fill in all required contact fields (Name, Email, Phone).');
                      return;
                    }
                    setActiveStep(3);
                  }}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-lg text-xs sm:text-sm shadow-xs transition-colors flex items-center justify-center space-x-2"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Proceed to Payment Gateway</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Secure Payment Gateway Selection & Authorization */}
          {activeStep === 3 && (
            <form onSubmit={handleCompletePaymentAndEnroll} className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 font-['Outfit']">
                    Step 3: Select Payment Gateway & Authorize
                  </h3>
                  <p className="text-xs text-slate-500">256-Bit SSL Encrypted • PCI-DSS Level 1 Secure Rails</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="text-xs text-blue-600 hover:underline font-semibold"
                >
                  ← Back to Details
                </button>
              </div>

              {/* Payment Method Selector Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('credit_card')}
                  className={`p-3 rounded-xl border font-bold flex flex-col items-center text-center transition-all ${
                    paymentMethod === 'credit_card'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CreditCard className="w-5 h-5 mb-1 text-blue-600" />
                  <span>Credit / Debit Card</span>
                  <span className="text-[10px] text-slate-500 font-normal">Stripe 3DS2</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('razorpay_upi')}
                  className={`p-3 rounded-xl border font-bold flex flex-col items-center text-center transition-all ${
                    paymentMethod === 'razorpay_upi'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Smartphone className="w-5 h-5 mb-1 text-emerald-600" />
                  <span>UPI / NetBanking</span>
                  <span className="text-[10px] text-slate-500 font-normal">Razorpay India</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className={`p-3 rounded-xl border font-bold flex flex-col items-center text-center transition-all ${
                    paymentMethod === 'paypal'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Globe className="w-5 h-5 mb-1 text-blue-700" />
                  <span>PayPal / Wallets</span>
                  <span className="text-[10px] text-slate-500 font-normal">Apple & Google Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('corporate_po')}
                  className={`p-3 rounded-xl border font-bold flex flex-col items-center text-center transition-all ${
                    paymentMethod === 'corporate_po'
                      ? 'border-purple-600 bg-purple-50 text-purple-900 ring-2 ring-purple-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Building className="w-5 h-5 mb-1 text-purple-600" />
                  <span>Corporate Net 30</span>
                  <span className="text-[10px] text-slate-500 font-normal">PO & Invoicing</span>
                </button>
              </div>

              {/* Payment Specific Input Area */}
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-xs space-y-4">
                
                {/* Method 1: Credit / Debit Card (Stripe) */}
                {paymentMethod === 'credit_card' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-slate-700 font-bold">
                      <span>Card Details (Visa, MasterCard, AMEX, Discover, JCB)</span>
                      <span className="text-[10px] text-emerald-600 flex items-center space-x-1">
                        <Lock className="w-3 h-3" />
                        <span>256-Bit Encrypted</span>
                      </span>
                    </div>

                    <div>
                      <label className="block text-slate-600 mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardDetails.cardNumber}
                        onChange={(e) => setCardDetails(prev => ({ ...prev, cardNumber: e.target.value }))}
                        className="w-full p-2.5 bg-white border border-slate-300 rounded-lg font-mono focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-slate-600 mb-1">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          value={cardDetails.cardExpiry}
                          onChange={(e) => setCardDetails(prev => ({ ...prev, cardExpiry: e.target.value }))}
                          className="w-full p-2.5 bg-white border border-slate-300 rounded-lg font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-600 mb-1">CVC / CVV</label>
                        <input
                          type="password"
                          maxLength={4}
                          value={cardDetails.cardCvc}
                          onChange={(e) => setCardDetails(prev => ({ ...prev, cardCvc: e.target.value }))}
                          className="w-full p-2.5 bg-white border border-slate-300 rounded-lg font-mono"
                        />
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <label className="block text-slate-600 mb-1">Billing Postal Code</label>
                        <input
                          type="text"
                          placeholder="ZIP / Postal"
                          value={formData.postalCode}
                          onChange={(e) => handleInputChange('postalCode', e.target.value)}
                          className="w-full p-2.5 bg-white border border-slate-300 rounded-lg font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Method 2: UPI / NetBanking (Razorpay) */}
                {paymentMethod === 'razorpay_upi' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-slate-700 font-bold">
                      <span>India Real-Time UPI & Direct NetBanking</span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono">0% Extra Fee</span>
                    </div>

                    <div>
                      <label className="block text-slate-600 mb-1">UPI ID / VPA Handle (Google Pay, PhonePe, Paytm, BHIM, Cred)</label>
                      <input
                        type="text"
                        placeholder="yourname@okhdfcbank or yourname@paytm"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full p-2.5 bg-white border border-slate-300 rounded-lg font-mono focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-600 mb-1">GSTIN Number (Optional - for Corporate Tax Credit)</label>
                      <input
                        type="text"
                        placeholder="29AAACI3129K1Z5"
                        value={formData.gstinOrTaxId}
                        onChange={(e) => handleInputChange('gstinOrTaxId', e.target.value)}
                        className="w-full p-2.5 bg-white border border-slate-300 rounded-lg font-mono uppercase"
                      />
                    </div>
                  </div>
                )}

                {/* Method 3: PayPal & Wallets */}
                {paymentMethod === 'paypal' && (
                  <div className="space-y-2 text-center py-3">
                    <Globe className="w-8 h-8 text-blue-600 mx-auto" />
                    <h4 className="font-bold text-slate-900 text-sm">PayPal 1-Click & Digital Wallets</h4>
                    <p className="text-slate-600 max-w-sm mx-auto text-xs">
                      You will be authenticated via PayPal secure popup or your browser&apos;s Apple Pay / Google Pay wallet.
                    </p>
                  </div>
                )}

                {/* Method 4: Corporate Net 30 PO */}
                {paymentMethod === 'corporate_po' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-slate-700 font-bold">
                      <span>Corporate Purchase Order & Net 30 Invoicing</span>
                      <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded">Net 30 Terms</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-600 mb-1">Purchase Order (PO) Number *</label>
                        <input
                          type="text"
                          placeholder="e.g. PO-2026-8891"
                          value={formData.poNumber}
                          onChange={(e) => handleInputChange('poNumber', e.target.value)}
                          className="w-full p-2.5 bg-white border border-slate-300 rounded-lg font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-600 mb-1">Corporate Tax ID / EIN / VAT</label>
                        <input
                          type="text"
                          placeholder="e.g. 46-XXXXXXX"
                          value={formData.gstinOrTaxId}
                          onChange={(e) => handleInputChange('gstinOrTaxId', e.target.value)}
                          className="w-full p-2.5 bg-white border border-slate-300 rounded-lg font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Detailed Cost Breakdown & Tax */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Batch Tuition Fee:</span>
                  <span className="font-semibold text-slate-800">{formatPrice(baseBatchPrice)}</span>
                </div>
                {includeExamVoucher && !course.examDetails.isIncludedInFee && (
                  <div className="flex justify-between text-slate-600">
                    <span>Official Exam Voucher + Take2 Insurance:</span>
                    <span className="font-semibold text-slate-800">+{formatPrice(495)}</span>
                  </div>
                )}
                {includeSimulator && (
                  <div className="flex justify-between text-slate-600">
                    <span>1,000+ Exam Simulator Access:</span>
                    <span className="font-semibold text-slate-800">+{formatPrice(99)}</span>
                  </div>
                )}
                {discountPercent > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Promo Discount ({couponCode} - {discountPercent}%):</span>
                    <span>-{formatPrice(discountAmountUSD)}</span>
                  </div>
                )}
                {taxAmountUSD > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>GST (18% Commercial Training SAC 999293):</span>
                    <span className="font-semibold text-slate-800">+{formatPrice(taxAmountUSD)}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-slate-900 font-bold text-sm">
                  <span>Total Amount Due:</span>
                  <span className="text-xl font-extrabold font-['Outfit'] text-slate-900">{formatPrice(finalTotalUSD)}</span>
                </div>
              </div>

              {/* Submit Payment Button */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <div className="text-xs text-slate-500 flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>100% Money-Back & Exam Pass Guarantee Included</span>
                </div>

                <button
                  id="enroll-pay-authorize-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-8 py-3.5 rounded-lg text-sm shadow-xs transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <Lock className="w-4 h-4" />
                  <span>{isSubmitting ? 'Authorizing Payment via Gateway...' : `Authorize & Pay ${formatPrice(finalTotalUSD)}`}</span>
                </button>
              </div>

              {onOpenPaymentInfo && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={onOpenPaymentInfo}
                    className="text-[11px] text-blue-600 hover:underline inline-flex items-center space-x-1"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>Learn how the Invensis Payment Gateway & Invoicing setup works</span>
                  </button>
                </div>
              )}

            </form>
          )}

          {/* STEP 4: Order Confirmation & Official Tax Invoice */}
          {activeStep === 4 && confirmedEnrollment && (
            <div className="text-center py-6 space-y-6">
              
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-2xs">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div>
                <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Payment Authorized • Seat Reserved
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 font-['Outfit'] mt-2">
                  Enrollment Confirmed!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-md mx-auto">
                  Thank you, <strong>{confirmedEnrollment.firstName}</strong>. Your payment was successfully processed via <strong>{confirmedEnrollment.paymentMethod?.toUpperCase()}</strong>.
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 text-left max-w-lg mx-auto space-y-3 text-xs">
                <div className="flex justify-between pb-2 border-b border-slate-200">
                  <span className="text-slate-500">Transaction ID:</span>
                  <span className="font-mono font-bold text-slate-900">{confirmedEnrollment.paymentTransactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Course Program:</span>
                  <span className="font-bold text-slate-900 text-right">{course.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Learner:</span>
                  <span className="font-semibold text-slate-900">{confirmedEnrollment.firstName} {confirmedEnrollment.lastName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">LMS Access Sent To:</span>
                  <span className="font-semibold text-slate-900">{confirmedEnrollment.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Scheduled Date:</span>
                  <span className="font-bold text-blue-700">{activeBatch?.startDate} ({activeBatch?.days})</span>
                </div>
                {confirmedEnrollment.poNumber && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">Corporate PO Number:</span>
                    <span className="font-mono font-semibold text-slate-900">{confirmedEnrollment.poNumber}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-slate-200">
                  <span className="font-bold text-slate-700">Total Settled:</span>
                  <span className="font-extrabold text-base text-slate-900 font-['Outfit']">{formatPrice(confirmedEnrollment.totalAmount)}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleDownloadInvoice}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-2.5 rounded-lg text-xs shadow-xs transition-colors flex items-center space-x-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Official Tax Invoice (.txt)</span>
                </button>

                <button
                  onClick={resetAndClose}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-lg text-xs shadow-xs transition-colors"
                >
                  Return to Course Catalog
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
