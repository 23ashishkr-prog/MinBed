import React from 'react';
import { Award, ShieldCheck, CheckCircle2, ExternalLink } from 'lucide-react';

export const AccreditationSection: React.FC = () => {
  const accreditations = [
    {
      title: 'PMI® Authorized Training Partner (ATP)',
      badge: 'Premier ATP #4609',
      description: 'Authorized by Project Management Institute to deliver licensed PMP®, CAPM®, and PMI-ACP® courseware with 35 Contact Hours issuance.',
      color: 'border-slate-200 bg-white'
    },
    {
      title: 'PeopleCert / AXELOS Accredited Training Org',
      badge: 'PeopleCert ATO ID: 4945',
      description: 'Accredited by PeopleCert to deliver official ITIL® 4, PRINCE2®, and MSP certifications with official digital core guidance and exam vouchers.',
      color: 'border-slate-200 bg-white'
    },
    {
      title: 'Scrum Alliance Registered Provider',
      badge: 'Certified Scrum Trainer (CST)',
      description: 'Delivered directly by Scrum Alliance Certified Scrum Trainers (CSTs) providing CSM®, CSPO®, and 16 Scrum Education Units (SEUs).',
      color: 'border-slate-200 bg-white'
    },
    {
      title: 'IASSC Accredited Training Provider',
      badge: 'IASSC Accredited (ATO)',
      description: 'International Association for Six Sigma Certification aligned Lean Six Sigma Yellow, Green, and Black Belt DMAIC curriculum with Minitab.',
      color: 'border-slate-200 bg-white'
    },
    {
      title: 'DevOps Institute Registered Education Partner',
      badge: 'DOI REP #1032',
      description: 'Accredited to deliver DevOps Foundation®, DevSecOps, Continuous Delivery, and Site Reliability Engineering (SRE) certifications.',
      color: 'border-slate-200 bg-white'
    },
    {
      title: 'IIBA Endorsed Education Provider (EEP)',
      badge: 'IIBA EEP #1428',
      description: 'Endorsed by International Institute of Business Analysis to deliver CBAP®, CCBA®, and ECBA® training with 35 Professional Development Hours.',
      color: 'border-slate-200 bg-white'
    }
  ];

  return (
    <div id="accreditations-section" className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Official Authorizations</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit']">
            Global Accreditations & Partnerships
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Invensis Learning courses are audited and certified by the world's most rigorous certification governing boards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accreditations.map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-xl border ${item.color} bg-white shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 bg-blue-50/80 rounded-lg text-blue-600">
                    <Award className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-800 text-slate-100 px-2.5 py-1 rounded font-mono">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-2 font-['Outfit']">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center space-x-1.5 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Global Accreditation Status</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
