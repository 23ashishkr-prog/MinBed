import React from 'react';
import { 
  Briefcase, 
  Flame, 
  Terminal, 
  Headphones, 
  CheckCircle2, 
  ShieldAlert, 
  Cloud, 
  LineChart,
  LayoutGrid
} from 'lucide-react';
import { CourseCategory } from '../types';

interface CategoryBrowserProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  courseCounts: Record<string, number>;
}

export const CategoryBrowser: React.FC<CategoryBrowserProps> = ({
  selectedCategory,
  onSelectCategory,
  courseCounts
}) => {
  const categoryItems: { name: string; label: string; icon: React.ReactNode; color: string }[] = [
    { name: 'All', label: 'All Courses', icon: <LayoutGrid className="w-4 h-4" />, color: 'from-blue-600 to-indigo-600' },
    { name: 'Project Management', label: 'Project Management', icon: <Briefcase className="w-4 h-4" />, color: 'from-blue-500 to-blue-700' },
    { name: 'Agile & Scrum', label: 'Agile & Scrum', icon: <Flame className="w-4 h-4" />, color: 'from-amber-500 to-orange-600' },
    { name: 'DevOps', label: 'DevOps', icon: <Terminal className="w-4 h-4" />, color: 'from-emerald-500 to-teal-700' },
    { name: 'IT Service Management', label: 'ITSM / ITIL', icon: <Headphones className="w-4 h-4" />, color: 'from-cyan-500 to-blue-600' },
    { name: 'Quality Management', label: 'Quality / Six Sigma', icon: <CheckCircle2 className="w-4 h-4" />, color: 'from-emerald-600 to-green-700' },
    { name: 'IT Security & Governance', label: 'Security & Governance', icon: <ShieldAlert className="w-4 h-4" />, color: 'from-purple-600 to-indigo-800' },
    { name: 'Cloud & Architecture', label: 'Cloud & Architecture', icon: <Cloud className="w-4 h-4" />, color: 'from-sky-500 to-blue-700' },
    { name: 'Business Analysis', label: 'Business Analysis', icon: <LineChart className="w-4 h-4" />, color: 'from-rose-500 to-pink-700' },
  ];

  return (
    <div className="bg-white py-6 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-['Outfit']">
              Explore Popular Training Domains
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Accredited courses aligned with international industry standards
            </p>
          </div>
        </div>

        {/* Categories scrollable pill list */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-thin">
          {categoryItems.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            const count = courseCounts[cat.name] || 0;
            return (
              <button
                key={cat.name}
                id={`cat-filter-${cat.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 border ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                <span className={isSelected ? 'text-white' : 'text-slate-500'}>
                  {cat.icon}
                </span>
                <span>{cat.label}</span>
                <span className={`text-[11px] px-1.5 py-0.2 rounded-full font-mono ${
                  isSelected ? 'bg-white text-blue-700 font-bold' : 'bg-slate-200 text-slate-600'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
