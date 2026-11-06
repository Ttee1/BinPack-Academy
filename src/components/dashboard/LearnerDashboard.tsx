import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FormatBadge, formatCurrency } from '../common/FormatBadge';
import {
  Flame,
  Sparkles,
  Award,
  BookOpen,
  Calendar,
  Clock,
  Trophy,
  ArrowRight,
  Download,
  Share2,
  CheckCircle2,
  QrCode,
  Lock,
  Play,
  Layers,
  MapPin
} from 'lucide-react';
import { CertificateModal } from '../certificates/CertificateModal';

export const LearnerDashboard: React.FC = () => {
  const {
    user,
    courses = [],
    events = [],
    userProgress = {},
    tickets = [],
    certificates = [],
    userTickets = tickets,
    userCertificates = certificates,
    badges = [],
    setActiveView,
    setSelectedCourseId,
    setSelectedEventId,
    setActiveTicketModal
  } = useApp();

  const safeTickets = userTickets || tickets || [];
  const safeCertificates = userCertificates || certificates || [];
  const safeBadges = badges || [];

  const [selectedCertForModal, setSelectedCertForModal] = useState<any | null>(null);

  // Filter enrolled courses
  const enrolledCourses = (courses || []).filter((c) => (user?.enrolledCourseIds || []).includes(c.id));
  const activeCourse = enrolledCourses.length > 0 ? enrolledCourses[0] : null;
  const activeProgress = (activeCourse && userProgress[activeCourse.id]) || {
    percentComplete: 0,
    completedLessonIds: [],
    isCompleted: false
  };

  // Stats
  const completedCount = Object.values(userProgress || {}).filter((p: any) => p?.isCompleted).length;
  const inProgressCount = Math.max(0, (enrolledCourses?.length || 0) - completedCount);
  const totalHoursLearned = (enrolledCourses || []).reduce(
    (sum, c) => sum + Math.round(((c?.durationHours || 0) * (userProgress[c.id]?.percentComplete || 0)) / 100),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/60 via-[#f7faf8] to-emerald-50/20 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Welcome & Gamification Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/80 via-white to-emerald-50/40 p-6 sm:p-8 shadow-sm ring-1 ring-emerald-600/10">
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-100 border border-emerald-300 px-3 py-0.5 text-xs font-bold text-emerald-900 shadow-xs">
                  Level {user.level || 1} Practitioner
                </span>
                <span className="text-emerald-400 text-xs">•</span>
                <span className="text-xs text-slate-600 font-medium">
                  {user.role} ({user.company})
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                Welcome, {user.name} 👋
              </h1>

              <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                {(user.enrolledCourseIds || []).length > 0
                  ? 'Continue your circular training and complete interactive lessons to advance your skills.'
                  : 'Start your circular economy journey from scratch. Explore accredited courses and interactive masterclasses below.'}
              </p>
            </div>

            {/* Streak & XP Metric Display */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 shadow-sm">
                <Flame className="h-6 w-6 text-amber-600 fill-amber-500/20" />
                <div>
                  <span className="text-lg font-black text-slate-900 leading-none block">
                    {user.streakDays} Days
                  </span>
                  <span className="text-[10px] text-amber-700 uppercase tracking-wider font-semibold">
                    Streak Active
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-emerald-300 bg-emerald-100/70 px-4 py-3 shadow-sm">
                <Sparkles className="h-6 w-6 text-emerald-700" />
                <div>
                  <span className="text-lg font-black text-slate-900 leading-none block">
                    {user.xp} XP
                  </span>
                  <span className="text-[10px] text-emerald-800 uppercase tracking-wider font-bold">
                    Next Level: 2,500
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Statistics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-emerald-200/70 bg-white/95 p-4 shadow-xs">
            <span className="text-xs text-slate-500 font-medium">In Progress Courses</span>
            <span className="text-2xl font-black text-slate-900 block mt-1">{inProgressCount}</span>
          </div>

          <div className="rounded-2xl border border-emerald-200/70 bg-white/95 p-4 shadow-xs">
            <span className="text-xs text-slate-500 font-medium">Accredited Certificates</span>
            <span className="text-2xl font-black text-emerald-700 block mt-1">
              {safeCertificates.length}
            </span>
          </div>

          <div className="rounded-2xl border border-emerald-200/70 bg-white/95 p-4 shadow-xs">
            <span className="text-xs text-slate-500 font-medium">Hours of Applied Learning</span>
            <span className="text-2xl font-black text-slate-900 block mt-1">
              {totalHoursLearned}h
            </span>
          </div>

          <div className="rounded-2xl border border-emerald-200/70 bg-white/95 p-4 shadow-xs">
            <span className="text-xs text-slate-500 font-medium">Live Event Passes</span>
            <span className="text-2xl font-black text-slate-900 block mt-1">
              {safeTickets.length}
            </span>
          </div>
        </div>

        {/* Section: CONTINUE LEARNING (Hero Quick Action) */}
        {activeCourse ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <img
                  src={activeCourse.coverImage}
                  alt={activeCourse.title}
                  className="h-20 w-24 sm:h-24 sm:w-32 rounded-2xl object-cover shrink-0 border border-slate-200 shadow-sm"
                />
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                      ACTIVE TRAINING
                    </span>
                    <FormatBadge format={activeCourse.format} size="sm" />
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900">
                    {activeCourse.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Next up: Module 1 • Circular Foundations & Core Concepts
                  </p>

                  <div className="pt-2 flex items-center gap-3">
                    <div className="w-40 sm:w-56 h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 rounded-full transition-all"
                        style={{ width: `${activeProgress.percentComplete}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-700">
                      {activeProgress.percentComplete}% Complete
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedCourseId(activeCourse.id);
                  setActiveView('player');
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-sm shrink-0"
              >
                <BookOpen className="h-4 w-4" />
                <span>RESUME READING</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-emerald-200/80 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 border border-emerald-200 px-3 py-0.5 text-xs font-bold text-emerald-900">
                  <BookOpen className="h-3.5 w-3.5 text-[#229938]" />
                  <span>STARTING FROM SCRATCH • LEVEL 1</span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  No courses enrolled yet
                </h3>
                <p className="text-xs text-slate-500 max-w-lg">
                  Explore our practical circular economy tracks, on-demand waste collection frameworks, and municipal IoT systems to begin earning XP.
                </p>
              </div>
              <button
                onClick={() => setActiveView('courses')}
                className="flex items-center gap-2 rounded-xl bg-[#229938] px-6 py-3.5 text-xs font-bold text-white hover:bg-[#1a7b2e] transition shadow-sm shrink-0"
              >
                <BookOpen className="h-4 w-4" />
                <span>EXPLORE COURSES</span>
              </button>
            </div>
          </div>
        )}

        {/* Section: UPCOMING EVENT TICKETS */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                <Calendar className="h-4 w-4 text-emerald-700" />
                UPCOMING PHYSICAL & HYBRID SUMMITS
              </h2>
              <p className="text-xs text-slate-500">
                Your registered workshop passes, venues, and digital QR admission passes.
              </p>
            </div>

            {safeTickets.length > 0 && (
              <button
                onClick={() => setActiveView('my-events')}
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                View all tickets ({safeTickets.length}) →
              </button>
            )}
          </div>

          {safeTickets.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/90 p-8 text-center">
              <Calendar className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-700">No Summit Passes Yet</p>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Explore upcoming physical masterclasses in Soweto and Johannesburg to secure your seat.
              </p>
              <button
                onClick={() => setActiveView('events')}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#229938] px-4 py-2 text-xs font-bold text-white hover:bg-[#1a7b2e] transition"
              >
                Browse Upcoming Summits
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {safeTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 gap-4 hover:border-slate-300 transition shadow-sm"
                >
                  <div className="space-y-1">
                    <span className="rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800 uppercase">
                      {ticket.ticketTypeName} PASS
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 line-clamp-1">{ticket.eventTitle}</h4>
                    <div className="flex items-center gap-3 text-xs text-slate-500 pt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-emerald-700" />
                        {ticket.eventDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        {ticket.locationCity}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTicketModal(ticket)}
                    className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition shadow-sm shrink-0"
                  >
                    <QrCode className="h-4 w-4 text-[#229938]" />
                    <span>SHOW TICKET PASS</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section: GAMIFICATION & BADGES */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                <Trophy className="h-4 w-4 text-amber-600" />
                ACCREDITATION BADGES & MILESTONES
              </h2>
              <p className="text-xs text-slate-500">
                Progress incentives unlocked as you master real-world circular economy skills.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-amber-700">
              {safeBadges.filter((b) => b?.isUnlocked || (b as any)?.unlocked).length} / {safeBadges.length} Unlocked
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {safeBadges.map((badge) => {
              const isUnlocked = badge?.isUnlocked || (badge as any)?.unlocked;
              return (
                <div
                  key={badge.id}
                  className={`flex flex-col items-center text-center p-4 rounded-2xl border transition ${
                    isUnlocked
                      ? 'border-amber-200 bg-amber-50/40 text-slate-900 shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-400 opacity-60'
                  }`}
                >
                  <div className="text-3xl mb-2">{badge.icon}</div>
                  <h4 className="text-xs font-bold line-clamp-1">{badge.title}</h4>
                  <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-tight">
                    {badge.description}
                  </p>
                  {isUnlocked ? (
                    <span className="mt-2 text-[9px] font-bold text-amber-700 uppercase tracking-widest">
                      Earned
                    </span>
                  ) : (
                    <span className="mt-2 text-[9px] font-semibold text-slate-400 flex items-center gap-1">
                      <Lock className="h-2.5 w-2.5" /> Locked
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section: CERTIFICATES */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-700" />
                YOUR ACCREDITED CERTIFICATES
              </h2>
              <p className="text-xs text-slate-500">
                Verified digital credentials backed by cryptographically verifiable serial identifiers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {safeCertificates.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 space-y-4 hover:border-slate-300 transition shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-emerald-800 font-bold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                      ID: {cert.certificateNumber}
                    </span>
                    <span className="text-[10px] text-slate-400">{cert.issueDate}</span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 leading-snug">{cert.courseTitle}</h3>
                  <p className="text-xs text-slate-600">
                    Awarded to <strong className="text-slate-900">{cert.recipientName}</strong> for demonstrating mastery in core competencies.
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedCertForModal(cert)}
                    className="flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                  >
                    <span>View Official Certificate</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <span className="text-[10px] font-semibold text-slate-500">Grade: {cert.finalGrade}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Certificate Modal */}
      {selectedCertForModal && (
        <CertificateModal
          certificate={selectedCertForModal}
          onClose={() => setSelectedCertForModal(null)}
        />
      )}
    </div>
  );
};
