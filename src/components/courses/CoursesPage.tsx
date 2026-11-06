import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { CourseCard } from './CourseCard';
import { Search, Filter, X, SlidersHorizontal, ArrowUpDown, Sparkles, BookOpen } from 'lucide-react';
import { DeliveryFormat, CourseLevel } from '../../types';

export const CoursesPage: React.FC = () => {
  const { courses } = useApp();

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [selectedDuration, setSelectedDuration] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('popular');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const categories = [
    'All',
    'Circular Economy & Zero Waste',
    'Municipal Waste Transformation',
    'Policy, Governance & Compliance',
    'Enterprise & Corporate ESG',
    'Community & Reclaimer Integration',
    'Waste Logistics & Operations'
  ];

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const durations = [
    { label: 'All Durations', value: 'All' },
    { label: 'Under 2 hours', value: '<2' },
    { label: '2–5 hours', value: '2-5' },
    { label: '5–10 hours', value: '5-10' },
    { label: '10+ hours', value: '>10' }
  ];

  const filteredCourses = useMemo(() => {
    return courses
      .filter((c) => {
        // Search
        if (
          searchTerm &&
          !c.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !c.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !c.instructor.name.toLowerCase().includes(searchTerm.toLowerCase())
        ) {
          return false;
        }

        // Category
        if (selectedCategory !== 'All' && c.category !== selectedCategory) {
          return false;
        }

        // Level
        if (selectedLevel !== 'All' && c.level !== selectedLevel) {
          return false;
        }

        // Duration
        if (selectedDuration !== 'All') {
          if (selectedDuration === '<2' && c.durationHours >= 2) return false;
          if (selectedDuration === '2-5' && (c.durationHours < 2 || c.durationHours > 5)) return false;
          if (selectedDuration === '5-10' && (c.durationHours < 5 || c.durationHours > 10)) return false;
          if (selectedDuration === '>10' && c.durationHours <= 10) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'popular') return b.learnersCount - a.learnersCount;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'newest') return (b.badge === 'NEW' ? 1 : 0) - (a.badge === 'NEW' ? 1 : 0);
        return 0;
      });
  }, [courses, searchTerm, selectedCategory, selectedLevel, selectedDuration, sortBy]);

  const activeFiltersCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedLevel !== 'All' ? 1 : 0) +
    (selectedDuration !== 'All' ? 1 : 0);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedLevel('All');
    setSelectedDuration('All');
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#edf2ee] via-[#ebf0ec] to-[#e4eae5] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Marketplace Header Banner */}
        <div className="relative overflow-hidden rounded-none bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] border-l-4 border-l-[#FFD100] p-6 sm:p-8 lg:p-10 text-white shadow-xl mb-8">
          {/* Subtle ambient colorful flares */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#009FE3]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#229938]/15 blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              <Sparkles className="h-3.5 w-3.5 text-[#FFD100]" />
              <span>COURSE CATALOG & ACADEMY</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              TRAINING MARKETPLACE
            </h1>
            <p className="text-xs sm:text-sm text-slate-200/90 mt-2 max-w-2xl leading-relaxed">
              Explore world-class practical masterclasses across circular economy, Binpack logistics, ESG auditing, and waste transformation. Every course includes hands-on interactive assessments and verifiable credentials.
            </p>
          </div>
        </div>

        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs mb-8">
          {/* Search Bar */}
          <div className="relative w-full sm:w-80 lg:w-96">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-emerald-600" />
            <input
              id="courses-search-input"
              type="text"
              placeholder="Search courses by keyword or skill..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-emerald-100 bg-emerald-50/30 py-2 pl-9 pr-8 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-3">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-700" />
              <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="hidden sm:inline text-slate-500 font-medium">SORT BY:</span>
              <select
                id="courses-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none shadow-sm"
              >
                <option value="popular">Most Popular</option>
                <option value="newest">Newest</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price Low → High</option>
                <option value="price-high">Price High → Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block space-y-6">
            <div className="rounded-2xl border border-emerald-200/80 bg-white/95 p-5 space-y-6 shadow-sm ring-1 ring-emerald-600/5">
              <div className="flex items-center justify-between pb-3 border-b border-emerald-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <Filter className="h-3.5 w-3.5 text-emerald-700" />
                  FILTERS
                </h3>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="text-[11px] font-semibold text-emerald-700 hover:underline"
                  >
                    Reset all
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  CATEGORY
                </label>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                        selectedCategory === cat
                          ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Modality Info */}
              <div className="pt-4 border-t border-slate-100">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  DELIVERY FORMAT
                </label>
                <div className="rounded-xl border border-amber-200/90 bg-amber-50/70 p-3 text-xs text-amber-950">
                  <div className="flex items-center gap-1.5 font-bold text-amber-900 mb-1">
                    <BookOpen className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                    <span>Reading Format</span>
                  </div>
                  <p className="text-[11px] text-amber-800 leading-relaxed">
                    All courses are delivered in comprehensive reading guide format with downloadable practitioner toolkits, frameworks, and self-paced assessments.
                  </p>
                </div>
              </div>

              {/* Level Filter */}
              <div className="pt-4 border-t border-slate-100">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  SKILL LEVEL
                </label>
                <div className="space-y-1">
                  {levels.map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setSelectedLevel(lvl)}
                      className={`w-full text-left rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                        selectedLevel === lvl
                          ? 'bg-purple-50 text-purple-800 font-bold border border-purple-200'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration Filter */}
              <div className="pt-4 border-t border-slate-100">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  DURATION
                </label>
                <div className="space-y-1">
                  {durations.map((dur) => (
                    <button
                      key={dur.value}
                      onClick={() => setSelectedDuration(dur.value)}
                      className={`w-full text-left rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                        selectedDuration === dur.value
                          ? 'bg-amber-50 text-amber-900 font-bold border border-amber-200'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      {dur.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </aside>

          {/* Main Course Grid */}
          <main className="lg:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-500">
                Showing {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'}
              </span>

              {activeFiltersCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="lg:hidden text-xs text-emerald-700 hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {filteredCourses.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 mb-4">
                  <Search className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900">No courses match your criteria</h3>
                <p className="text-xs text-slate-600 mt-1 max-w-sm mx-auto">
                  Try clearing some filters or searching for another keyword like "marketing", "leadership" or "technology".
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-sm"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
          </main>

        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {isMobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsMobileFiltersOpen(false);
          }}
        >
          <div className="h-full w-full max-w-xs overflow-y-auto bg-white p-6 border-l border-slate-200 space-y-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Filter Courses</h3>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Category */}
            <div>
              <label className="text-xs font-bold uppercase text-slate-500 block mb-2">Category</label>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setIsMobileFiltersOpen(false);
                    }}
                    className={`w-full text-left rounded-lg p-2 text-xs font-medium ${
                      selectedCategory === cat ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Format Info */}
            <div className="pt-4 border-t border-slate-100">
              <label className="text-xs font-bold uppercase text-slate-500 block mb-2">Delivery Format</label>
              <div className="rounded-xl border border-amber-200/90 bg-amber-50/70 p-3 text-xs text-amber-950">
                <div className="flex items-center gap-1.5 font-bold text-amber-900 mb-1">
                  <BookOpen className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                  <span>Reading Format</span>
                </div>
                <p className="text-[11px] text-amber-800 leading-relaxed">
                  All courses are delivered in comprehensive reading guide format with downloadable practitioner toolkits.
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsMobileFiltersOpen(false)}
              className="w-full rounded-xl bg-emerald-700 py-3 text-xs font-bold text-white hover:bg-emerald-800 shadow-sm"
            >
              Apply Filters ({filteredCourses.length} Courses)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
