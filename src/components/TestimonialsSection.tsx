import React from 'react';
import { Star, Quote, CheckCircle2, Building2 } from 'lucide-react';
import { Testimonial } from '../types';
import { INITIAL_TESTIMONIALS } from '../data/coursesData';

interface TestimonialsSectionProps {
  testimonials?: Testimonial[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonials = INITIAL_TESTIMONIALS
}) => {
  const clientLogos = [
    'Siemens',
    'Barclays',
    'Bayer Healthcare',
    'Infosys',
    'IBM Global',
    'Cisco Systems',
    'Deloitte',
    'Capgemini'
  ];

  return (
    <div className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
            <Star className="w-4 h-4 fill-current text-blue-600" />
            <span>Alumni & Enterprise Success</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit']">
            Trusted by 100,000+ Professionals & Global Leaders
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Read authentic feedback from professionals who accelerated their careers with Invensis Learning certifications.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:border-blue-400 hover:shadow-sm transition-all flex flex-col justify-between shadow-2xs"
            >
              <div>
                {/* Rating & Quote icon */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center text-amber-500 space-x-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-slate-300" />
                </div>

                {/* Comment */}
                <p className="text-xs text-slate-700 leading-relaxed italic line-clamp-5">
                  "{t.comment}"
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                    {t.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-slate-900 truncate font-['Outfit']">{t.name}</h4>
                    <p className="text-[11px] text-slate-500 truncate">{t.role} • {t.company}</p>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                  <span className="text-blue-600 font-semibold truncate">{t.courseTitle}</span>
                  <span className="text-emerald-700 font-bold shrink-0">✓ Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise Client Ticker */}
        <div className="mt-14 pt-8 border-t border-slate-100 text-center">
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold mb-4">
            Trusted by Teams at Global Fortune 500 Enterprises
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm font-extrabold text-slate-400">
            {clientLogos.map((client, idx) => (
              <span key={idx} className="hover:text-blue-600 transition-colors tracking-wide">
                {client}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
