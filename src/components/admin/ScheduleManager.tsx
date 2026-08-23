import React, { useState } from 'react';
import { 
  Calendar, 
  Search, 
  Plus, 
  Trash2, 
  Save, 
  CheckCircle2, 
  Clock, 
  User, 
  Globe, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { BatchSchedule, Course, DeliveryMode } from '../../types';

interface ScheduleManagerProps {
  batchSchedules: BatchSchedule[];
  courses: Course[];
  onUpdateBatch: (updated: BatchSchedule) => void;
  onCreateBatch: (newBatch: BatchSchedule) => void;
  onDeleteBatch: (batchId: string) => void;
}

export const ScheduleManager: React.FC<ScheduleManagerProps> = ({
  batchSchedules,
  courses,
  onUpdateBatch,
  onCreateBatch,
  onDeleteBatch
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [newBatchForm, setNewBatchForm] = useState<BatchSchedule>({
    id: `batch-${Date.now()}`,
    courseId: courses[0]?.id || 'pmp-certification-training',
    startDate: '2026-09-12',
    endDate: '2026-09-20',
    days: 'Weekend (Sat & Sun)',
    timeSlot: '09:00 AM - 05:00 PM EST',
    timezone: 'America/New_York (EST)',
    mode: 'Live Virtual',
    instructor: {
      name: 'Dr. Jennifer Hayes, PMP, PgMP',
      designation: 'Senior Enterprise PM Coach',
      experienceYears: 16,
      rating: 4.96
    },
    totalSeats: 25,
    availableSeats: 18,
    priceUSD: 1199,
    discountPercentage: 20,
    isGuaranteedToRun: true
  });

  const filteredBatches = batchSchedules.filter(b => {
    const course = courses.find(c => c.id === b.courseId);
    const courseName = course ? course.title.toLowerCase() : '';
    const instructorName = b.instructor.name.toLowerCase();
    const query = searchQuery.toLowerCase();
    return courseName.includes(query) || instructorName.includes(query) || b.days.toLowerCase().includes(query);
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateBatch(newBatchForm);
    setIsAddModalOpen(false);
    setToast('New live training batch added to schedule.');
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[280px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search batches by course, instructor, or day schedule..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow-xs transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Schedule New Batch</span>
        </button>
      </div>

      {toast && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2 rounded-xl text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{toast}</span>
        </div>
      )}

      {/* Batches Table / Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center text-xs">
          <span className="font-bold text-slate-800 uppercase tracking-wider">
            Active Global Batches ({filteredBatches.length})
          </span>
          <span className="text-slate-400 font-mono">Live Virtual & Weekend Cohorts</span>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredBatches.map((batch) => {
            const course = courses.find(c => c.id === batch.courseId);
            return (
              <div key={batch.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
                
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {course?.category || 'Accredited Training'}
                    </span>
                    {batch.isGuaranteedToRun && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center space-x-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>100% Guaranteed to Run</span>
                      </span>
                    )}
                    <span className="text-xs text-slate-400 font-mono">ID: {batch.id}</span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 font-['Outfit']">
                    {course?.title || batch.courseId}
                  </h4>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                    <span className="flex items-center space-x-1 font-semibold text-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-blue-600" />
                      <span>{batch.startDate} to {batch.endDate} ({batch.days})</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{batch.timeSlot}</span>
                    </span>
                    <span className="flex items-center space-x-1 text-slate-500">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span>Trainer: {batch.instructor.name} (★ {batch.instructor.rating})</span>
                    </span>
                  </div>
                </div>

                {/* Seats and Pricing & Actions */}
                <div className="flex items-center space-x-4 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 justify-between md:justify-end">
                  <div className="text-right">
                    <div className="text-sm font-extrabold text-slate-900 font-mono">
                      ${batch.priceUSD}
                    </div>
                    <span className={`text-[11px] font-bold ${batch.availableSeats <= 5 ? 'text-rose-600' : 'text-emerald-700'}`}>
                      {batch.availableSeats} of {batch.totalSeats} seats open
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      if (confirm(`Remove batch schedule for "${course?.title}"?`)) {
                        onDeleteBatch(batch.id);
                        setToast('Batch deleted.');
                        setTimeout(() => setToast(null), 3000);
                      }
                    }}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Modal: Add New Batch */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-slate-900 font-['Outfit'] mb-4">
              Schedule New Live Training Batch
            </h3>
            
            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Select Course</label>
                <select
                  value={newBatchForm.courseId}
                  onChange={(e) => setNewBatchForm({ ...newBatchForm, courseId: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50"
                >
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Start Date</label>
                  <input
                    type="date"
                    required
                    value={newBatchForm.startDate}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, startDate: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">End Date</label>
                  <input
                    type="date"
                    required
                    value={newBatchForm.endDate}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, endDate: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Schedule Cadence</label>
                  <select
                    value={newBatchForm.days}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, days: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  >
                    <option value="Weekend (Sat & Sun)">Weekend (Sat & Sun)</option>
                    <option value="Weekday (Mon - Thu)">Weekday (Mon - Thu)</option>
                    <option value="Fast-track Bootcamp">Fast-track Bootcamp</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Time Slot</label>
                  <input
                    type="text"
                    value={newBatchForm.timeSlot}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, timeSlot: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Instructor Name</label>
                  <input
                    type="text"
                    value={newBatchForm.instructor.name}
                    onChange={(e) => setNewBatchForm({ 
                      ...newBatchForm, 
                      instructor: { ...newBatchForm.instructor, name: e.target.value } 
                    })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Batch Price (USD)</label>
                  <input
                    type="number"
                    value={newBatchForm.priceUSD}
                    onChange={(e) => setNewBatchForm({ ...newBatchForm, priceUSD: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xs"
                >
                  Publish Batch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
