import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Phone, 
  Mail, 
  Building2, 
  Calendar, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Send, 
  FileText, 
  Sparkles,
  ArrowRight,
  UserCheck,
  Tag,
  ChevronDown
} from 'lucide-react';
import { CrmLead, LeadStatus, LeadPriority, LeadType } from '../../types';

interface LeadsCrmProps {
  leads: CrmLead[];
  onUpdateLeadStatus: (id: string, newStatus: LeadStatus) => void;
  onAddLeadNote: (id: string, note: string) => void;
  onCreateLead: (lead: Omit<CrmLead, 'id' | 'createdAt'>) => void;
}

export const LeadsCrm: React.FC<LeadsCrmProps> = ({
  leads,
  onUpdateLeadStatus,
  onAddLeadNote,
  onCreateLead
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [selectedLead, setSelectedLead] = useState<CrmLead | null>(leads[0] || null);
  const [newNoteText, setNewNoteText] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New Lead Form State
  const [newLeadForm, setNewLeadForm] = useState({
    leadType: 'Corporate Quote' as LeadType,
    fullName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    country: 'United States',
    teamSize: '10-25',
    interestedCourse: 'PMP® Certification Training',
    status: 'New' as LeadStatus,
    priority: 'High' as LeadPriority,
    estimatedValueUSD: 15000,
    notes: [] as string[],
    assignedAgent: 'Ashish Kumar (Enterprise Director)',
    source: 'CRM Manual Entry'
  });

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lead.company && lead.company.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (lead.interestedCourse && lead.interestedCourse.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    const matchesType = typeFilter === 'All' || lead.leadType === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  // Calculate Pipeline Metrics
  const totalPipelineValue = leads.reduce((sum, l) => sum + (l.estimatedValueUSD || 0), 0);
  const wonPipelineValue = leads.filter(l => l.status === 'Closed Won').reduce((sum, l) => sum + (l.estimatedValueUSD || 0), 0);
  const highPriorityCount = leads.filter(l => l.priority === 'High').length;

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !newNoteText.trim()) return;
    onAddLeadNote(selectedLead.id, newNoteText.trim());
    setNewNoteText('');
  };

  const handleCreateLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadForm.fullName || !newLeadForm.email) return;
    onCreateLead({
      ...newLeadForm,
      notes: newLeadForm.notes.length > 0 ? newLeadForm.notes : ['Initial lead record generated via CRM Portal.']
    });
    setIsCreateModalOpen(false);
    setNewLeadForm({
      leadType: 'Corporate Quote',
      fullName: '',
      email: '',
      phone: '',
      company: '',
      jobTitle: '',
      country: 'United States',
      teamSize: '10-25',
      interestedCourse: 'PMP® Certification Training',
      status: 'New',
      priority: 'High',
      estimatedValueUSD: 15000,
      notes: [],
      assignedAgent: 'Ashish Kumar (Enterprise Director)',
      source: 'CRM Manual Entry'
    });
  };

  const getStatusBadge = (status: LeadStatus) => {
    switch (status) {
      case 'New':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Contacted':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Qualified':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Proposal Sent':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Closed Won':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200 font-bold';
      case 'Closed Lost':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const getPriorityBadge = (priority: LeadPriority) => {
    switch (priority) {
      case 'High':
        return 'text-rose-600 bg-rose-50 border-rose-200';
      case 'Medium':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'Low':
        return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Total Active Pipeline</span>
            <DollarSign className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-2">
            ${totalPipelineValue.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">{leads.length} Enterprise Inquiries</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Closed Won Revenue</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600 font-mono mt-2">
            ${wonPipelineValue.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-700 font-medium mt-1">Conversions from Corporate quotes</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>High Priority Leads</span>
            <AlertCircle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-black text-rose-600 font-mono mt-2">
            {highPriorityCount} Leads
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Requires immediate follow-up</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Average Deal Size</span>
            <Sparkles className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-2">
            ${leads.length ? Math.round(totalPipelineValue / leads.length).toLocaleString() : 0}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Corporate upskilling packages</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3 flex-1 min-w-[280px]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search leads by name, email, company, or course..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-medium"
          >
            <option value="All">All Pipeline Stages</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Proposal Sent">Proposal Sent</option>
            <option value="Closed Won">Closed Won</option>
            <option value="Closed Lost">Closed Lost</option>
          </select>

          {/* Type filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-medium hidden md:block"
          >
            <option value="All">All Lead Types</option>
            <option value="Corporate Quote">Corporate Quotes</option>
            <option value="Course Enrollment">Course Enrollments</option>
            <option value="Exam Pass Guarantee">Exam Guarantee Claims</option>
          </select>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow-xs transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Lead Record</span>
        </button>
      </div>

      {/* Main CRM Grid: Leads List + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Leads List */}
        <div className="lg:col-span-6 space-y-3 max-h-[700px] overflow-y-auto pr-1">
          {filteredLeads.length > 0 ? (
            filteredLeads.map((lead) => {
              const isSelected = selectedLead?.id === lead.id;
              return (
                <div
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-blue-50/70 border-blue-400 shadow-xs' 
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getStatusBadge(lead.status)}`}>
                          {lead.status}
                        </span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded border ${getPriorityBadge(lead.priority)}`}>
                          {lead.priority} Priority
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">{lead.createdAt}</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mt-1.5 font-['Outfit']">
                        {lead.fullName}
                      </h4>
                      <p className="text-xs text-slate-500 flex items-center space-x-1 mt-0.5">
                        <Building2 className="w-3 h-3 text-slate-400" />
                        <span>{lead.company || 'Individual Professional'} ({lead.country})</span>
                      </p>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-extrabold text-slate-900 font-mono">
                        ${lead.estimatedValueUSD.toLocaleString()}
                      </div>
                      <span className="text-[10px] font-semibold text-blue-700 bg-blue-100/60 px-1.5 py-0.5 rounded">
                        {lead.leadType}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="truncate max-w-[280px]">
                      🎯 <strong className="text-slate-700">{lead.interestedCourse}</strong>
                    </span>
                    <span className="text-[10px] text-slate-400">Agent: {lead.assignedAgent.split(' ')[0]}</span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-400 text-xs">
              No leads found matching current filter criteria.
            </div>
          )}
        </div>

        {/* Right: Selected Lead Details & Actions Panel */}
        <div className="lg:col-span-6">
          {selectedLead ? (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 sticky top-24">
              
              {/* Header */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono text-slate-400">{selectedLead.id}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getStatusBadge(selectedLead.status)}`}>
                      {selectedLead.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 font-['Outfit'] mt-1">
                    {selectedLead.fullName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {selectedLead.jobTitle ? `${selectedLead.jobTitle} at ` : ''}
                    <strong className="text-slate-800">{selectedLead.company || 'Individual Client'}</strong> · {selectedLead.country}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Deal Value</span>
                  <span className="text-xl font-extrabold text-emerald-600 font-mono">
                    ${selectedLead.estimatedValueUSD.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Status Update Quick Selector */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">Change Pipeline Stage</label>
                <div className="flex flex-wrap gap-1.5">
                  {(['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Closed Won', 'Closed Lost'] as LeadStatus[]).map((st) => (
                    <button
                      key={st}
                      onClick={() => onUpdateLeadStatus(selectedLead.id, st)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                        selectedLead.status === st
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Information & Requirements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Email Address</span>
                  <a href={`mailto:${selectedLead.email}`} className="text-blue-600 hover:underline font-medium break-all">
                    {selectedLead.email}
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Phone Number</span>
                  <a href={`tel:${selectedLead.phone}`} className="text-slate-800 font-mono font-medium">
                    {selectedLead.phone}
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Target Course / Program</span>
                  <span className="font-semibold text-slate-800">{selectedLead.interestedCourse}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Team Cohort Size</span>
                  <span className="font-semibold text-slate-800">{selectedLead.teamSize || 'Individual'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Lead Source</span>
                  <span className="text-slate-700 font-medium">{selectedLead.source}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Assigned Account Exec</span>
                  <span className="text-slate-700 font-medium">{selectedLead.assignedAgent}</span>
                </div>
              </div>

              {/* Lead Timeline & Notes */}
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                  Activity Timeline & Rep Notes ({selectedLead.notes.length})
                </h4>
                
                <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1 mb-3">
                  {selectedLead.notes.map((note, i) => (
                    <div key={i} className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 flex items-start space-x-2">
                      <Clock className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p>{note}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add new note form */}
                <form onSubmit={handleAddNote} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Log a client interaction or call note..."
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-2 rounded-xl text-xs flex items-center space-x-1"
                  >
                    <Send className="w-3 h-3" />
                    <span>Log</span>
                  </button>
                </form>
              </div>

            </div>
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-400 text-xs">
              Select a lead from the list to view comprehensive details and CRM actions.
            </div>
          )}
        </div>

      </div>

      {/* Modal: Create New Lead */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-slate-200 p-6 overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 font-['Outfit'] mb-4">
              Add New Enterprise Lead Record
            </h3>
            
            <form onSubmit={handleCreateLeadSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={newLeadForm.fullName}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, fullName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Work Email</label>
                  <input
                    type="email"
                    required
                    value={newLeadForm.email}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={newLeadForm.phone}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Company Name</label>
                  <input
                    type="text"
                    value={newLeadForm.company}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, company: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Interested Course</label>
                  <input
                    type="text"
                    value={newLeadForm.interestedCourse}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, interestedCourse: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Estimated Value (USD)</label>
                  <input
                    type="number"
                    value={newLeadForm.estimatedValueUSD}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, estimatedValueUSD: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xs"
                >
                  Create Lead Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
