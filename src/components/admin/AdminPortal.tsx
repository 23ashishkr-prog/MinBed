import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Layers, 
  Calendar, 
  DollarSign, 
  Globe, 
  Users, 
  FolderGit2, 
  FileText, 
  Settings, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Award, 
  RefreshCw, 
  LogOut, 
  ExternalLink,
  UserCheck,
  UserCog
} from 'lucide-react';
import { 
  Course, 
  BatchSchedule, 
  DriveFileItem, 
  CrmLead, 
  SeoPageConfig, 
  SeoCourseConfig, 
  RedirectRule, 
  LearnerEnrollment,
  LeadStatus,
  AdminUser
} from '../../types';
import { SeoManager } from './SeoManager';
import { LeadsCrm } from './LeadsCrm';
import { CourseManager } from './CourseManager';
import { ScheduleManager } from './ScheduleManager';
import { OrdersManager } from './OrdersManager';
import { UserManager } from './UserManager';
import { TARGET_DRIVE_FOLDER_ID } from '../../services/googleDriveService';

interface AdminPortalProps {
  onExitAdmin: () => void;
  currentUser: AdminUser;
  onLogoutAdmin: () => void;
  adminUsers: AdminUser[];
  onAddAdminUser: (user: Omit<AdminUser, 'id' | 'createdAt'>) => void;
  onUpdateAdminUser: (updatedUser: AdminUser) => void;
  onDeleteAdminUser: (userId: string) => void;
  courses: Course[];
  onUpdateCourse: (updated: Course) => void;
  onCreateCourse: (newCourse: Course) => void;
  onDeleteCourse: (courseId: string) => void;
  batchSchedules: BatchSchedule[];
  onUpdateBatch: (updated: BatchSchedule) => void;
  onCreateBatch: (newBatch: BatchSchedule) => void;
  onDeleteBatch: (batchId: string) => void;
  driveFiles: DriveFileItem[];
  onRefreshDrive: () => void;
  leads: CrmLead[];
  onUpdateLeadStatus: (id: string, newStatus: LeadStatus) => void;
  onAddLeadNote: (id: string, note: string) => void;
  onCreateLead: (lead: Omit<CrmLead, 'id' | 'createdAt'>) => void;
  seoPages: SeoPageConfig[];
  onUpdateSeoPage: (updated: SeoPageConfig) => void;
  courseSeoMap: Record<string, SeoCourseConfig>;
  onUpdateCourseSeo: (courseId: string, updated: SeoCourseConfig) => void;
  redirectRules: RedirectRule[];
  onAddRedirectRule: (rule: Omit<RedirectRule, 'id' | 'hitsCount'>) => void;
  onToggleRedirectRule: (id: string) => void;
  onDeleteRedirectRule: (id: string) => void;
  enrollments: LearnerEnrollment[];
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  onExitAdmin,
  currentUser,
  onLogoutAdmin,
  adminUsers,
  onAddAdminUser,
  onUpdateAdminUser,
  onDeleteAdminUser,
  courses,
  onUpdateCourse,
  onCreateCourse,
  onDeleteCourse,
  batchSchedules,
  onUpdateBatch,
  onCreateBatch,
  onDeleteBatch,
  driveFiles,
  onRefreshDrive,
  leads,
  onUpdateLeadStatus,
  onAddLeadNote,
  onCreateLead,
  seoPages,
  onUpdateSeoPage,
  courseSeoMap,
  onUpdateCourseSeo,
  redirectRules,
  onAddRedirectRule,
  onToggleRedirectRule,
  onDeleteRedirectRule,
  enrollments
}) => {
  const [adminTab, setAdminTab] = useState<'crm' | 'seo' | 'courses' | 'schedules' | 'orders' | 'drive' | 'users'>('crm');

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-['Inter',sans-serif]">
      
      {/* Top Admin Navigation Header */}
      <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3">
            
            {/* Left: Brand + Back to Site */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              <button
                onClick={onExitAdmin}
                className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
                title="Return to public learner website"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Return to Live Site</span>
              </button>

              <div className="h-5 w-px bg-slate-700 hidden sm:block" />

              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-xs">
                  CRM
                </div>
                <div>
                  <h1 className="text-sm font-bold text-white font-['Outfit'] tracking-tight">
                    Invensis Learning Admin Portal
                  </h1>
                  <p className="text-[10px] text-slate-400 font-mono hidden md:block">Backend Operations & CRM Center</p>
                </div>
              </div>
            </div>

            {/* Right: Logged-in User Info + Action Controls */}
            <div className="flex items-center space-x-2 sm:space-x-3 text-xs">
              
              {/* Current Admin User Badge */}
              <div className="flex items-center space-x-2 bg-slate-800/90 border border-slate-700/80 px-2.5 py-1 rounded-xl">
                <div className="w-6 h-6 rounded-lg bg-blue-600 text-white font-bold text-[11px] flex items-center justify-center font-mono">
                  {currentUser.fullName.slice(0, 1)}
                </div>
                <div className="hidden lg:block text-left">
                  <span className="font-bold text-slate-200 text-xs block leading-tight">
                    {currentUser.fullName}
                  </span>
                  <span className="text-[10px] text-blue-400 font-mono">
                    @{currentUser.username} · {currentUser.role}
                  </span>
                </div>
              </div>

              {/* Live Preview Button */}
              <button
                onClick={onExitAdmin}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1.5 border border-slate-700 transition-colors"
                title="View live website"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3 h-3" />
              </button>

              {/* Logout Button */}
              <button
                onClick={onLogoutAdmin}
                className="bg-rose-950/80 hover:bg-rose-900 text-rose-300 hover:text-white border border-rose-800/80 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
                title="Sign out of Admin CRM"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>

            </div>

          </div>
        </div>

        {/* Tab Strip */}
        <div className="bg-slate-950/70 border-t border-slate-800/80 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex space-x-1 overflow-x-auto py-1">
            {[
              { id: 'crm', label: 'Leads & Inquiries CRM', icon: Users, badge: leads.filter(l => l.status === 'New').length },
              { id: 'seo', label: 'SEO & Metadata Studio', icon: Globe, highlight: true },
              { id: 'courses', label: 'Course Catalog & Pricing', icon: Layers, count: courses.length },
              { id: 'schedules', label: 'Batches & Schedules', icon: Calendar, count: batchSchedules.length },
              { id: 'orders', label: 'Orders & Invoices', icon: DollarSign, count: enrollments.length },
              { id: 'drive', label: 'Google Drive Repository', icon: FolderGit2, count: driveFiles.length },
              { id: 'users', label: 'Users & Access Control', icon: UserCog, count: adminUsers.length }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = adminTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setAdminTab(tab.id as any)}
                  className={`flex items-center space-x-2 px-3.5 py-2.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-xs' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.badge ? (
                    <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold">
                      {tab.badge}
                    </span>
                  ) : null}
                  {tab.count !== undefined ? (
                    <span className="text-[10px] opacity-70 font-mono">
                      ({tab.count})
                    </span>
                  ) : null}
                  {tab.highlight && !isActive && (
                    <span className="bg-emerald-500/20 text-emerald-300 text-[9px] px-1.5 py-0.2 rounded font-mono">
                      SEO Backend
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* TAB 1: Leads & Inquiries CRM */}
        {adminTab === 'crm' && (
          <LeadsCrm
            leads={leads}
            onUpdateLeadStatus={onUpdateLeadStatus}
            onAddLeadNote={onAddLeadNote}
            onCreateLead={onCreateLead}
          />
        )}

        {/* TAB 2: SEO & Metadata Studio */}
        {adminTab === 'seo' && (
          <SeoManager
            seoPages={seoPages}
            onUpdateSeoPage={onUpdateSeoPage}
            courseSeoMap={courseSeoMap}
            onUpdateCourseSeo={onUpdateCourseSeo}
            redirectRules={redirectRules}
            onAddRedirectRule={onAddRedirectRule}
            onToggleRedirectRule={onToggleRedirectRule}
            onDeleteRedirectRule={onDeleteRedirectRule}
            courses={courses}
          />
        )}

        {/* TAB 3: Course Catalog & Pricing */}
        {adminTab === 'courses' && (
          <CourseManager
            courses={courses}
            onUpdateCourse={onUpdateCourse}
            onCreateCourse={onCreateCourse}
            onDeleteCourse={onDeleteCourse}
            driveFiles={driveFiles}
          />
        )}

        {/* TAB 4: Batches & Schedules */}
        {adminTab === 'schedules' && (
          <ScheduleManager
            batchSchedules={batchSchedules}
            courses={courses}
            onUpdateBatch={onUpdateBatch}
            onCreateBatch={onCreateBatch}
            onDeleteBatch={onDeleteBatch}
          />
        )}

        {/* TAB 5: Orders & Invoices */}
        {adminTab === 'orders' && (
          <OrdersManager
            enrollments={enrollments}
            courses={courses}
          />
        )}

        {/* TAB 6: Google Drive Repository Manager */}
        {adminTab === 'drive' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-['Outfit'] flex items-center space-x-2">
                  <FolderGit2 className="w-5 h-5 text-blue-600" />
                  <span>Google Drive Corporate Document Repository</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Folder ID: <code className="bg-slate-100 px-2 py-0.5 rounded text-blue-700 font-mono">{TARGET_DRIVE_FOLDER_ID}</code>
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={onRefreshDrive}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold px-3.5 py-2 rounded-xl text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Sync Drive Folder</span>
                </button>
                <a
                  href={`https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow-xs transition-colors"
                >
                  <span>Open in Google Drive</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {driveFiles.map((file) => (
                <div key={file.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-100/60 px-2 py-0.5 rounded">
                      {file.category || 'Drive Doc'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">{file.size}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-2">{file.name}</h4>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{file.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: Admin Users & Access Control */}
        {adminTab === 'users' && (
          <UserManager
            adminUsers={adminUsers}
            onAddUser={onAddAdminUser}
            onUpdateUser={onUpdateAdminUser}
            onDeleteUser={onDeleteAdminUser}
            currentUser={currentUser}
          />
        )}

      </main>

    </div>
  );
};

