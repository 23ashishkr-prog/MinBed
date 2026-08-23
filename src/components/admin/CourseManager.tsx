import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  Save, 
  CheckCircle2, 
  FolderGit2, 
  DollarSign, 
  Award,
  Layers,
  Star,
  ExternalLink
} from 'lucide-react';
import { Course, CourseCategory, CertificationBody, DriveFileItem } from '../../types';

interface CourseManagerProps {
  courses: Course[];
  onUpdateCourse: (updated: Course) => void;
  onCreateCourse: (newCourse: Course) => void;
  onDeleteCourse: (courseId: string) => void;
  driveFiles: DriveFileItem[];
}

export const CourseManager: React.FC<CourseManagerProps> = ({
  courses,
  onUpdateCourse,
  onCreateCourse,
  onDeleteCourse,
  driveFiles
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(courses[0] || null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Course | null>(courses[0] || null);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  const categories: CourseCategory[] = [
    'Project Management',
    'Agile & Scrum',
    'DevOps',
    'IT Service Management',
    'Quality Management',
    'IT Security & Governance',
    'Cloud & Architecture',
    'Business Analysis'
  ];

  const certificationBodies: CertificationBody[] = [
    'PMI',
    'PeopleCert / AXELOS',
    'Scrum Alliance',
    'IASSC',
    'ISACA',
    'DevOps Institute',
    'IIBA',
    'The Open Group',
    'Scaled Agile (SAFe)'
  ];

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = categoryFilter === 'All' || c.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleSelect = (course: Course) => {
    setSelectedCourse(course);
    setEditForm(course);
    setIsEditing(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editForm) return;
    onUpdateCourse(editForm);
    setSelectedCourse(editForm);
    setIsEditing(false);
    setSaveToast(`Course "${editForm.title}" updated successfully in CRM catalog.`);
    setTimeout(() => setSaveToast(null), 3000);
  };

  const handleCreateNew = () => {
    const newCourse: Course = {
      id: `custom-course-${Date.now()}`,
      slug: `custom-certification-${Date.now()}`,
      title: 'New Professional Certification Course',
      shortTitle: 'New Course',
      tagline: 'Comprehensive globally accredited syllabus and exam preparation program.',
      category: 'Project Management',
      certificationBody: 'PMI',
      accreditationBadge: 'PMI-ATP',
      level: 'Intermediate',
      rating: 4.9,
      reviewsCount: 150,
      durationDays: 4,
      durationHours: 35,
      pduOrContactHours: 35,
      basePriceUSD: 1499,
      discountPriceUSD: 1199,
      popular: true,
      featured: false,
      bestseller: false,
      overview: 'Industry-standard training course designed to master core principles and prepare for global certification exams.',
      keyHighlights: ['35 Contact Hours Certificate', '100% Exam Pass Guarantee', 'Official Mock Exam Simulator'],
      learningObjectives: ['Master fundamental competencies', 'Learn exam domain workflows', 'Complete hands-on case studies'],
      targetAudience: ['Project Managers', 'Technical Leads', 'Team Leaders'],
      prerequisites: ['Basic industry experience recommended'],
      examDetails: {
        format: 'Multiple Choice Computer Based',
        questionsCount: 180,
        durationMinutes: 230,
        passingScore: 'Target Benchmark',
        isIncludedInFee: true,
        passGuarantee: true
      },
      curriculum: [
        { moduleNumber: 1, title: 'Foundations & Framework Overview', durationHours: 8, topics: ['Core Concepts', 'Governance Models'] },
        { moduleNumber: 2, title: 'Practical Execution & Delivery', durationHours: 12, topics: ['Planning', 'Risk Management'] }
      ],
      faqs: [
        { question: 'What is included in the course enrollment?', answer: 'Live training, official study materials, exam voucher, and pass guarantee.' }
      ]
    };
    onCreateCourse(newCourse);
    setSelectedCourse(newCourse);
    setEditForm(newCourse);
    setIsEditing(true);
    setSaveToast('New course draft created. You can now edit its pricing and curriculum.');
    setTimeout(() => setSaveToast(null), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Action & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3 flex-1 min-w-[280px]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search catalog courses by title or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-medium"
          >
            <option value="All">All Categories ({courses.length})</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleCreateNew}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow-xs transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Course</span>
        </button>
      </div>

      {saveToast && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2 rounded-xl text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{saveToast}</span>
        </div>
      )}

      {/* Main Grid: Catalog List + Detailed Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Course List */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[750px] overflow-y-auto pr-1">
          {filteredCourses.map((c) => {
            const isSelected = selectedCourse?.id === c.id;
            return (
              <div
                key={c.id}
                onClick={() => handleSelect(c)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected 
                    ? 'bg-blue-50/80 border-blue-400 shadow-xs' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-100/60 px-2 py-0.5 rounded">
                      {c.category}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 mt-1 font-['Outfit']">
                      {c.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{c.tagline}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-extrabold text-slate-900 font-mono">
                      ${c.discountPriceUSD}
                    </span>
                    <span className="text-[10px] text-slate-400 line-through block font-mono">
                      ${c.basePriceUSD}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <span>⏱ {c.durationHours}h ({c.durationDays} days)</span>
                  <span className="text-emerald-700 font-semibold">{c.accreditationBadge}</span>
                  {c.syllabusDocName && (
                    <span className="text-blue-600 flex items-center space-x-0.5">
                      <FolderGit2 className="w-3 h-3" />
                      <span>Syllabus Linked</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Course Editor Form */}
        <div className="lg:col-span-7">
          {editForm ? (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 font-['Outfit']">
                    Course Catalog Specification
                  </h3>
                  <p className="text-xs text-slate-500">ID: <code className="text-slate-700 font-mono">{editForm.id}</code></p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`Are you sure you want to delete "${editForm.title}"?`)) {
                        onDeleteCourse(editForm.id);
                        setSelectedCourse(courses[0] || null);
                        setEditForm(courses[0] || null);
                      }
                    }}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-colors"
                    title="Delete Course"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleSave}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow-xs transition-colors"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Course</span>
                  </button>
                </div>
              </div>

              <form onSubmit={handleSave} className="space-y-4 text-xs">
                
                {/* Title and Short Title */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="font-bold text-slate-700 block mb-1">Course Title</label>
                    <input
                      type="text"
                      value={editForm.title}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Short Title (Nav)</label>
                    <input
                      type="text"
                      value={editForm.shortTitle}
                      onChange={(e) => setEditForm({ ...editForm, shortTitle: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                {/* Category & Governing Body */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Category</label>
                    <select
                      value={editForm.category}
                      onChange={(e) => setEditForm({ ...editForm, category: e.target.value as CourseCategory })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Governing Body</label>
                    <select
                      value={editForm.certificationBody}
                      onChange={(e) => setEditForm({ ...editForm, certificationBody: e.target.value as CertificationBody })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50"
                    >
                      {certificationBodies.map(body => (
                        <option key={body} value={body}>{body}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Pricing & Hours */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Base Price (USD)</label>
                    <input
                      type="number"
                      value={editForm.basePriceUSD}
                      onChange={(e) => setEditForm({ ...editForm, basePriceUSD: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Sale Price (USD)</label>
                    <input
                      type="number"
                      value={editForm.discountPriceUSD}
                      onChange={(e) => setEditForm({ ...editForm, discountPriceUSD: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono text-emerald-600 font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Hours / PDUs</label>
                    <input
                      type="number"
                      value={editForm.durationHours}
                      onChange={(e) => setEditForm({ ...editForm, durationHours: Number(e.target.value), pduOrContactHours: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Duration Days</label>
                    <input
                      type="number"
                      value={editForm.durationDays}
                      onChange={(e) => setEditForm({ ...editForm, durationDays: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                    />
                  </div>
                </div>

                {/* Tagline */}
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Course Tagline</label>
                  <input
                    type="text"
                    value={editForm.tagline}
                    onChange={(e) => setEditForm({ ...editForm, tagline: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>

                {/* Overview */}
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Course Overview & Value Proposition</label>
                  <textarea
                    rows={3}
                    value={editForm.overview}
                    onChange={(e) => setEditForm({ ...editForm, overview: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>

                {/* Linked Google Drive Syllabus Attachment */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 flex items-center space-x-1.5">
                      <FolderGit2 className="w-4 h-4 text-blue-600" />
                      <span>Associated Google Drive Syllabus Document</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Folder 1EAQKNVOex1mlpAAoqvgt7CM1Yxi8vH0P</span>
                  </div>
                  
                  <select
                    value={editForm.syllabusDriveFileId || ''}
                    onChange={(e) => {
                      const fileId = e.target.value;
                      const file = driveFiles.find(f => f.id === fileId);
                      setEditForm({
                        ...editForm,
                        syllabusDriveFileId: fileId,
                        syllabusDocName: file ? file.name : undefined,
                        driveSynced: true
                      });
                    }}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs"
                  >
                    <option value="">-- Select Linked Drive Document --</option>
                    {driveFiles.map((df) => (
                      <option key={df.id} value={df.id}>
                        {df.name} ({df.category || 'Drive Doc'})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Toggles (Popular, Bestseller, 100% Pass Guarantee) */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <label className="flex items-center space-x-2 cursor-pointer font-medium">
                    <input
                      type="checkbox"
                      checked={editForm.popular}
                      onChange={(e) => setEditForm({ ...editForm, popular: e.target.checked })}
                      className="rounded text-blue-600"
                    />
                    <span>Popular Course</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer font-medium">
                    <input
                      type="checkbox"
                      checked={editForm.bestseller}
                      onChange={(e) => setEditForm({ ...editForm, bestseller: e.target.checked })}
                      className="rounded text-blue-600"
                    />
                    <span>Bestseller Ribbon</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer font-medium">
                    <input
                      type="checkbox"
                      checked={editForm.examDetails.passGuarantee}
                      onChange={(e) => setEditForm({ 
                        ...editForm, 
                        examDetails: { ...editForm.examDetails, passGuarantee: e.target.checked } 
                      })}
                      className="rounded text-blue-600"
                    />
                    <span>100% Exam Pass Guarantee Tag</span>
                  </label>
                </div>

              </form>

            </div>
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-400 text-xs">
              Select a course to view or modify its pricing and syllabus specifications.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
