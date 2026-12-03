import React from 'react';
import { useApp } from '../../context/AppContext';
import { EventCard } from '../events/EventCard';
import { LEARNING_PATHWAY, isCohortUpcoming } from '../../data/mockData';
import { Calendar, ArrowRight, CheckCircle2, Lock, Sparkles, Trophy, Award } from 'lucide-react';
import { formatCurrency } from '../common/FormatBadge';

export const HomeEventSpotlight: React.FC = () => {
  const { events, setActiveView, setSelectedCourseId, setSelectedEventId, hasProfile, requireAuthForAction } = useApp();
  const spotlightEvents = events
    .filter((e) => isCohortUpcoming(e.endIsoDate, e.isoDate))
    .sort((a, b) => (a.isoDate || '').localeCompare(b.isoDate || ''))
    .slice(0, 3);

  return (
    <section className="py-16 sm:py-20 border-b border-slate-200/80 bg-gradient-to-b from-[#e6ece7] via-[#ebf0ec] to-[#e1e7e2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Events Marketplace Spotlight */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2">
                <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                <span>2027 IN-PERSON COHORTS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                UPCOMING 2027 COHORTS
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
                Reserve your in-person seat in Johannesburg (Mon–Fri, 09:00–13:00 SAST, lunch included), capped at 25 seats per cohort.
              </p>
            </div>

            <button
              onClick={() => {
                requireAuthForAction(
                  () => setActiveView('events'),
                  'Create a profile to purchase tickets and register for 2027 in-person cohorts.'
                );
              }}
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 hover:text-emerald-900 transition"
            >
              <span>Explore all 14 cohorts in 2027</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spotlightEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>

        {/* Structured Learning Pathway Section */}
        <div className="relative overflow-hidden rounded-none border-l-4 border-l-[#FFD100] bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] p-6 sm:p-10 text-white shadow-xl">
          {/* Subtle ambient colorful flares */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#009FE3]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#229938]/15 blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-blue-900/40">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                <Trophy className="h-4 w-4 text-[#FFD100]" />
                <span>STRUCTURED CAREER PATHWAY</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                {LEARNING_PATHWAY.title}
              </h3>
              <p className="text-xs text-slate-200/90 mt-1 max-w-xl leading-relaxed">
                {LEARNING_PATHWAY.description} Complete the sequential milestones to complete your capstone and earn your Associate certificate.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="text-xs text-slate-300 block">Overall Pathway Status</span>
                <span className="text-sm font-bold text-[#FFD100]">
                  {hasProfile ? 'Step 2 of 5 In Progress' : 'Profile Required to Begin'}
                </span>
              </div>
              <button
                onClick={() => {
                  requireAuthForAction(() => {
                    setSelectedCourseId('course-zwl-individuals');
                    setActiveView('player');
                  }, 'Create a profile to enter the classroom and progress through the career pathway.');
                }}
                className="rounded-xl bg-[#229938] hover:bg-[#1db43b] px-5 py-2.5 text-xs font-bold text-white transition shadow-sm"
              >
                {hasProfile ? 'Continue Pathway →' : 'Enroll in Pathway →'}
              </button>
            </div>
          </div>

          {/* Pathway Stages Timeline */}
          <div className="relative z-10 mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LEARNING_PATHWAY.stages.map((stage, idx) => {
              const isCompleted = hasProfile && stage.status === 'Complete';
              const isInProgress = hasProfile && stage.status === 'In Progress';
              const isLocked = !hasProfile || stage.status === 'Locked';

              return (
                <div
                  key={stage.stepNumber}
                  className={`relative rounded-xl border p-4 transition ${
                    isCompleted
                      ? 'border-emerald-500/50 bg-emerald-950/50 text-white'
                      : isInProgress
                      ? 'border-[#FFD100] bg-blue-950/70 text-white ring-2 ring-[#FFD100]/30'
                      : 'border-blue-900/40 bg-[#0a1524]/60 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold mb-2">
                    <span className="font-mono text-[11px] opacity-80">{stage.stepNumber}</span>
                    {isCompleted && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-300 font-bold">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Completed
                      </span>
                    )}
                    {isInProgress && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#FFD100] font-bold">
                        ▶ Active
                      </span>
                    )}
                    {isLocked && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                        <Lock className="h-3 w-3" /> Locked
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs font-bold text-white line-clamp-2 leading-snug">{stage.title}</h4>

                  {stage.courseId && (
                    <button
                      onClick={() => {
                        requireAuthForAction(() => {
                          setSelectedCourseId(stage.courseId!);
                          setActiveView(isInProgress ? 'player' : 'course-detail');
                        }, 'Create a profile to access this course stage and progress through the pathway.');
                      }}
                      className="mt-3 text-[10px] font-semibold text-[#009FE3] hover:text-[#38bdf8] underline block cursor-pointer"
                    >
                      {isCompleted ? 'Review Modules' : isInProgress ? 'Resume Lesson' : 'View Syllabus'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
