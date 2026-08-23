import React from 'react';
import { 
  CheckCircle2, 
  ShieldCheck, 
  Users, 
  Sparkles, 
  Clock, 
  HelpCircle, 
  Trophy, 
  BookOpenCheck,
  Video,
  Award,
  ArrowRight
} from 'lucide-react';

export const WhyInvensis: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Choose Course & Batch',
      description: 'Select your certification program and pick a live weekend or weekday batch aligned with your timezone.'
    },
    {
      step: '02',
      title: 'Interactive Live Training',
      description: 'Learn directly from accredited master practitioners with real-world case studies and hands-on exercises.'
    },
    {
      step: '03',
      title: 'Continuous Mentor Support',
      description: 'Get dedicated Q&A assistance, application filing support, and 24/7 access to recorded session archives.'
    },
    {
      step: '04',
      title: 'Full Mock Exam Drills',
      description: 'Practice with full-length timed exam simulations that replicate the exact difficulty and question types.'
    },
    {
      step: '05',
      title: 'Earn Global Certification',
      description: 'Pass your official exam with confidence backed by our 100% Exam Pass Guarantee and advance your career.'
    }
  ];

  return (
    <div className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
            <Trophy className="w-4 h-4" />
            <span>Proven Learning Architecture</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit']">
            The Invensis 5-Step Path to Certification
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            A structured, outcome-driven learning journey designed to maximize first-attempt exam success.
          </p>
        </div>

        {/* 5 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {steps.map((item, idx) => (
            <div
              key={item.step}
              className="bg-slate-50 rounded-xl p-5 border border-slate-200 hover:border-blue-400 hover:shadow-sm transition-all flex flex-col justify-between relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-black font-['Outfit'] text-blue-600">
                    {item.step}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    ✓
                  </div>
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1.5 leading-snug font-['Outfit']">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Pillars of Excellence */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-slate-100">
          
          <div className="flex items-start space-x-3.5">
            <div className="p-3 bg-blue-50/70 rounded-xl text-blue-600 border border-blue-100 shrink-0">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 font-['Outfit']">Accredited Subject Experts</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Trainers hold 15+ years of practical enterprise consulting experience and official accreditation badges.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-3 bg-blue-50/70 rounded-xl text-blue-600 border border-blue-100 shrink-0">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 font-['Outfit']">100% Pass Guarantee</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Complete all course modules and mock exams; if you don't pass, we cover your second exam attempt.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-3 bg-blue-50/70 rounded-xl text-blue-600 border border-blue-100 shrink-0">
              <Video className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 font-['Outfit']">LMS & Session Recordings</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Revisit classroom lectures anytime with lifetime access to high-definition session recordings and study guides.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-3 bg-blue-50/70 rounded-xl text-blue-600 border border-blue-100 shrink-0">
              <BookOpenCheck className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 font-['Outfit']">1,000+ Exam Simulator</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Detailed domain-by-domain diagnostic scorecards to pinpoint improvement areas before test day.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
