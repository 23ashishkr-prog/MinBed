import React from 'react';
import { 
  GraduationCap, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  FolderGit2, 
  ExternalLink,
  Award,
  Globe,
  Sparkles,
  CreditCard,
  BookOpen
} from 'lucide-react';
import { CourseCategory, DriveFileItem } from '../types';
import { TARGET_DRIVE_FOLDER_ID } from '../services/googleDriveService';
import { Translations } from '../services/i18n';

interface FooterProps {
  onSelectCategory: (category: CourseCategory) => void;
  onOpenDriveModal: () => void;
  onOpenQuoteModal: () => void;
  onOpenIpModal?: () => void;
  onOpenPaymentInfo?: () => void;
  onOpenAdmin?: () => void;
  onReadDocument?: (docName: string) => void;
  t: Translations;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenDriveModal,
  onOpenQuoteModal,
  onOpenIpModal,
  onOpenPaymentInfo,
  onOpenAdmin,
  onReadDocument,
  t
}) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      
      {/* Top Footer Callout Ribbon */}
      <div className="bg-slate-900 text-white py-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold font-['Outfit'] text-white">
              Ready to accelerate your career or train your enterprise team?
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Speak with an accredited learning advisor today and get a customized learning path.
            </p>
          </div>

          <div className="flex items-center space-x-3 flex-wrap">
            <button
              onClick={onOpenQuoteModal}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg text-xs shadow-xs transition-colors"
            >
              {t.requestQuote || 'Request Custom Proposal'}
            </button>
            <button
              onClick={onOpenDriveModal}
              className="bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 font-semibold px-4 py-2.5 rounded-lg text-xs flex items-center space-x-1.5 transition-colors"
            >
              <FolderGit2 className="w-3.5 h-3.5 text-blue-400" />
              <span>{t.driveDataHub || 'Drive Data Hub'}</span>
            </button>
            {onOpenPaymentInfo && (
              <button
                onClick={onOpenPaymentInfo}
                className="bg-slate-800 hover:bg-slate-750 text-blue-300 border border-slate-700 font-semibold px-4 py-2.5 rounded-lg text-xs flex items-center space-x-1.5 transition-colors"
              >
                <CreditCard className="w-3.5 h-3.5 text-blue-400" />
                <span>Payment & Invoicing Setup</span>
              </button>
            )}
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="bg-blue-950/80 hover:bg-blue-900 text-blue-300 border border-blue-800 font-semibold px-4 py-2.5 rounded-lg text-xs flex items-center space-x-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Backend CRM Portal</span>
              </button>
            )}
            {onOpenIpModal && (
              <button
                onClick={onOpenIpModal}
                className="bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 font-semibold px-4 py-2.5 rounded-lg text-xs flex items-center space-x-1.5 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span>{t.ipDetectionTitle || 'IP & Currency Settings'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1: Brand & Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-xl font-bold tracking-tight text-white font-['Outfit']">INVENSIS</span>
                <span className="text-xl font-medium tracking-wider text-blue-400 font-['Outfit']">LEARNING</span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs max-w-sm">
              Invensis Learning is a globally accredited training and certification company providing 60+ industry-recognized programs aligned with PMI, PeopleCert, AXELOS, Scrum Alliance, IASSC, and ISACA across 100+ countries.
            </p>

            <div className="space-y-2 pt-2 text-slate-300">
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>US: <a href="tel:+14702600084" className="hover:text-white font-medium">+1 470 260 0084</a> | UK: <a href="tel:+442033223280" className="hover:text-white font-medium">+44 20 3322 3280</a></span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <a href="mailto:support@invensislearning.com" className="hover:text-white font-medium">support@invensislearning.com</a>
              </div>
              <div className="flex items-center space-x-2">
                <FolderGit2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Source Drive: <a href={`https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">Folder 1EAQKNVO...</a></span>
              </div>
            </div>
          </div>

          {/* Col 2: Project Management & Agile */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Project & Agile
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => onSelectCategory('Project Management')} className="hover:text-white transition-colors">PMP® Certification</button></li>
              <li><button onClick={() => onSelectCategory('Project Management')} className="hover:text-white transition-colors">CAPM® Training</button></li>
              <li><button onClick={() => onSelectCategory('Project Management')} className="hover:text-white transition-colors">PRINCE2® Practitioner</button></li>
              <li><button onClick={() => onSelectCategory('Agile & Scrum')} className="hover:text-white transition-colors">Certified ScrumMaster (CSM®)</button></li>
              <li><button onClick={() => onSelectCategory('Agile & Scrum')} className="hover:text-white transition-colors">Leading SAFe® 6.0</button></li>
              <li><button onClick={() => onSelectCategory('Agile & Scrum')} className="hover:text-white transition-colors">PMI-ACP® Exam Prep</button></li>
            </ul>
          </div>

          {/* Col 3: ITSM, Quality & DevOps */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              ITSM, Quality & DevOps
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => onSelectCategory('IT Service Management')} className="hover:text-white transition-colors">ITIL® 4 Foundation</button></li>
              <li><button onClick={() => onSelectCategory('IT Service Management')} className="hover:text-white transition-colors">ITIL® 4 Managing Professional</button></li>
              <li><button onClick={() => onSelectCategory('Quality Management')} className="hover:text-white transition-colors">Lean Six Sigma Green Belt</button></li>
              <li><button onClick={() => onSelectCategory('Quality Management')} className="hover:text-white transition-colors">Lean Six Sigma Black Belt</button></li>
              <li><button onClick={() => onSelectCategory('DevOps')} className="hover:text-white transition-colors">DevOps Foundation®</button></li>
              <li><button onClick={() => onSelectCategory('Business Analysis')} className="hover:text-white transition-colors">CBAP® Business Analysis</button></li>
            </ul>
          </div>

          {/* Col 4: Global Offices */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Global Offices
            </h4>
            <div className="space-y-2 text-slate-400 text-[11px]">
              <div>
                <p className="font-semibold text-slate-200">United States:</p>
                <p>1000 N West Street, Suite 1200, Wilmington, DE 19801</p>
              </div>
              <div>
                <p className="font-semibold text-slate-200">United Kingdom:</p>
                <p>1st Floor, 41-42 Cornhill, London, EC3V 3ND</p>
              </div>
              <div>
                <p className="font-semibold text-slate-200">India:</p>
                <p>No. 34/1, Upkar Chambers, RV Road, Bangalore 560004</p>
              </div>
            </div>
          </div>

        </div>

        {/* Legal & Trademark Disclaimers */}
        <div className="mt-10 pt-6 border-t border-slate-800 text-[10px] text-slate-500 space-y-2">
          <p>
            <strong>Accreditation Notices & Disclaimers:</strong> 'PMI', 'PMP', 'CAPM', 'PMBOK', and 'PMI-ACP' are registered marks of the Project Management Institute, Inc. Invensis Learning is a PMI Authorized Training Partner (ATP).
          </p>
          <p>
            'ITIL®', 'PRINCE2®', and 'AXELOS' are registered trademarks of AXELOS Limited, used under permission of AXELOS Limited. All rights reserved. Invensis Learning is an Accredited Training Organization (ATO) affiliated with PeopleCert.
          </p>
          <p>
            'CSM®' and 'CSPO®' are registered marks of Scrum Alliance. 'IASSC®' is a registered mark of International Association for Six Sigma Certification. 'COBIT®' and 'CISA®' are registered marks of ISACA.
          </p>
          
          <div className="flex flex-wrap items-center justify-between pt-4 text-slate-400 gap-2">
            <p>© 2026 Invensis Learning Inc. All Rights Reserved.</p>
            <div className="flex flex-wrap items-center space-x-4">
              <button onClick={onOpenPaymentInfo} className="hover:text-blue-400 transition-colors font-medium">Payment Architecture & Policies</button>
              <button onClick={onOpenDriveModal} className="hover:text-white transition-colors">Drive Document Repository</button>
              <button onClick={onOpenQuoteModal} className="hover:text-white transition-colors">Enterprise Terms</button>
              {onOpenAdmin && (
                <button onClick={onOpenAdmin} className="text-blue-400 hover:text-blue-300 font-bold transition-colors">
                  Backend CRM Portal
                </button>
              )}
              <span className="text-slate-600">|</span>
              <span className="text-slate-400">100% Pass Guarantee Terms</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

