import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle, 
  FileSpreadsheet, 
  Headphones, 
  ArrowRight,
  TrendingUp,
  FolderGit2
} from 'lucide-react';
import { Course } from '../types';

interface CorporateTrainingProps {
  courses: Course[];
  onRequestQuote: () => void;
}

export const CorporateTraining: React.FC<CorporateTrainingProps> = ({
  courses,
  onRequestQuote
}) => {
  const [teamSize, setTeamSize] = useState<number>(15);
  const [selectedCourseSlug, setSelectedCourseSlug] = useState<string>(courses[0]?.id || 'pmp-certification');

  const getDiscountPercent = (size: number) => {
    if (size >= 50) return 45;
    if (size >= 25) return 35;
    if (size >= 10) return 25;
    return 15;
  };

  const selectedCourse = courses.find(c => c.id === selectedCourseSlug) || courses[0];
  const discountPercent = getDiscountPercent(teamSize);
  const standardTotal = selectedCourse ? selectedCourse.basePriceUSD * teamSize : 0;
  const discountedTotal = Math.round(standardTotal * (1 - discountPercent / 100));
  const estimatedSavings = standardTotal - discountedTotal;

  return (
    <div id="corporate-training-section" className="py-16 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-1 text-xs text-blue-800 font-semibold">
            <Building2 className="w-3.5 h-3.5 text-blue-600" />
            <span>Invensis Enterprise Solutions</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit']">
            Upskill Your Entire Team with Customized Corporate Training
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Close skill gaps, improve project delivery velocity, and empower your teams with globally benchmarked corporate training programs trusted by 450+ Fortune 500 enterprises.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Key Enterprise Benefits */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs">
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-blue-50 rounded-lg text-blue-600 shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 font-['Outfit']">Tailored & Modular Curriculum</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Customize course modules to align with your organization’s tech stack, internal processes, and strategic business goals.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs">
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-600 shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 font-['Outfit']">Dedicated Private Cohorts & Schedules</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Train teams exclusively with flexible schedules across your company’s time zones without disrupting ongoing operational delivery.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs">
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-indigo-50 rounded-lg text-indigo-600 shrink-0">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 font-['Outfit']">Comprehensive Learning Analytics & LMS</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Track employee attendance, mock exam simulation performance, and certification completion rates via centralized admin dashboards.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs">
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-purple-50 rounded-lg text-purple-600 shrink-0">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 font-['Outfit']">Dedicated Enterprise Account Manager</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Single point of contact for onboarding, invoicing, customized course roadmaps, and post-training impact assessment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Group Volume Pricing Calculator */}
          <div className="lg:col-span-6 bg-white text-slate-900 rounded-xl p-6 sm:p-8 shadow-xs border border-slate-200">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
                  Group Training Discount Calculator
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Calculate estimated volume savings for your team
                </p>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-md">
                Up to 45% Off
              </span>
            </div>

            {/* Select Course */}
            <div className="mt-5 space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Target Certification Program
              </label>
              <select
                id="corporate-course-select"
                value={selectedCourseSlug}
                onChange={(e) => setSelectedCourseSlug(e.target.value)}
                className="w-full text-xs sm:text-sm font-semibold p-3 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} (${c.basePriceUSD} / learner)
                  </option>
                ))}
              </select>
            </div>

            {/* Team Size Slider */}
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Number of Team Members
                </label>
                <span className="text-sm font-extrabold text-blue-700 bg-blue-50 px-3 py-0.5 rounded-md border border-blue-200">
                  {teamSize} Learners
                </span>
              </div>

              <input
                id="corporate-team-slider"
                type="range"
                min={5}
                max={100}
                step={5}
                value={teamSize}
                onChange={(e) => setTeamSize(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-slate-200 rounded-md appearance-none cursor-pointer accent-blue-600"
              />

              <div className="flex justify-between text-[10px] text-slate-400 font-semibold px-1">
                <span>5 (15% off)</span>
                <span>15 (25% off)</span>
                <span>30 (35% off)</span>
                <span>50+ (45% off)</span>
              </div>
            </div>

            {/* Pricing Summary Box */}
            <div className="mt-6 bg-slate-50 rounded-lg p-5 border border-slate-200 space-y-3">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Standard Total ({teamSize} × ${selectedCourse?.basePriceUSD}):</span>
                <span className="line-through">${standardTotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-xs font-semibold text-emerald-700">
                <span>Enterprise Volume Discount ({discountPercent}%):</span>
                <span>- ${estimatedSavings.toLocaleString()}</span>
              </div>

              <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Estimated Group Investment:
                </span>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-slate-900 font-['Outfit']">
                    ${discountedTotal.toLocaleString()}
                  </span>
                  <p className="text-[10px] text-slate-500">(${Math.round(discountedTotal / teamSize)} / person)</p>
                </div>
              </div>
            </div>

            {/* Request CTA Button */}
            <button
              id="corporate-calc-request-quote-btn"
              onClick={onRequestQuote}
              className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg text-sm shadow-xs transition-colors flex items-center justify-center space-x-2"
            >
              <span>Request Custom Corporate Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[11px] text-center text-slate-400 mt-2">
              ✓ Custom proposals delivered within 2 hours • Invoicing & PO supported
            </p>

          </div>

        </div>

      </div>
    </div>
  );
};
