import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  FileText, 
  FileSpreadsheet, 
  FileCheck, 
  Search, 
  ZoomIn, 
  ZoomOut, 
  BookOpen, 
  ShieldCheck,
  Calendar,
  Layers,
  Sparkles
} from 'lucide-react';
import { DriveFileItem } from '../types';
import { TARGET_DRIVE_FOLDER_ID, GoogleDriveService } from '../services/googleDriveService';

interface DocumentReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: DriveFileItem | null;
}

export const DocumentReaderModal: React.FC<DocumentReaderModalProps> = ({
  isOpen,
  onClose,
  document: doc
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('sm');
  const [isCopied, setIsCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'reader' | 'sections' | 'metadata'>('reader');

  if (!isOpen || !doc) return null;

  const contentToDisplay = doc.fullContent || doc.description || `Document Name: ${doc.name}\nCategory: ${doc.category || 'General'}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(contentToDisplay);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    GoogleDriveService.downloadDriveFile(doc);
  };

  const getDocIcon = () => {
    if (doc.name.endsWith('.xlsx') || doc.name.endsWith('.csv')) {
      return <FileSpreadsheet className="w-5 h-5 text-emerald-400" />;
    }
    if (doc.name.endsWith('.pdf')) {
      return <FileText className="w-5 h-5 text-red-400" />;
    }
    return <FileCheck className="w-5 h-5 text-blue-400" />;
  };

  // Filter content with highlight if search term provided
  const highlightSearch = (text: string) => {
    if (!searchTerm.trim()) return text;
    const parts = text.split(new RegExp(`(${searchTerm})`, 'gi'));
    return parts.map((part, idx) => 
      part.toLowerCase() === searchTerm.toLowerCase() ? (
        <mark key={idx} className="bg-amber-300 text-slate-900 rounded-xs px-0.5 font-bold">
          {part}
        </mark>
      ) : part
    );
  };

  const fontSizeClass = fontSize === 'sm' ? 'text-xs leading-relaxed' : fontSize === 'base' ? 'text-sm leading-relaxed' : 'text-base leading-relaxed';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Reader Top Bar */}
        <div className="bg-slate-900 text-white p-5 sm:p-6 relative flex flex-col gap-3">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3 max-w-[85%]">
              <div className="p-2.5 bg-slate-800 rounded-xl border border-slate-700 mt-0.5">
                {getDocIcon()}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-blue-600/90 text-white font-bold text-[10px] uppercase px-2 py-0.5 rounded tracking-wide">
                    {doc.category || 'Official Document'}
                  </span>
                  {doc.version && (
                    <span className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded border border-slate-700 font-mono">
                      {doc.version}
                    </span>
                  )}
                  <span className="text-[11px] text-slate-400">
                    Size: {doc.size || '1.8 MB'}
                  </span>
                </div>
                <h2 className="text-base sm:text-xl font-bold text-white mt-1 break-all font-['Outfit']">
                  {doc.name}
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white bg-slate-800 p-2 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Reader Sub-Bar Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80 text-xs">
            {/* View Mode Tabs */}
            <div className="flex items-center space-x-1 bg-slate-800 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('reader')}
                className={`px-3 py-1 rounded-md font-semibold transition-all ${
                  activeTab === 'reader' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="flex items-center space-x-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Full Document</span>
                </span>
              </button>

              {doc.sections && doc.sections.length > 0 && (
                <button
                  onClick={() => setActiveTab('sections')}
                  className={`px-3 py-1 rounded-md font-semibold transition-all ${
                    activeTab === 'sections' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="flex items-center space-x-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Key Sections ({doc.sections.length})</span>
                  </span>
                </button>
              )}

              <button
                onClick={() => setActiveTab('metadata')}
                className={`px-3 py-1 rounded-md font-semibold transition-all ${
                  activeTab === 'metadata' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>Audit & Metadata</span>
              </button>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center space-x-2">
              {/* Font Size Adjuster */}
              <div className="hidden sm:flex items-center space-x-1 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700">
                <button
                  onClick={() => setFontSize('sm')}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${fontSize === 'sm' ? 'bg-slate-700 text-white' : 'text-slate-400'}`}
                >
                  A-
                </button>
                <button
                  onClick={() => setFontSize('base')}
                  className={`px-1.5 py-0.5 rounded text-xs font-bold ${fontSize === 'base' ? 'bg-slate-700 text-white' : 'text-slate-400'}`}
                >
                  A
                </button>
                <button
                  onClick={() => setFontSize('lg')}
                  className={`px-1.5 py-0.5 rounded text-sm font-bold ${fontSize === 'lg' ? 'bg-slate-700 text-white' : 'text-slate-400'}`}
                >
                  A+
                </button>
              </div>

              <button
                onClick={handleCopy}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg font-medium transition-colors border border-slate-700 flex items-center space-x-1.5"
              >
                {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{isCopied ? 'Copied' : 'Copy Text'}</span>
              </button>

              <button
                onClick={handleDownload}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg font-bold transition-colors flex items-center space-x-1.5 shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>

              <a
                href={doc.webViewLink || `https://drive.google.com/drive/folders/${TARGET_DRIVE_FOLDER_ID}`}
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 p-2 rounded-lg transition-colors border border-slate-700"
                title="Open in Google Drive"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Search in Document Bar */}
          {activeTab === 'reader' && (
            <div className="relative mt-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search keywords within this document (e.g. 'Stripe', 'PMP', 'Refund', 'GST', 'Module')..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Reader Document Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 bg-slate-50 text-slate-900 font-mono">
          
          {activeTab === 'reader' && (
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-2xs">
              <pre className={`whitespace-pre-wrap font-mono text-slate-800 selection:bg-blue-100 ${fontSizeClass}`}>
                {highlightSearch(contentToDisplay)}
              </pre>
            </div>
          )}

          {activeTab === 'sections' && doc.sections && (
            <div className="space-y-4">
              {doc.sections.map((sec, i) => (
                <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="w-6 h-6 rounded-md bg-blue-50 text-blue-700 font-bold text-xs flex items-center justify-center border border-blue-200">
                      {i + 1}
                    </span>
                    <h3 className="font-bold text-slate-900 text-sm font-['Outfit']">{sec.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans pl-8">
                    {sec.content}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'metadata' && (
            <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4 font-sans text-xs">
              <h3 className="font-bold text-slate-900 text-sm font-['Outfit'] border-b pb-2">
                Document Technical Specifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block mb-1">File Identifier</span>
                  <span className="font-mono font-bold text-slate-900">{doc.id}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block mb-1">MIME Content Type</span>
                  <span className="font-mono text-slate-900">{doc.mimeType}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block mb-1">Last Repository Synchronization</span>
                  <span className="font-semibold text-slate-900">{new Date(doc.modifiedTime || Date.now()).toLocaleString()}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block mb-1">Google Drive Folder Source</span>
                  <span className="font-mono text-blue-600 break-all">{TARGET_DRIVE_FOLDER_ID}</span>
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 flex items-start space-x-3 mt-4">
                <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <h4 className="font-bold text-emerald-950 text-xs">Verified Invensis Academic Record</h4>
                  <p className="text-emerald-800 text-[11px] mt-0.5">
                    This document matches the curriculum, examination content outlines (ECO), and pricing schedules approved by PMI, AXELOS, Scrum Alliance, IASSC, and ISACA for FY 2026.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="bg-white p-4 px-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-slate-500">
            Official Document Repository • Invensis Learning Inc.
          </span>
          <button
            onClick={onClose}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2 rounded-lg transition-colors text-xs"
          >
            Close Reader
          </button>
        </div>

      </div>
    </div>
  );
};
