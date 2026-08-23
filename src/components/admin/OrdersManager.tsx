import React, { useState } from 'react';
import { 
  CreditCard, 
  Search, 
  Download, 
  ExternalLink, 
  CheckCircle2, 
  Building2, 
  User, 
  DollarSign, 
  FileText,
  Clock,
  Printer
} from 'lucide-react';
import { LearnerEnrollment, Course } from '../../types';

interface OrdersManagerProps {
  enrollments: LearnerEnrollment[];
  courses: Course[];
}

export const OrdersManager: React.FC<OrdersManagerProps> = ({
  enrollments,
  courses
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEnrollment, setSelectedEnrollment] = useState<LearnerEnrollment | null>(enrollments[0] || null);

  const filtered = enrollments.filter(e => {
    const query = searchQuery.toLowerCase();
    const course = courses.find(c => c.id === e.courseId);
    return (
      e.firstName.toLowerCase().includes(query) ||
      e.lastName.toLowerCase().includes(query) ||
      e.email.toLowerCase().includes(query) ||
      (e.paymentTransactionId && e.paymentTransactionId.toLowerCase().includes(query)) ||
      (course && course.title.toLowerCase().includes(query))
    );
  });

  const getGatewayBadge = (method?: string) => {
    switch (method) {
      case 'credit_card':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'razorpay_upi':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'paypal':
        return 'bg-sky-100 text-sky-800 border-sky-200';
      case 'corporate_po':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search transactions by learner name, email, transaction ID, or course..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Orders List */}
        <div className="lg:col-span-6 space-y-3 max-h-[700px] overflow-y-auto pr-1">
          {filtered.map((enr, i) => {
            const course = courses.find(c => c.id === enr.courseId);
            const isSelected = selectedEnrollment === enr;
            return (
              <div
                key={i}
                onClick={() => setSelectedEnrollment(enr)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected 
                    ? 'bg-blue-50/80 border-blue-400 shadow-xs' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getGatewayBadge(enr.paymentMethod)}`}>
                        {enr.paymentMethod?.toUpperCase().replace('_', ' ') || 'CREDIT CARD'}
                      </span>
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded font-bold border border-emerald-200">
                        Paid Confirmed
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-900 mt-1.5 font-['Outfit']">
                      {enr.firstName} {enr.lastName}
                    </h4>
                    <p className="text-[11px] text-slate-500">{enr.email} · {enr.country}</p>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-extrabold text-slate-900 font-mono">
                      {enr.selectedCurrency} {enr.totalAmount.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono block">
                      Txn: {enr.paymentTransactionId?.slice(0, 14)}...
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 text-xs text-slate-600 flex items-center justify-between">
                  <span className="font-semibold truncate max-w-[260px] text-slate-800">
                    {course?.title || enr.courseId}
                  </span>
                  <span className="text-[10px] text-slate-400">{enr.company || 'Direct Learner'}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Order & Invoice Detail */}
        <div className="lg:col-span-6">
          {selectedEnrollment ? (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5 sticky top-24">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400">Order Invoice Specification</span>
                  <h3 className="text-base font-bold text-slate-900 font-['Outfit'] mt-0.5">
                    {selectedEnrollment.firstName} {selectedEnrollment.lastName}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono">{selectedEnrollment.paymentTransactionId}</p>
                </div>

                <button
                  onClick={() => window.print()}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Invoice</span>
                </button>
              </div>

              {/* Summary Items */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Enrolled Course:</span>
                  <strong className="text-slate-900">{courses.find(c => c.id === selectedEnrollment.courseId)?.title}</strong>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Learner Email:</span>
                  <span className="text-slate-900 font-medium">{selectedEnrollment.email}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Phone Number:</span>
                  <span className="text-slate-900 font-mono">{selectedEnrollment.phone}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Organization / Company:</span>
                  <span className="text-slate-900 font-medium">{selectedEnrollment.company || 'Self-Sponsored'}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Exam Voucher Included:</span>
                  <span className="text-emerald-700 font-bold">Yes (100% Exam Pass Guarantee)</span>
                </div>
                {selectedEnrollment.discountCodeApplied && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount Coupon ({selectedEnrollment.discountCodeApplied}):</span>
                    <span>- {selectedEnrollment.selectedCurrency} {selectedEnrollment.discountAmount}</span>
                  </div>
                )}
                <div className="border-t border-slate-200 pt-2 flex justify-between text-sm font-bold text-slate-900">
                  <span>Total Amount Paid:</span>
                  <span className="font-mono text-emerald-700">
                    {selectedEnrollment.selectedCurrency} {selectedEnrollment.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Billing Address & GSTIN */}
              {selectedEnrollment.billingAddress && (
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Billing & Tax Compliance</span>
                  <p className="text-slate-700">{selectedEnrollment.billingAddress.street}</p>
                  <p className="text-slate-700">
                    {selectedEnrollment.billingAddress.city}, {selectedEnrollment.billingAddress.state} {selectedEnrollment.billingAddress.postalCode}
                  </p>
                  <p className="text-slate-700 font-semibold">{selectedEnrollment.billingAddress.country}</p>
                  {selectedEnrollment.billingAddress.gstinOrTaxId && (
                    <p className="text-blue-700 font-mono font-bold mt-1">
                      GSTIN / Corporate Tax ID: {selectedEnrollment.billingAddress.gstinOrTaxId}
                    </p>
                  )}
                </div>
              )}

            </div>
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-400 text-xs">
              Select an enrollment record from the left table to inspect the transaction dossier.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
