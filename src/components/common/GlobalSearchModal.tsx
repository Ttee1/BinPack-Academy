import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, X, BookOpen, Calendar, User, ArrowRight, Sparkles } from 'lucide-react';
import { FormatBadge, formatCurrency } from './FormatBadge';
import { INSTRUCTORS } from '../../data/mockData';

export const GlobalSearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    courses,
    events,
    setActiveView,
    setSelectedCourseId,
    setSelectedEventId,
    requireAuthForAction
  } = useApp();

  const [localQuery, setLocalQuery] = useState(searchQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const query = localQuery.trim().toLowerCase();

  const matchedCourses = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(query) ||
      c.category.toLowerCase().includes(query) ||
      c.shortDescription.toLowerCase().includes(query) ||
      c.instructor.name.toLowerCase().includes(query)
  );

  const matchedEvents = events.filter(
    (e) =>
      e.title.toLowerCase().includes(query) ||
      e.locationCity.toLowerCase().includes(query) ||
      e.venue.toLowerCase().includes(query) ||
      e.shortDescription.toLowerCase().includes(query)
  );

  const matchedInstructors = INSTRUCTORS.filter(
    (i) =>
      i.name.toLowerCase().includes(query) ||
      i.role.toLowerCase().includes(query) ||
      i.bio.toLowerCase().includes(query)
  );

  const totalResults = (query ? matchedCourses.length + matchedEvents.length + matchedInstructors.length : 0);

  const handleSelectCourse = (courseId: string) => {
    requireAuthForAction(() => {
      setSelectedCourseId(courseId);
      setActiveView('course-detail');
      setIsSearchOpen(false);
    }, 'Create a profile to access course lessons and materials.');
  };

  const handleSelectEvent = (eventId: string) => {
    requireAuthForAction(() => {
      setSelectedEventId(eventId);
      setActiveView('event-detail');
      setIsSearchOpen(false);
    }, 'Create a profile to purchase tickets and register for live workshops.');
  };

  return (
    <div
      id="global-search-modal-backdrop"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsSearchOpen(false);
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl animate-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="relative flex items-center border-b border-slate-100 px-4 py-3.5">
          <Search className="h-5 w-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            id="global-search-input"
            type="text"
            placeholder="Search courses, live events, instructors, topics..."
            value={localQuery}
            onChange={(e) => {
              setLocalQuery(e.target.value);
              setSearchQuery(e.target.value);
            }}
            className="w-full bg-transparent px-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          {localQuery && (
            <button
              onClick={() => {
                setLocalQuery('');
                setSearchQuery('');
              }}
              className="p-1 text-slate-400 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="ml-2 rounded-md border border-slate-200 bg-slate-100 px-2 py-1 text-xs text-slate-500 hover:text-slate-700"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {!query && (
            <div className="py-8 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-emerald-700 mb-2" />
              <p className="text-sm font-medium text-slate-900">Search the Binpack Academy Platform</p>
              <p className="text-xs text-slate-500 mt-1">
                Try searching for "Circular Economy", "BinpackM", "Johannesburg", or "Zero Waste"
              </p>
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {['Circular Economy', 'Johannesburg Workshop', 'BinpackM IoT', 'Enterprise ESG', 'Township Recycling'].map(
                  (tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        setLocalQuery(tag);
                        setSearchQuery(tag);
                      }}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 transition"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {query && totalResults === 0 && (
            <div className="py-10 text-center">
              <p className="text-sm text-slate-700 font-medium">No matching courses, events, or instructors found</p>
              <p className="text-xs text-slate-500 mt-1">Check spelling or try a broader keyword like "business" or "tech".</p>
            </div>
          )}

          {query && matchedCourses.length > 0 && (
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-emerald-700" />
                  COURSES ({matchedCourses.length})
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                {matchedCourses.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => handleSelectCourse(c.id)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <img src={c.coverImage} alt={c.title} className="h-10 w-14 object-cover rounded-lg shrink-0 border border-slate-200" />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-semibold text-slate-800 group-hover:text-emerald-800 transition line-clamp-1">
                            {c.title}
                          </p>
                          <FormatBadge format={c.format} size="sm" />
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1">{c.instructor.name} • {c.category} • {c.durationHours} hrs</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-right">
                      <span className="text-xs font-bold text-slate-900">{formatCurrency(c.price)}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-emerald-700 transition" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {query && matchedEvents.length > 0 && (
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-blue-700" />
                  EVENTS ({matchedEvents.length})
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                {matchedEvents.map((e) => (
                  <div
                    key={e.id}
                    onClick={() => handleSelectEvent(e.id)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <img src={e.coverImage} alt={e.title} className="h-10 w-14 object-cover rounded-lg shrink-0 border border-slate-200" />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-semibold text-slate-800 group-hover:text-blue-700 transition line-clamp-1">
                            {e.title}
                          </p>
                          <FormatBadge format={e.format} size="sm" />
                        </div>
                        <p className="text-[11px] text-slate-500">{e.date} • {e.locationCity} ({e.venue})</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-right">
                      <span className="text-xs font-bold text-slate-900">From {formatCurrency(e.ticketTypes?.[0]?.price ?? 0)}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-blue-700 transition" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {query && matchedInstructors.length > 0 && (
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-purple-700" />
                  INSTRUCTORS ({matchedInstructors.length})
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                {matchedInstructors.map((inst) => (
                  <div
                    key={inst.id}
                    onClick={() => {
                      // Filter courses by this instructor
                      setActiveView('courses');
                      setIsSearchOpen(false);
                    }}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <img src={inst.avatar} alt={inst.name} className="h-9 w-9 rounded-full object-cover object-[36%_15%] shrink-0 border border-slate-200" />
                      <div>
                        <p className="text-xs font-semibold text-slate-800 group-hover:text-purple-700 transition">
                          {inst.name}
                        </p>
                        <p className="text-[11px] text-slate-500 line-clamp-1">{inst.role} ({inst.company})</p>
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium">{inst.coursesCount} courses taught</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
