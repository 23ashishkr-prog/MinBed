import React, { useState } from 'react';
import { 
  FolderGit2, 
  RefreshCw, 
  ExternalLink, 
  Download, 
  FileText, 
  FileSpreadsheet, 
  FileCheck, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  LogIn, 
  Plus, 
  Search,
  Sparkles,
  Info,
  BookOpen,
  CreditCard
} from 'lucide-react';
import { User } from 'firebase/auth';
import { DriveFileItem, Course } from '../types';
import { TARGET_DRIVE_FOLDER_ID } from '../services/googleDriveService';

interface DriveSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onGoogleSignIn: () => void;
  driveFiles: DriveFileItem[];
  isSyncing: boolean;
  onRefreshDrive: () => void;
  onAddCustomCourseFromFile: (file: DriveFileItem) => void;
  onDownloadFile: (file: DriveFileItem) => void;
  onReadDocument?: (file: DriveFileItem) => void;
  onOpenPaymentInfo?: () => void;
}

export const DriveSyncModal: React.FC<DriveSyncModalProps> = ({
  isOpen,
  onClose,
  user,
  onGoogleSignIn,
  driveFiles,
  isSyncing,
  onRefreshDrive,
  onAddCustomCourseFromFile,
  onDownloadFile,
  onReadDocument,
  onOpenPaymentInfo
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [customFolderInput, setCustomFolderInput] = useState<string>(TARGET_DRIVE_FOLDER_ID);
  const [copiedNotification, setCopiedNotification] = useState(false);

  if (!isOpen) return null;

  const categories = [
    'All', 
    'Payment & Invoicing Policy',
    'Syllabus & Curriculum', 
    'Course Catalog & Pricing', 
    'Schedules & Batches', 
    'Enterprise & Corporate',
    'Policy & Guarantee'
  ];

  const filteredFiles = driveFiles.filter(file => {
    const matchesCategory = activeCategory === 'All' || file.category === activeCategory;
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (file.description && file.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getFileIcon = (mimeType: string, name: string) => {
    if (name.endsWith('.xlsx') || name.endsWith('.csv') || mimeType.includes('spreadsheet')) {
      return <FileSpreadsheet className="w-6 h-6 text-emerald-600" />;
    }
    if (name.endsWith('.pdf')) {
      return <FileText className="w-6 h-6 text-red-500" />;
    }
    if (name.endsWith('.docx') || name.endsWith('.doc') || mimeType.includes('word')) {
      return <FileText className="w-6 h-6 text-blue-600" />;
    }
    return <FileCheck className="w-6 h-6 text-amber-500" />;
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800 p-2 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-emerald-500/20 rounded-xl border border-emerald-400/40 text-emerald-400">
              <FolderGit2 className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">Google Drive & Document Hub</h2>
                <span className="bg-emerald-500/20 text-emerald-300 text-xs px-2.5 py-0.5 rounded-md border border-emerald-500/40 font-mono font-bold">
                  {driveFiles.length} Verified Docs
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Connected Drive Repository: <code className="bg-slate-800 px-2 py-0.5 rounded text-blue-300 font-mono">{TARGET_DRIVE_FOLDER_ID}</code>
              </p>
            </div>
          </div>

          {/* Sync Status Banner & Quick Links */}
          <div className="mt-4 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center space-x-2">
              {user ? (
                <div className="flex items-center space-x-1.5 text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Authenticated as <strong>{user.email}</strong> (Drive Read Scope Active)</span>
                </div>
              ) : (
                <div className="flex items-center space-x-1.5 text-slate-300">
                  <Info className="w-4 h-4 text-blue-400" />
                  <span>Pre-loaded with all documents, syllabi, catalogs, schedules & payment manuals from old site.</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onOpenPaymentInfo && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenPaymentInfo();
                  }}
                  className="bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-400/40 font-bold px-3 py-1.5 rounded-lg text-xs flex items-center space-x-1.5 transition-colors"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Payment Gateway Setup</span>
                </button>
              )}

              {!user && (
                <button
                  id="drive-modal-signin-btn"
                  onClick={onGoogleSignIn}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center space-x-1.5 transition-colors shadow-xs"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Connect Google Account</span>
                </button>
              )}

              <button
                id="drive-modal-refresh-btn"
                onClick={onRefreshDrive}
                disabled={isSyncing}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium px-3 py-1.5 rounded-lg text-xs flex items-center space-x-1.5 border border-slate-700 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                <span>{isSyncing ? 'Syncing Drive...' : 'Refresh Drive'}</span>
              </button>

              <a
                href={`https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`}
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs flex items-center space-x-1.5 border border-slate-700 transition-colors"
              >
                <span>Open in Drive</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Category tabs */}
          <div className="flex items-center space-x-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search document name or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Files List */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-50">
          {filteredFiles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFiles.map((file) => (
                <div
                  key={file.id}
                  className="p-5 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-xs transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start space-x-3">
                      <div className="p-2.5 bg-slate-50 rounded-xl shrink-0 border border-slate-100 mt-0.5">
                        {getFileIcon(file.mimeType, file.name)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                            {file.category || 'Official Record'}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {file.size}
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 mt-1.5 break-words line-clamp-2 font-['Outfit']" title={file.name}>
                          {file.name}
                        </h4>
                        <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                          {file.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs gap-2">
                    <div className="flex items-center space-x-2">
                      {onReadDocument && (
                        <button
                          onClick={() => {
                            onClose();
                            onReadDocument(file);
                          }}
                          className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold px-3 py-1 rounded-lg text-xs flex items-center space-x-1.5 border border-blue-200 transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Read In-App</span>
                        </button>
                      )}

                      <a
                        href={file.webViewLink || `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-600 hover:text-slate-900 font-semibold flex items-center space-x-1 text-[11px]"
                      >
                        <span>Drive Link</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    <button
                      onClick={() => onDownloadFile(file)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-2.5 py-1 rounded-md text-[11px] flex items-center space-x-1 transition-colors"
                    >
                      <Download className="w-3 h-3 text-slate-600" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <FolderGit2 className="w-12 h-12 mx-auto mb-3 opacity-40 text-slate-400" />
              <p className="text-sm font-semibold text-slate-700 font-['Outfit']">No files found matching your search</p>
              <p className="text-xs text-slate-500 mt-1">Try changing your category filter or search keyword.</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="bg-white p-4 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
          <div className="flex items-center space-x-2">
            <span>Folder URL:</span>
            <code className="text-slate-700 font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              drive.google.com/drive/folders/1EAQKNVOex1mlpAAoqvgt7CM1Yxi8vH0P
            </code>
            <button
              onClick={handleCopyLink}
              className="text-blue-700 hover:underline text-[11px] font-semibold"
            >
              {copiedNotification ? '✓ Copied!' : 'Copy Link'}
            </button>
          </div>

          <button
            onClick={onClose}
            className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-4 py-1.5 rounded-lg text-xs transition-colors"
          >
            Close Data Hub
          </button>
        </div>

      </div>
    </div>
  );
};

