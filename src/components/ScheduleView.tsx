import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  UserCheck, 
  CheckCircle, 
  Filter, 
  ArrowRight,
  ShieldCheck,
  Award
} from 'lucide-react';
import { BatchSchedule, Course, CurrencyCode } from '../types';
import { SUPPORTED_CURRENCIES } from '../data/coursesData';

interface ScheduleViewProps {
  batchSchedules: BatchSchedule[];
  courses: Course[];
  selectedCurrency: CurrencyCode;
  onEnrollBatch: (course: Course, batch: BatchSchedule) => void;
  onSelectCourse: (course: Course) => void;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  batchSchedules,
  courses,
  selectedCurrency,
  onEnrollBatch,
  onSelectCourse
}) => {
  const [selectedCourseFilter, setSelectedCourseFilter] = useState<string>('All');
  const [selectedTimezoneFilter, setSelectedTimezoneFilter] = useState<string>('All');
  const [selectedDaysFilter, setSelectedDaysFilter] = useState<string>('All');

  const currencyObj = SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency) || SUPPORTED_CURRENCIES[0];
  const formatPrice = (usdAmount: number) => {
    const converted = Math.round(usdAmount * currencyObj.rateToUSD);
    return `${currencyObj.symbol}${converted.toLocaleString()}`;
  };

  const filteredBatches = batchSchedules.filter((batch) => {
    const matchCourse = selectedCourseFilter === 'All' || batch.courseId === selectedCourseFilter;
    const matchTz = selectedTimezoneFilter === 'All' || batch.timezone.includes(selectedTimezoneFilter);
    const matchDays = selectedDaysFilter === 'All' || batch.days === selectedDaysFilter;
    return matchCourse && matchTz && matchDays;
  });

  return (
    <div id="schedules-section" className="py-12 bg-[#F7F9FB] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-8">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
            <Calendar className="w-4 h-4" />
            <span>Interactive Training Calendar</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit']">
            Upcoming Live Virtual Class Schedules & Batches
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Instructor-led interactive weekend and weekday batches across multiple global time zones. Guaranteed to run.
          </p>
        </div>

        {/* Filter controls bar */}
        <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4 shadow-xs">
          
          {/* Course filter */}
          <div>
            <label className="block text-[11px] uppercase font-bold text-slate-500 mb-1">Filter by Course</label>
            <select
              id="schedule-course-filter"
              value={selectedCourseFilter}
              onChange={(e) => setSelectedCourseFilter(e.target.value)}
              className="w-full text-xs font-semibold bg-slate-50 p-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Certification Courses ({courses.length})</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          {/* Timezone filter */}
          <div>
            <label className="block text-[11px] uppercase font-bold text-slate-500 mb-1">Timezone / Region</label>
            <select
              id="schedule-timezone-filter"
              value={selectedTimezoneFilter}
              onChange={(e) => setSelectedTimezoneFilter(e.target.value)}
              className="w-full text-xs font-semibold bg-slate-50 p-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Global Timezones</option>
              <option value="North America">North America (EST / PST / CST)</option>
              <option value="Europe">Europe / UK (GMT / BST / CET)</option>
              <option value="APAC">APAC / Singapore / India (IST / SGT)</option>
            </select>
          </div>

          {/* Days filter */}
          <div>
            <label className="block text-[11px] uppercase font-bold text-slate-500 mb-1">Batch Timing Format</label>
            <select
              id="schedule-days-filter"
              value={selectedDaysFilter}
              onChange={(e) => setSelectedDaysFilter(e.target.value)}
              className="w-full text-xs font-semibold bg-slate-50 p-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Day Schedules</option>
              <option value="Weekend (Sat & Sun)">Weekend (Sat & Sun)</option>
              <option value="Weekday (Mon - Thu)">Weekday (Mon - Thu)</option>
            </select>
          </div>

        </div>

        {/* Batches Table / Cards */}
        {filteredBatches.length > 0 ? (
          <div className="space-y-4">
            {filteredBatches.map((batch) => {
              const matchedCourse = courses.find((c) => c.id === batch.courseId) || courses[0];
              const isLowSeats = batch.availableSeats <= 4;

              return (
                <div
                  key={batch.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs hover:border-blue-400 hover:shadow-md transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
                >
                  {/* Batch Details */}
                  <div className="space-y-2 flex-1">
                    
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-800 px-2.5 py-0.5 rounded border border-blue-100">
                        {matchedCourse.shortTitle}
                      </span>
                      <span className="text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded border border-slate-200">
                        {batch.days}
                      </span>
                      {batch.isGuaranteedToRun && (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center space-x-1">
                          <CheckCircle className="w-3 h-3" />
                          <span>100% Guaranteed to Run</span>
                        </span>
                      )}
                    </div>

                    <h3 
                      onClick={() => onSelectCourse(matchedCourse)}
                      className="text-base sm:text-lg font-bold text-slate-900 hover:text-blue-600 cursor-pointer transition-colors font-['Outfit']"
                    >
                      {matchedCourse.title}
                    </h3>

                    {/* Date & Time Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-600 pt-1">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span className="font-semibold text-slate-800">
                          {new Date(batch.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – {new Date(batch.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span>{batch.timeSlot}</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span>Timezone: <strong>{batch.timezone}</strong> ({batch.mode})</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <UserCheck className="w-4 h-4 text-slate-400" />
                        <span>Instructor: <strong>{batch.instructor.name}</strong> ({batch.instructor.rating}⭐)</span>
                      </div>
                    </div>

                  </div>

                  {/* Pricing and Action */}
                  <div className="flex lg:flex-col items-end justify-between w-full lg:w-48 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100 gap-3 shrink-0">
                    <div className="text-left lg:text-right">
                      <div className="flex items-baseline space-x-2 lg:justify-end">
                        <span className="text-xl sm:text-2xl font-extrabold text-slate-900 font-['Outfit']">
                          {formatPrice(batch.priceUSD)}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          {formatPrice(matchedCourse.basePriceUSD)}
                        </span>
                      </div>
                      <p className={`text-[11px] font-bold mt-0.5 ${isLowSeats ? 'text-rose-600' : 'text-emerald-700'}`}>
                        {isLowSeats ? `🔥 Only ${batch.availableSeats} seats left!` : `${batch.availableSeats} of ${batch.totalSeats} seats available`}
                      </p>
                    </div>

                    <button
                      id={`batch-reserve-btn-${batch.id}`}
                      onClick={() => onEnrollBatch(matchedCourse, batch)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm shadow-xs transition-colors flex items-center space-x-1.5"
                    >
                      <span>Reserve Seat</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200 p-8 shadow-xs">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900 font-['Outfit']">No scheduled batches match your selected criteria</h3>
            <p className="text-xs text-slate-500 mt-1">
              Select different timezone or course filters, or request a custom company cohort batch.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
