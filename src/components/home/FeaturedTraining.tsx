import React from 'react';
import { useApp } from '../../context/AppContext';
import { CourseCard } from '../courses/CourseCard';
import { ArrowRight, Sparkles, Compass, CheckCircle2, Ticket } from 'lucide-react';
import { FormatBadge } from '../common/FormatBadge';
import { ZwlProgrammeAndToolkitOverview } from './ZwlProgrammeAndToolkitOverview';

export const FeaturedTraining: React.FC = () => {
  const { courses, setActiveView, requireAuthForAction } = useApp();
  const featuredCourses = courses.slice(0, 4);

  return (
    <section className="py-16 sm:py-20 border-b border-slate-200/80 bg-gradient-to-b from-[#edf2ee] via-[#e6ece7] to-[#ebf0ec]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span>PRACTITIONER CURRICULUM & TOOLKIT SUITE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              FEATURED TRAINING
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 mt-1 max-w-2xl leading-relaxed">
              Grounded in the ZWL Equation — <strong className="text-slate-900 font-bold">People + Process + Technology = Zero Waste To Landfill</strong>. Five half-day modules, daily lunch, printed workbook and toolkit, and a Binpack Certificate of Completion.
            </p>
          </div>

          <button
            onClick={() => {
              requireAuthForAction(
                () => setActiveView('courses'),
                'Create a profile to access courses and learning modules.'
              );
            }}
            className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition self-start md:self-end"
          >
            <span>View all courses</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* ZWL Individual Course & Standalone Toolkit Overview Section */}
        <ZwlProgrammeAndToolkitOverview />

        {/* Course Cards Moved Down Section */}
        <div id="featured-course-cards" className="pt-6 border-t border-slate-200 scroll-mt-20 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1">
                <Ticket className="h-3.5 w-3.5 text-emerald-600" />
                <span>AVAILABLE PACKAGES & TICKETS</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                SELECT YOUR PACKAGE
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Register for in-person cohorts in Johannesburg (Mon–Fri, 09:00–13:00 SAST, lunch included) — printed workbook, toolkit &amp; certificate included.
              </p>
            </div>

            <button
              onClick={() => {
                requireAuthForAction(
                  () => setActiveView('courses'),
                  'Create a profile to explore course packages and purchase tickets.'
                );
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-900 transition"
            >
              <span>Explore course catalog</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Course Grid */}
          <div
            className={`grid gap-6 ${
              featuredCourses.length === 1
                ? 'grid-cols-1 max-w-2xl mx-auto'
                : featuredCourses.length === 2
                ? 'grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                featured={
                  course.id === 'course-zwl-individuals' ||
                  course.id === 'course-zwl-municipalities' ||
                  course.id === 'course-zwl-private-sector' ||
                  course.badge === 'ASSOCIATE TIER' ||
                  course.badge === 'PRACTITIONER TIER' ||
                  course.badge === 'BEST SELLER'
                }
              />
            ))}
          </div>
        </div>

        {/* 3 Formats Explainer Bar with rich emerald theme */}
        <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/80 via-white to-emerald-50/40 p-6 sm:p-8 shadow-sm ring-1 ring-emerald-600/10">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-950 text-center sm:text-left">
              THREE DISTINCT WAYS TO LEARN ON BINPACK ACADEMY
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-emerald-200/70 bg-white/95 p-5 space-y-2.5 shadow-xs hover:border-emerald-400 transition">
              <FormatBadge format="online" size="md" />
              <h4 className="text-sm font-bold text-slate-900">Online Interactive Courses</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Self-paced digital courses with built-in interactive scenario checkpoints, scored quizzes, and a Certificate of Completion.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200/70 bg-white/95 p-5 space-y-2.5 shadow-xs hover:border-emerald-400 transition">
              <FormatBadge format="in-person" size="md" />
              <h4 className="text-sm font-bold text-slate-900">In-Person Workshops</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tickets for live, in-person workshops in Johannesburg, with digital QR tickets.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200/70 bg-white/95 p-5 space-y-2.5 shadow-xs hover:border-emerald-400 transition">
              <FormatBadge format="hybrid" size="md" />
              <h4 className="text-sm font-bold text-slate-900">Hybrid Training Experiences</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                The ultimate blend: complete digital preparatory modules online, attend the live workshop, and complete post-event capstones.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
