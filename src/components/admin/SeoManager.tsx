import React, { useState } from 'react';
import { 
  Globe, 
  Search, 
  Code, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Copy, 
  Download, 
  ExternalLink, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  RefreshCw,
  FileCode,
  Layers,
  ArrowRight,
  ShieldCheck,
  Share2
} from 'lucide-react';
import { SeoPageConfig, SeoCourseConfig, RedirectRule, Course } from '../../types';

interface SeoManagerProps {
  seoPages: SeoPageConfig[];
  onUpdateSeoPage: (updated: SeoPageConfig) => void;
  courseSeoMap: Record<string, SeoCourseConfig>;
  onUpdateCourseSeo: (courseId: string, updated: SeoCourseConfig) => void;
  redirectRules: RedirectRule[];
  onAddRedirectRule: (rule: Omit<RedirectRule, 'id' | 'hitsCount'>) => void;
  onToggleRedirectRule: (id: string) => void;
  onDeleteRedirectRule: (id: string) => void;
  courses: Course[];
}

export const SeoManager: React.FC<SeoManagerProps> = ({
  seoPages,
  onUpdateSeoPage,
  courseSeoMap,
  onUpdateCourseSeo,
  redirectRules,
  onAddRedirectRule,
  onToggleRedirectRule,
  onDeleteRedirectRule,
  courses
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'pages' | 'courses' | 'sitemap' | 'robots' | 'redirects' | 'audit'>('pages');
  
  // Page SEO state
  const [selectedPageId, setSelectedPageId] = useState<string>(seoPages[0]?.id || 'seo-home');
  const activePage = seoPages.find(p => p.id === selectedPageId) || seoPages[0];
  const [pageForm, setPageForm] = useState<SeoPageConfig>(activePage);

  // Course SEO state
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || 'pmp-certification-training');
  const currentCourseSeo = courseSeoMap[selectedCourseId] || {
    courseId: selectedCourseId,
    customSlug: `courses/${selectedCourseId}`,
    metaTitle: `${courses.find(c => c.id === selectedCourseId)?.title || ''} | Invensis Learning`,
    metaDescription: `${courses.find(c => c.id === selectedCourseId)?.tagline || ''}. Enroll in live online certification batches with exam pass guarantee.`,
    canonicalUrl: `https://www.invensislearning.com/courses/${selectedCourseId}`,
    focusKeywords: ['certification training', 'exam prep', 'online course'],
    searchIntent: 'Commercial',
    targetAudienceTag: 'Professionals, Managers, IT Practitioners',
    ogImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=630&fit=crop',
    schemaCourseType: 'Course',
    faqCount: 5,
    seoScore: 92
  };
  const [courseForm, setCourseForm] = useState<SeoCourseConfig>(currentCourseSeo);

  // New Redirect Rule form
  const [newFromPath, setNewFromPath] = useState('');
  const [newToPath, setNewToPath] = useState('');
  const [newStatusCode, setNewStatusCode] = useState<301 | 302>(301);
  const [newNotes, setNewNotes] = useState('');

  // Robots.txt content
  const [robotsTxt, setRobotsTxt] = useState<string>(
`# Invensis Learning Robots.txt
User-agent: *
Allow: /
Disallow: /admin
Disallow: /checkout
Disallow: /api/

Sitemap: https://www.invensislearning.com/sitemap.xml`
  );

  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);

  const showCopyAlert = (msg: string) => {
    setCopiedNotification(msg);
    setTimeout(() => setCopiedNotification(null), 3000);
  };

  // Sync state when selection changes
  const handleSelectPage = (id: string) => {
    setSelectedPageId(id);
    const target = seoPages.find(p => p.id === id);
    if (target) setPageForm(target);
  };

  const handleSelectCourse = (id: string) => {
    setSelectedCourseId(id);
    const existing = courseSeoMap[id];
    if (existing) {
      setCourseForm(existing);
    } else {
      const course = courses.find(c => c.id === id);
      setCourseForm({
        courseId: id,
        customSlug: `courses/${id}`,
        metaTitle: `${course?.title || ''} | Invensis Learning`,
        metaDescription: `${course?.tagline || ''}. Enroll in live online certification training with 100% exam pass guarantee.`,
        canonicalUrl: `https://www.invensislearning.com/courses/${id}`,
        focusKeywords: [course?.category.toLowerCase() || 'training', 'certification', 'exam voucher'],
        searchIntent: 'Commercial',
        targetAudienceTag: 'Managers, IT Leads, Practitioners',
        ogImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=630&fit=crop',
        schemaCourseType: 'Course',
        faqCount: course?.faqs.length || 4,
        seoScore: 90
      });
    }
  };

  // Generate XML Sitemap
  const generateSitemapXml = () => {
    const pagesXml = seoPages.map(p => `  <url>
    <loc>${p.canonicalUrl}</loc>
    <lastmod>${p.lastUpdated}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${p.pagePath === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n');

    const coursesXml = courses.map(c => `  <url>
    <loc>https://www.invensislearning.com/courses/${c.slug}</loc>
    <lastmod>2026-08-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pagesXml}
${coursesXml}
</urlset>`;
  };

  const handleSavePageSeo = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSeoPage(pageForm);
    showCopyAlert(`Page SEO for "${pageForm.pageName}" saved to Backend CRM!`);
  };

  const handleSaveCourseSeo = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCourseSeo(selectedCourseId, courseForm);
    showCopyAlert(`Course SEO for "${courses.find(c => c.id === selectedCourseId)?.title}" saved to Backend CRM!`);
  };

  const handleAddRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFromPath || !newToPath) return;
    onAddRedirectRule({
      fromPath: newFromPath,
      toPath: newToPath,
      statusCode: newStatusCode,
      active: true,
      notes: newNotes || 'Manual redirect rule created via CRM'
    });
    setNewFromPath('');
    setNewToPath('');
    setNewNotes('');
    showCopyAlert('Redirect rule successfully registered.');
  };

  return (
    <div className="space-y-6">
      
      {/* Top SEO Header Banner */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="bg-blue-600 text-white text-[11px] font-mono px-2.5 py-0.5 rounded-md font-bold uppercase tracking-wider">
              Backend CRM Only
            </span>
            <span className="text-emerald-400 text-xs font-semibold flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Zero Impact on Public Front-End Design</span>
            </span>
          </div>
          <h2 className="text-xl font-bold text-white font-['Outfit'] mt-2">
            SEO & Metadata Management Hub
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Configure OpenGraph tags, canonical URLs, JSON-LD Schema structured data, robots.txt directives, XML sitemaps, and 301 URL redirects in the CRM backend.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-800/90 border border-slate-700 px-4 py-3 rounded-xl text-center">
            <div className="text-xl font-extrabold text-emerald-400 font-mono">96 / 100</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">SEO Health Score</div>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 px-4 py-3 rounded-xl text-center">
            <div className="text-xl font-extrabold text-blue-400 font-mono">{courses.length + seoPages.length}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Indexed URLs</div>
          </div>
        </div>
      </div>

      {/* Sub Tab Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'pages', label: 'Static Pages SEO', icon: Globe },
          { id: 'courses', label: 'Course Catalog SEO', icon: Layers },
          { id: 'sitemap', label: 'XML Sitemap Generator', icon: Code },
          { id: 'robots', label: 'Robots.txt Directives', icon: FileCode },
          { id: 'redirects', label: '301 / 302 URL Redirects', icon: ArrowRight },
          { id: 'audit', label: 'SEO Audit Checklist', icon: ShieldCheck }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Alert toast */}
      {copiedNotification && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2 rounded-xl text-xs flex items-center space-x-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{copiedNotification}</span>
        </div>
      )}

      {/* TAB 1: Static Pages SEO */}
      {activeSubTab === 'pages' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Pages List */}
          <div className="lg:col-span-4 space-y-2">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
              Select Page To Configure
            </h3>
            <div className="space-y-2">
              {seoPages.map((page) => {
                const isSelected = selectedPageId === page.id;
                return (
                  <div
                    key={page.id}
                    onClick={() => handleSelectPage(page.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-blue-50 border-blue-400 shadow-xs' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-blue-700 bg-blue-100/60 px-2 py-0.5 rounded">
                        {page.pagePath}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {page.schemaType}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 mt-1.5">{page.pageName}</h4>
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{page.metaTitle}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Page SEO Editor Form */}
          <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <form onSubmit={handleSavePageSeo} className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 font-['Outfit']">
                    SEO Metadata Configuration for <span className="text-blue-600">{pageForm.pageName}</span>
                  </h3>
                  <p className="text-xs text-slate-400">Path: <code className="text-slate-700 font-mono">{pageForm.pagePath}</code></p>
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow-xs transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Page SEO</span>
                </button>
              </div>

              {/* Meta Title */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-slate-700">Meta Title (Tag)</label>
                  <span className={`text-[11px] font-mono ${pageForm.metaTitle.length > 65 ? 'text-amber-600 font-bold' : 'text-slate-400'}`}>
                    {pageForm.metaTitle.length} / 60 characters
                  </span>
                </div>
                <input
                  type="text"
                  value={pageForm.metaTitle}
                  onChange={(e) => setPageForm({ ...pageForm, metaTitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-medium"
                />
              </div>

              {/* Meta Description */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-slate-700">Meta Description</label>
                  <span className={`text-[11px] font-mono ${pageForm.metaDescription.length > 165 ? 'text-amber-600 font-bold' : 'text-slate-400'}`}>
                    {pageForm.metaDescription.length} / 160 characters
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={pageForm.metaDescription}
                  onChange={(e) => setPageForm({ ...pageForm, metaDescription: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Canonical URL & Robots Meta */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Canonical URL</label>
                  <input
                    type="url"
                    value={pageForm.canonicalUrl}
                    onChange={(e) => setPageForm({ ...pageForm, canonicalUrl: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono text-slate-700"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Robots Meta Tag</label>
                  <select
                    value={pageForm.robotsMeta}
                    onChange={(e) => setPageForm({ ...pageForm, robotsMeta: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="index, follow">index, follow (Standard Public)</option>
                    <option value="noindex, follow">noindex, follow (Hidden from SERP)</option>
                    <option value="index, nofollow">index, nofollow (Crawl only)</option>
                  </select>
                </div>
              </div>

              {/* Primary Target Keywords */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Target Keywords (Comma Separated)</label>
                <input
                  type="text"
                  value={pageForm.primaryKeywords.join(', ')}
                  onChange={(e) => setPageForm({ ...pageForm, primaryKeywords: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {pageForm.primaryKeywords.map((kw, i) => (
                    <span key={i} className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2 py-0.5 rounded-md border border-slate-200">
                      🏷️ {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Open Graph Preview Card */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-800">
                  <Share2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>OpenGraph & Social Share Preview (og:title / og:image)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-0.5">OG Title</label>
                    <input
                      type="text"
                      value={pageForm.ogTitle}
                      onChange={(e) => setPageForm({ ...pageForm, ogTitle: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-0.5">OG Image URL</label>
                    <input
                      type="text"
                      value={pageForm.ogImage}
                      onChange={(e) => setPageForm({ ...pageForm, ogImage: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-mono text-[11px]"
                    />
                  </div>
                </div>
              </div>

              {/* JSON-LD Structured Data */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">JSON-LD Structured Data Schema</label>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(pageForm.schemaJson);
                      showCopyAlert('JSON-LD Schema copied to clipboard!');
                    }}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy Schema</span>
                  </button>
                </div>
                <textarea
                  rows={5}
                  value={pageForm.schemaJson}
                  onChange={(e) => setPageForm({ ...pageForm, schemaJson: e.target.value })}
                  className="w-full p-3 font-mono text-[11px] bg-slate-900 text-emerald-400 rounded-xl border border-slate-800 focus:outline-none"
                />
              </div>

            </form>
          </div>

        </div>
      )}

      {/* TAB 2: Course Catalog SEO */}
      {activeSubTab === 'courses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Course selector list */}
          <div className="lg:col-span-4 space-y-2">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
              Select Course ({courses.length} Accredited)
            </h3>
            <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
              {courses.map((course) => {
                const isSelected = selectedCourseId === course.id;
                const seoConfig = courseSeoMap[course.id];
                return (
                  <div
                    key={course.id}
                    onClick={() => handleSelectCourse(course.id)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-blue-50 border-blue-400 shadow-xs' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-blue-700 bg-blue-100/60 px-2 py-0.5 rounded">
                        {course.accreditationBadge}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-emerald-600">
                        Score: {seoConfig?.seoScore || 90}%
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 mt-1">{course.title}</h4>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">/{course.slug}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Course SEO Editor */}
          <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <form onSubmit={handleSaveCourseSeo} className="space-y-4">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 font-['Outfit']">
                    Course SEO & SERP Optimization
                  </h3>
                  <p className="text-xs text-slate-500">
                    Course: <strong className="text-slate-800">{courses.find(c => c.id === selectedCourseId)?.title}</strong>
                  </p>
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow-xs transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Update Course SEO</span>
                </button>
              </div>

              {/* SERP Preview Simulator */}
              <div className="p-4 bg-[#F8F9FA] rounded-xl border border-slate-200">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Google Search Result Simulator (SERP Preview)
                </p>
                <div className="text-xs font-mono text-[#202124] flex items-center space-x-1">
                  <span className="text-emerald-700">{courseForm.canonicalUrl}</span>
                </div>
                <div className="text-sm font-semibold text-[#1a0dab] hover:underline cursor-pointer line-clamp-1 mt-0.5">
                  {courseForm.metaTitle}
                </div>
                <div className="text-xs text-[#4d5156] line-clamp-2 mt-0.5 leading-relaxed">
                  {courseForm.metaDescription}
                </div>
                <div className="flex items-center space-x-2 text-[10px] text-amber-600 font-medium mt-1">
                  <span>⭐⭐⭐⭐⭐ Rating: 4.9 · 1,420 reviews · 35 Contact Hours · Exam Included</span>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Course Meta Title</label>
                <input
                  type="text"
                  value={courseForm.metaTitle}
                  onChange={(e) => setCourseForm({ ...courseForm, metaTitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Course Meta Description</label>
                <textarea
                  rows={3}
                  value={courseForm.metaDescription}
                  onChange={(e) => setCourseForm({ ...courseForm, metaDescription: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Slugs & Target Audience */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Custom Canonical Slug</label>
                  <input
                    type="text"
                    value={courseForm.customSlug}
                    onChange={(e) => setCourseForm({ ...courseForm, customSlug: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl font-mono text-slate-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Search Intent</label>
                  <select
                    value={courseForm.searchIntent}
                    onChange={(e) => setCourseForm({ ...courseForm, searchIntent: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl"
                  >
                    <option value="Commercial">Commercial (Buying Intent)</option>
                    <option value="Transactional">Transactional (Enroll Now)</option>
                    <option value="Informational">Informational (Curriculum / Syllabus)</option>
                  </select>
                </div>
              </div>

              {/* Focus Keywords */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Focus Keywords</label>
                <input
                  type="text"
                  value={courseForm.focusKeywords.join(', ')}
                  onChange={(e) => setCourseForm({ ...courseForm, focusKeywords: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl"
                />
              </div>

              {/* Target Audience */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Target Audience Tagging</label>
                <input
                  type="text"
                  value={courseForm.targetAudienceTag}
                  onChange={(e) => setCourseForm({ ...courseForm, targetAudienceTag: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl"
                />
              </div>

            </form>
          </div>

        </div>
      )}

      {/* TAB 3: XML Sitemap Generator */}
      {activeSubTab === 'sitemap' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 font-['Outfit']">
                Dynamic XML Sitemap Generator
              </h3>
              <p className="text-xs text-slate-500">
                Conforms to Google Sitemaps 0.9 schema standard. Includes all landing pages, category paths, and accredited courses.
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(generateSitemapXml());
                  showCopyAlert('XML Sitemap copied to clipboard!');
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-2 rounded-xl text-xs flex items-center space-x-1.5 transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy XML</span>
              </button>

              <button
                onClick={() => {
                  const blob = new Blob([generateSitemapXml()], { type: 'application/xml' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'sitemap.xml';
                  a.click();
                  showCopyAlert('sitemap.xml downloaded!');
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download sitemap.xml</span>
              </button>
            </div>
          </div>

          <pre className="p-4 bg-slate-900 text-emerald-400 text-xs font-mono rounded-xl border border-slate-800 max-h-[450px] overflow-y-auto">
            {generateSitemapXml()}
          </pre>
        </div>
      )}

      {/* TAB 4: Robots.txt Directives */}
      {activeSubTab === 'robots' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 font-['Outfit']">
                Robots.txt Directive Editor & Validator
              </h3>
              <p className="text-xs text-slate-500">Control search engine crawler access to portal endpoints.</p>
            </div>
            <button
              onClick={() => showCopyAlert('Robots.txt configuration saved to Backend CRM!')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Directives</span>
            </button>
          </div>

          <textarea
            rows={8}
            value={robotsTxt}
            onChange={(e) => setRobotsTxt(e.target.value)}
            className="w-full p-4 bg-slate-900 text-emerald-400 font-mono text-xs rounded-xl border border-slate-800 focus:outline-none"
          />

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-800">
            <strong>Pro Tip:</strong> Ensure all backend CRM routes (<code className="bg-blue-100 px-1 py-0.5 rounded">/admin</code>) and checkout tokens are blocked from external crawlers to maintain compliance.
          </div>
        </div>
      )}

      {/* TAB 5: 301 / 302 URL Redirects */}
      {activeSubTab === 'redirects' && (
        <div className="space-y-6">
          {/* Add New Redirect Rule */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 font-['Outfit'] mb-3">
              Add New 301 / 302 URL Redirect Rule
            </h3>
            <form onSubmit={handleAddRedirect} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-4">
                <label className="text-[11px] font-bold text-slate-600 block mb-1">From Path (Legacy / Old URL)</label>
                <input
                  type="text"
                  placeholder="/old-pmp-course-2024"
                  value={newFromPath}
                  onChange={(e) => setNewFromPath(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl font-mono"
                  required
                />
              </div>
              <div className="sm:col-span-4">
                <label className="text-[11px] font-bold text-slate-600 block mb-1">To Destination Path</label>
                <input
                  type="text"
                  placeholder="/courses/pmp-certification-training"
                  value={newToPath}
                  onChange={(e) => setNewToPath(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl font-mono"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Status Code</label>
                <select
                  value={newStatusCode}
                  onChange={(e) => setNewStatusCode(Number(e.target.value) as any)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl"
                >
                  <option value={301}>301 Permanent</option>
                  <option value={302}>302 Temporary</option>
                </select>
              </div>
              <div className="sm:col-span-2 flex items-end">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center space-x-1 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Rule</span>
                </button>
              </div>
            </form>
          </div>

          {/* Existing Redirects Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Active Redirect Rules ({redirectRules.length})
              </h4>
            </div>
            <div className="divide-y divide-slate-100">
              {redirectRules.map((rule) => (
                <div key={rule.id} className="p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] ${
                      rule.statusCode === 301 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      HTTP {rule.statusCode}
                    </span>
                    <span className="font-mono text-slate-800 font-semibold">{rule.fromPath}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-mono text-blue-700 font-semibold">{rule.toPath}</span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className="text-slate-400 font-mono text-[11px]">
                      {rule.hitsCount} hits
                    </span>
                    <button
                      onClick={() => onToggleRedirectRule(rule.id)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                        rule.active ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {rule.active ? 'Active' : 'Paused'}
                    </button>
                    <button
                      onClick={() => onDeleteRedirectRule(rule.id)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: SEO Audit Checklist */}
      {activeSubTab === 'audit' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 font-['Outfit'] flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Core On-Page SEO Checklist</span>
            </h3>
            <div className="space-y-2 text-xs">
              {[
                { title: 'Unique H1 on All 60+ Course Pages', status: 'Passed', detail: 'Dynamic category and course titles' },
                { title: 'Canonical Tag Presence', status: 'Passed', detail: 'Self-referencing canonicals configured' },
                { title: 'JSON-LD Schema Markup', status: 'Passed', detail: 'Course, Organization & FAQ schemas live' },
                { title: 'OpenGraph & Twitter Card Tags', status: 'Passed', detail: 'High-res 1200x630 preview cards' },
                { title: 'Mobile Friendly Responsive Test', status: 'Passed', detail: 'Passes Core Web Vitals mobile viewport' },
                { title: 'HTTPS & SSL Security', status: 'Passed', detail: 'Forced TLS 1.3 encryption on all routes' }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-800">{item.title}</div>
                    <div className="text-[11px] text-slate-500">{item.detail}</div>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 font-['Outfit'] flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>AI Keyword Opportunity Tracker</span>
            </h3>
            <p className="text-xs text-slate-500">Recommended high-volume search terms to map into course metadata:</p>
            <div className="space-y-2 text-xs">
              {[
                { kw: 'PMP Certification 35 Contact Hours Online', volume: '14,800/mo', diff: 'Med' },
                { kw: 'ITIL 4 Managing Professional direct path', volume: '6,200/mo', diff: 'Low' },
                { kw: 'Leading SAFe 6.0 practice exam questions', volume: '9,400/mo', diff: 'Med' },
                { kw: 'IASSC Lean Six Sigma Black Belt bootcamp', volume: '5,100/mo', diff: 'Low' },
                { kw: 'ISACA CISA exam voucher discount', volume: '4,800/mo', diff: 'Low' }
              ].map((kwItem, i) => (
                <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">{kwItem.kw}</span>
                  <div className="flex items-center space-x-2 text-[10px]">
                    <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {kwItem.volume}
                    </span>
                    <span className="font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      {kwItem.diff}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
