import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Lesson } from '../../types';
import { getActiveCohortPrice } from '../../data/mockData';
import { downloadCourseGuidePdf } from '../../lib/downloadHelpers';
import {
  CheckCircle2,
  Lock,
  Award,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  FileText,
  Download,
  Trophy,
  Check,
  X,
  Wrench,
  RotateCcw,
  Play,
  Pause,
  Volume2,
  Sparkles,
  UserCheck,
  Building2,
  CheckSquare,
  Ticket,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { PersonalReadinessDiagnosticTool } from './PersonalReadinessDiagnosticTool';
import { StakeholderEmpathyMappingTool } from './StakeholderEmpathyMappingTool';
import { PolicySopRecommendationTool } from './PolicySopRecommendationTool';
import { CaseForBuyInTool } from './CaseForBuyInTool';
import { ProjectRoadmapTool } from './ProjectRoadmapTool';

export const CoursePlayer: React.FC = () => {
  const {
    courses,
    selectedCourseId,
    selectedLessonId,
    setSelectedLessonId,
    userProgress,
    markLessonComplete,
    completeQuiz,
    setActiveView,
    addXP,
    showToast,
    tickets,
    userTickets,
    setActiveTicketModal,
    checkInTicket,
    user,
    firebaseUser,
    openAuthModal,
    isEnrolled,
    addToCart
  } = useApp();

  const isAuthenticated = Boolean(firebaseUser) || (Boolean(user?.email) && user?.id !== 'guest');

  const course = courses.find((c) => c.id === selectedCourseId) || courses[0];
  const matchingTicket = (userTickets || tickets || []).find(
    (t) => t.courseId === course?.id || t.eventId === course?.id
  );
  const progress = (course && userProgress[course.id]) || {
    courseId: course?.id || '',
    completedLessonIds: [],
    quizScores: {},
    isCompleted: false,
    percentComplete: 0
  };

  const modules = course?.modules || [];

  // Flatten lessons for sequence navigation
  const allLessons = modules.flatMap((m) =>
    m.lessons?.map((l) => ({ ...l, moduleTitle: m.title, moduleId: m.id })) || []
  );

  const currentLessonId = selectedLessonId || allLessons[0]?.id;
  const currentLessonIndex = allLessons.findIndex((l) => l.id === currentLessonId);
  const currentLesson = allLessons[currentLessonIndex] || allLessons[0];
  const currentModule = modules.find((m) => m.id === currentLesson?.moduleId) || modules[0];

  // Active view tab inside module: 'guide' | 'tool' | 'quiz'
  const [activeTab, setActiveTab] = useState<'guide' | 'tool' | 'quiz'>('guide');

  // Synchronize active tab when currentLesson changes
  useEffect(() => {
    if (currentLesson) {
      if (currentLesson.type === 'quiz') {
        setActiveTab('quiz');
      } else if (currentLesson.type === 'exercise') {
        setActiveTab('tool');
      } else {
        setActiveTab('guide');
      }
      resetQuizState();
    }
  }, [currentLesson?.id]);

  // Facilitator Audio Player Simulation State
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioProgressSeconds, setAudioProgressSeconds] = useState(42);
  const [showTranscript, setShowTranscript] = useState(false);

  useEffect(() => {
    let timer: any;
    if (isAudioPlaying) {
      timer = setInterval(() => {
        setAudioProgressSeconds((prev) => (prev >= 900 ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isAudioPlaying]);

  const toggleAudioPlay = () => {
    setIsAudioPlaying(!isAudioPlaying);
  };

  // Quiz State
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [quizScorePercent, setQuizScorePercent] = useState<number | null>(null);

  const resetQuizState = () => {
    setSelectedAnswers({});
    setShowQuizResult(false);
    setQuizScorePercent(null);
  };

  const handleQuizAnswerSelect = (questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleQuizSubmit = () => {
    if (!currentLesson?.quiz?.questions) return;
    const questions = currentLesson.quiz.questions;
    let correctCount = 0;

    questions.forEach((q: any) => {
      const chosen = selectedAnswers[q.id];
      if (q.correctAnswerIndex !== undefined && chosen === q.correctAnswerIndex) {
        correctCount++;
      } else if (q.options && q.options[chosen]?.isCorrect) {
        correctCount++;
      }
    });

    const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 100;
    setQuizScorePercent(score);
    setShowQuizResult(true);

    completeQuiz(course.id, currentLesson.id, score);
    if (score >= currentLesson.quiz.passingScore) {
      addXP(30);
      showToast('Module Quiz Passed!', `Score: ${score}%. +30 XP recorded.`, 'success');
    }
  };

  const handleMarkCurrentLessonComplete = () => {
    markLessonComplete(course.id, currentLesson.id);
    addXP(20);
    showToast('Section Completed', 'Progress updated in your learning portfolio.', 'success');
  };

  const handleNavigateNext = () => {
    if (currentLessonIndex < allLessons.length - 1) {
      setSelectedLessonId(allLessons[currentLessonIndex + 1].id);
    }
  };

  const handleNavigatePrev = () => {
    if (currentLessonIndex > 0) {
      setSelectedLessonId(allLessons[currentLessonIndex - 1].id);
    }
  };

  // Auth gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md w-full rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-2xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-4">
            <Lock className="h-8 w-8" />
          </div>
          <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
            Protected Learning Portal
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white mt-3">
            Profile & Login Required
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            To access <span className="font-semibold text-white">{course?.title || 'this course'}</span>, view interactive modules, record quiz scorecards, and earn your Certificate of Completion, please create a profile or log in.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-2.5 justify-center">
            <button
              onClick={() => openAuthModal('signin')}
              className="rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-700 transition"
            >
              Log In to Profile
            </button>
            <button
              onClick={() => openAuthModal('signup')}
              className="rounded-xl bg-[#229938] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#1a7b2e] transition shadow-lg"
            >
              Create Learner Profile
            </button>
          </div>

          <div className="mt-6 border-t border-slate-800/80 pt-4">
            <button
              onClick={() => setActiveView('courses')}
              className="text-xs text-slate-400 hover:text-white transition flex items-center justify-center gap-1 mx-auto"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Back to Course Catalog</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Paygate Gate: User must have purchased a ticket or completed an order for the course
  const isPaidOrEnrolled = isEnrolled(course?.id || '');
  if (!isPaidOrEnrolled) {
    const defaultTicket = course?.ticketTypes?.[0];
    const displayPrice = course?.id?.startsWith('course-zwl-')
      ? getActiveCohortPrice()
      : defaultTicket?.price || course?.price || 5500;
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md w-full rounded-3xl border border-slate-800 bg-slate-900/95 p-8 shadow-2xl space-y-5 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Lock className="h-8 w-8" />
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 px-3 py-1 text-[11px] font-bold text-amber-400 uppercase tracking-wider">
            <span>Paygate Locked</span>
          </span>

          <h2 className="text-xl sm:text-2xl font-black text-white">
            Admission Ticket Required
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            The lessons for <span className="font-semibold text-white">{course?.title}</span> are locked behind the paygate. You need to purchase an admission ticket package to access the facilitator talk-throughs, diagnostic tools, and certification quizzes.
          </p>

          <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-4 text-left space-y-2 text-xs">
            <div className="flex justify-between items-center text-slate-400">
              <span>Full 5-Day Course Package</span>
              <span className="font-mono text-emerald-400 font-bold text-sm">
                R{displayPrice.toLocaleString()} ZAR
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Includes full access to 5 modules, 5 interactive labs, and downloadable toolkit vault.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            <button
              onClick={() => {
                if (defaultTicket) {
                  addToCart({
                    type: 'course',
                    productId: course.id,
                    title: course.title,
                    format: course.format,
                    price: defaultTicket.price,
                    image: course.coverImage,
                    ticketTypeName: defaultTicket.name,
                    eventDate: course.date,
                    venue: course.venue,
                    quantity: 1
                  });
                  setActiveView('checkout');
                } else {
                  setActiveView('course-detail');
                }
              }}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#229938] hover:bg-[#1a7b2e] px-6 py-3.5 text-xs font-bold text-white transition shadow-lg"
            >
              <Ticket className="h-4 w-4" />
              <span>BUY TICKET & UNLOCK ACCESS</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </button>

            <button
              onClick={() => setActiveView('course-detail')}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-700 transition"
            >
              View Course Overview & Ticket Options
            </button>
          </div>

          <div className="border-t border-slate-800/80 pt-4">
            <button
              onClick={() => setActiveView('courses')}
              className="text-xs text-slate-400 hover:text-white transition flex items-center justify-center gap-1 mx-auto"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Back to Course Catalog</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!course || !currentLesson) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center p-6 text-center">
        <p className="text-base font-bold text-slate-900 mb-2">Lesson Not Available</p>
        <p className="text-xs text-slate-500 mb-6">Could not load the requested lesson.</p>
        <button
          onClick={() => setActiveView('dashboard')}
          className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const formatAudioTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#edf1ed] text-slate-900 flex flex-col">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveView('course-detail')}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Course Overview</span>
            <span className="sm:hidden">Back</span>
          </button>
          <div className="h-4 w-px bg-slate-200" />
          <span className="text-xs font-bold text-slate-900 truncate max-w-xs sm:max-w-md">
            {course.title}
          </span>
        </div>

        {/* Course Progress Indicator */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-28 rounded-full bg-slate-100 h-2 overflow-hidden">
              <div
                className="h-full bg-orange-500 rounded-full transition-all duration-500"
                style={{ width: `${progress.percentComplete}%` }}
              />
            </div>
            <span className="text-xs font-bold text-orange-600 font-mono">
              {progress.percentComplete}%
            </span>
          </div>

          {progress.isCompleted && (
            <button
              onClick={() => setActiveView('dashboard')}
              className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition"
            >
              🎓 Certificate
            </button>
          )}
        </div>
      </header>

      {/* In-Person Class Badge if Applicable */}
      {matchingTicket && (
        <div className="bg-emerald-950 text-white px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs border-b border-emerald-800/60">
          <div className="flex items-center gap-3">
            <span className="rounded bg-[#229938] text-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
              Cohort Enrolled
            </span>
            <span className="text-emerald-200">
              Pass: <strong className="text-white font-mono">{matchingTicket.ticketNumber}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {matchingTicket.checkedIn ? (
              <span className="rounded bg-emerald-800/80 px-2 py-0.5 text-[11px] font-bold text-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                Checked In
              </span>
            ) : (
              <button
                onClick={() => {
                  checkInTicket(matchingTicket.id);
                  showToast('Checked In! ✅', 'Physical/Online attendance confirmed.', 'success');
                }}
                className="rounded-lg bg-amber-500 hover:bg-amber-600 text-white px-2.5 py-1 text-xs font-bold transition"
              >
                Confirm Attendance
              </button>
            )}
          </div>
        </div>
      )}

      {/* 2-Column Main Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Sidebar: The 5 Modules */}
        <aside className="w-full lg:w-80 border-r border-slate-200 bg-[#fffdfa] overflow-y-auto lg:h-[calc(100vh-3.5rem)] shrink-0">
          <div className="p-4 border-b border-blue-900/40 bg-[#092348] text-white flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-white" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
                Programme Modules
              </h3>
            </div>
            <span className="text-[11px] font-bold text-orange-950 bg-orange-100 px-2 py-0.5 rounded-md">
              5 Half-Day Modules
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {modules.map((mod, modIdx) => {
              const isCurrentMod = mod.id === currentModule.id;
              const completedInMod = (mod.lessons || []).filter((l) =>
                progress.completedLessonIds?.includes(l.id)
              ).length;
              const isModFullyCompleted = completedInMod === (mod.lessons?.length || 0) && (mod.lessons?.length || 0) > 0;

              return (
                <div
                  key={mod.id}
                  className={`p-3 transition ${
                    isCurrentMod
                      ? 'bg-[#092348] text-[#515665] border-l-4 border-l-[#FFD100]'
                      : 'hover:bg-slate-50'
                  }`}
                  style={isCurrentMod ? { backgroundColor: '#092348', color: '#515665' } : undefined}
                >
                  <div className="flex items-start gap-2.5 mb-2">
                    <span className={`flex h-5 w-5 items-center justify-center rounded-md text-[10px] font-mono font-bold shrink-0 mt-0.5 transition ${
                      isCurrentMod
                        ? 'bg-[#FFD100] text-slate-900 font-bold shadow-2xs'
                        : 'bg-orange-100 text-orange-900 border border-orange-200'
                    }`}>
                      0{modIdx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-xs font-bold truncate ${isCurrentMod ? 'text-[#f0f1f6]' : 'text-slate-900'}`}
                          style={isCurrentMod ? { color: '#f0f1f6' } : undefined}
                        >
                          {mod.title.replace(/^Module \d+:\s*/, '')}
                        </span>
                        {isModFullyCompleted && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-orange-600 shrink-0" />
                        )}
                      </div>
                      <span
                        className={`text-[10px] font-mono block ${isCurrentMod ? 'text-[#7f7a7a]' : 'text-orange-800/80'}`}
                        style={isCurrentMod ? { color: '#7f7a7a' } : undefined}
                      >
                        {mod.durationLabel || 'Half-day'}
                      </span>
                    </div>
                  </div>

                  {/* 3 Simple Items per Module: Guide, Tool, Quiz */}
                  <div className="space-y-1 pl-7">
                    {(mod.lessons || []).map((lesson, lessonIdx) => {
                      const isSelected = lesson.id === currentLesson?.id;
                      const isDone = !!progress.completedLessonIds?.includes(lesson.id);

                      const isButton2 = isCurrentMod && !isSelected && lessonIdx === 1;
                      const isButton3 = isCurrentMod && !isSelected && lessonIdx === 2;

                      return (
                        <button
                          key={lesson.id}
                          onClick={() => setSelectedLessonId(lesson.id)}
                          style={{
                            ...(isButton2 ? { color: '#e4e7ed' } : {}),
                            ...(isButton3 ? { color: '#eceef1' } : {})
                          }}
                          className={`w-full flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                            isSelected
                              ? 'bg-[#229938] text-white font-bold shadow-xs'
                              : isCurrentMod
                              ? 'text-[#e4e7ed] hover:bg-white/10'
                              : 'text-slate-700 hover:bg-orange-100/70 hover:text-orange-950'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            {isDone ? (
                              <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-orange-600'}`} />
                            ) : lesson.type === 'quiz' ? (
                              <Award
                                style={isButton3 ? { color: '#f5f3f0' } : isButton2 ? { color: '#f3edea' } : undefined}
                                className={`h-3.5 w-3.5 shrink-0 ${isSelected ? 'text-white' : isCurrentMod ? 'text-[#f5f3f0]' : 'text-amber-500'}`}
                              />
                            ) : lesson.type === 'exercise' ? (
                              <Wrench
                                style={isButton2 ? { color: '#f3edea' } : undefined}
                                className={`h-3.5 w-3.5 shrink-0 ${isSelected ? 'text-white' : isCurrentMod ? 'text-[#f3edea]' : 'text-orange-600'}`}
                              />
                            ) : (
                              <BookOpen className={`h-3.5 w-3.5 shrink-0 ${isSelected ? 'text-white' : isCurrentMod ? 'text-[#f3edea]' : 'text-slate-400'}`} />
                            )}
                            <span
                              style={isButton3 ? { color: '#eceef1' } : undefined}
                              className="truncate text-[11px]"
                            >
                              {lesson.type === 'reading'
                                ? 'Course Guide & Talk-Through'
                                : lesson.type === 'exercise'
                                ? 'Practical Toolkit Activity'
                                : 'Knowledge Check Quiz'}
                            </span>
                          </div>
                          <span className={`text-[10px] font-mono shrink-0 ml-1.5 ${isSelected ? 'text-emerald-100' : isCurrentMod ? 'text-slate-400' : 'text-slate-400'}`}>
                            {lesson.durationMinutes}m
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col overflow-y-auto lg:h-[calc(100vh-3.5rem)] bg-slate-50">
          <div className="p-4 sm:p-8 max-w-4xl mx-auto w-full space-y-6">
            
            {/* Module & Section Breadcrumb */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 font-mono">
                  {currentModule.title} • {currentModule.durationLabel || 'Half-day'}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  Lead Facilitator: <strong className="text-slate-900">Duduzile Ntuli, Binpack</strong>
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
                {currentLesson.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                {currentModule.focus}
              </p>
            </div>

            {/* Subtle light grey horizontal divider */}
            <hr className="border-0 h-px bg-slate-200" />

            {/* Quick 3-Section Selector Bar */}
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xs flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(currentModule.lessons || []).map((l, idx) => {
                  const isSelected = l.id === currentLesson.id;
                  const isDone = !!progress.completedLessonIds?.includes(l.id);

                  return (
                    <button
                      key={l.id}
                      onClick={() => setSelectedLessonId(l.id)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                        isSelected
                          ? 'bg-emerald-800 text-white shadow-xs'
                          : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                      }`}
                    >
                      {idx === 0 ? (
                        <BookOpen className="h-3.5 w-3.5" />
                      ) : idx === 1 ? (
                        <Wrench className="h-3.5 w-3.5" />
                      ) : (
                        <Award className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {idx === 0
                          ? '1. Course Guide'
                          : idx === 1
                          ? '2. Toolkit Activity'
                          : '3. Quiz & Assessment'}
                      </span>
                      {isDone && <Check className="h-3 w-3 ml-0.5 text-emerald-300" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleNavigatePrev}
                  disabled={currentLessonIndex <= 0}
                  className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                  title="Previous"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={handleNavigateNext}
                  disabled={currentLessonIndex >= allLessons.length - 1}
                  className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                  title="Next"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Subtle light grey horizontal divider */}
            <hr className="border-0 h-px bg-slate-200" />

            {/* ======================================================== */}
            {/* VIEW 1: COURSE GUIDE & FACILITATOR TALK-THROUGH          */}
            {/* ======================================================== */}
            {currentLesson.type === 'reading' && (
              <div className="space-y-6">
                
                {/* Facilitator Talk-Through Audio Guidance Bar */}
                <div className="rounded-2xl border border-emerald-200 bg-emerald-900 text-white p-4 sm:p-5 shadow-sm space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={toggleAudioPlay}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#229938] hover:bg-[#1a7b2e] text-white transition shadow-md"
                        title={isAudioPlaying ? 'Pause Audio' : 'Play Facilitator Audio'}
                      >
                        {isAudioPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                      </button>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 font-mono">
                            Facilitator Talk-Through
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        </div>
                        <h3 className="text-sm font-bold text-white">
                          Duduzile Ntuli: {currentLesson.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs">
                      <div className="flex items-center gap-1.5 font-mono text-emerald-200 bg-emerald-950/60 px-2.5 py-1 rounded-lg">
                        <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{formatAudioTime(audioProgressSeconds)} / 15:00</span>
                      </div>
                      <button
                        onClick={() => setShowTranscript(!showTranscript)}
                        className="rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1 font-semibold text-emerald-100 transition"
                      >
                        {showTranscript ? 'Hide Summary' : 'Facilitator Notes'}
                      </button>
                    </div>
                  </div>

                  {/* Audio progress bar */}
                  <div className="w-full bg-emerald-950/80 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-emerald-400 h-full transition-all duration-300 rounded-full"
                      style={{ width: `${(audioProgressSeconds / 900) * 100}%` }}
                    />
                  </div>

                  {showTranscript && (
                    <div className="mt-3 pt-3 border-t border-emerald-800 text-xs text-emerald-100 leading-relaxed animate-in fade-in">
                      <p className="font-semibold text-white mb-1">
                        Facilitator Synthesis & Field Guidance:
                      </p>
                      <p>
                        {currentLesson.readingContent?.overview || currentLesson.summaryText}
                      </p>
                    </div>
                  )}
                </div>

                {/* Subtle horizontal divider between audio player and reading guide */}
                <hr className="border-0 h-px bg-slate-200" />

                {/* Main Course Guide Text (Reads exactly like the documents) */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center font-bold">
                        <BookOpen className="h-4 w-4" />
                      </div>
                      <div>
                        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-mono">
                          Instructional Reading & Framework
                        </h2>
                        <span className="text-[11px] text-slate-500">
                          Structured for direct application to your projects
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (course) {
                          downloadCourseGuidePdf(course);
                          showToast('Guide Downloaded', `Course Syllabus and Guide for "${course.title}" exported as PDF.`, 'success');
                        }
                      }}
                      className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5 text-slate-500" />
                      <span>Download PDF</span>
                    </button>
                  </div>

                  {/* Executive Summary Box */}
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-900 font-mono block">
                      Core Principle & Objective
                    </span>
                    <p className="text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed">
                      {currentLesson.summaryText}
                    </p>
                  </div>

                  {/* Document Body Sections */}
                  <div className="space-y-6 text-slate-800 leading-relaxed text-sm">
                    {currentLesson.readingContent?.coreSections?.map((sec, sIdx) => (
                      <section key={sIdx} className="space-y-2 border-b border-slate-100 pb-5 last:border-0 last:pb-0">
                        <h3 className="text-base font-bold text-slate-900">
                          {sec.heading}
                        </h3>
                        <p className="whitespace-pre-line text-slate-700 leading-relaxed">
                          {sec.body}
                        </p>
                      </section>
                    ))}

                    {/* Duduzile Ntuli Quote Callout */}
                    <blockquote className="border-l-4 border-emerald-700 bg-slate-50 rounded-r-2xl p-4 italic text-slate-800 text-xs sm:text-sm">
                      “Waste systems are socio-technical human systems. When technology is procured before people and processes are aligned, equipment sits idle. The ZWL Equation ensures interventions land on prepared ground.”
                      <span className="block not-italic text-xs font-bold text-emerald-800 mt-2 font-mono">
                        — Duduzile Ntuli, Lead Developer of the ZWL Equation, Binpack
                      </span>
                    </blockquote>

                    {/* Key Takeaways Box */}
                    {currentLesson.keyTakeaways && currentLesson.keyTakeaways.length > 0 && (
                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-mono">
                          Key Takeaways for Field Practitioners
                        </h4>
                        <ul className="space-y-2 text-xs text-slate-700">
                          {currentLesson.keyTakeaways.map((takeaway, tIdx) => (
                            <li key={tIdx} className="flex items-start gap-2">
                              <Check className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                              <span>{takeaway}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Footer Action */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      onClick={handleMarkCurrentLessonComplete}
                      className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-900"
                    >
                      <Check className="h-4 w-4" />
                      <span>Mark Guide as Read</span>
                    </button>

                    <button
                      onClick={() => {
                        handleMarkCurrentLessonComplete();
                        // Find the exercise lesson for this module
                        const nextPart = currentModule.lessons.find((l) => l.type === 'exercise') || allLessons[currentLessonIndex + 1];
                        if (nextPart) setSelectedLessonId(nextPart.id);
                      }}
                      className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-5 py-2.5 text-xs font-bold text-white transition shadow-sm"
                    >
                      <span>Continue to Practical Toolkit Activity</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* VIEW 2: PRACTICAL TOOLKIT ACTIVITY                       */}
            {/* ======================================================== */}
            {currentLesson.type === 'exercise' && (
              <div className="space-y-6">
                {(currentModule.id === 'mod-zwl-1' || currentModule.id === 'mod-zwl-muni-1') && <PersonalReadinessDiagnosticTool />}
                {(currentModule.id === 'mod-zwl-2' || currentModule.id === 'mod-zwl-muni-2') && <StakeholderEmpathyMappingTool />}
                {(currentModule.id === 'mod-zwl-3' || currentModule.id === 'mod-zwl-muni-3') && <PolicySopRecommendationTool />}
                {(currentModule.id === 'mod-zwl-4' || currentModule.id === 'mod-zwl-muni-4') && <CaseForBuyInTool />}
                {(currentModule.id === 'mod-zwl-5' || currentModule.id === 'mod-zwl-muni-5') && <ProjectRoadmapTool />}

                {/* Subtle horizontal divider */}
                <hr className="border-0 h-px bg-slate-200" />

                {/* Continue to Quiz Button */}
                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => {
                      handleMarkCurrentLessonComplete();
                      const quizPart = currentModule.lessons.find((l) => l.type === 'quiz') || allLessons[currentLessonIndex + 1];
                      if (quizPart) setSelectedLessonId(quizPart.id);
                    }}
                    className="flex items-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-5 py-2.5 text-xs font-bold text-white transition shadow-sm"
                  >
                    <span>Save Deliverable & Continue to Quiz</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* VIEW 3: KNOWLEDGE CHECK QUIZ & ASSESSMENT SUBMISSION     */}
            {/* ======================================================== */}
            {currentLesson.type === 'quiz' && currentLesson.quiz && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
                {!showQuizResult ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div className="flex items-center gap-2">
                        <Award className="h-5 w-5 text-amber-600" />
                        <div>
                          <h2 className="text-sm font-bold text-slate-900">
                            {currentLesson.quiz.title}
                          </h2>
                          <p className="text-xs text-slate-500">
                            {currentLesson.quiz.description}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-mono font-bold text-amber-900">
                        Pass: {currentLesson.quiz.passingScore}%
                      </span>
                    </div>

                    <div className="space-y-6">
                      {currentLesson.quiz.questions.map((q: any, qIdx: number) => {
                        const promptText = q.prompt || q.question;
                        return (
                          <div key={q.id} className="space-y-2.5 border-b border-slate-100 pb-5 last:border-0">
                            <div className="flex items-start gap-2.5">
                              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-slate-100 text-[11px] font-bold text-slate-700 shrink-0 font-mono">
                                {qIdx + 1}
                              </span>
                              <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                                {promptText}
                              </p>
                            </div>

                            <div className="space-y-2 pl-7">
                              {q.options.map((opt: any, optIdx: number) => {
                                const optionText = typeof opt === 'string' ? opt : opt.text;
                                const isSelected = selectedAnswers[q.id] === optIdx;

                                return (
                                  <button
                                    key={optIdx}
                                    onClick={() => handleQuizAnswerSelect(q.id, optIdx)}
                                    className={`w-full text-left rounded-xl border p-3 text-xs transition flex items-center justify-between ${
                                      isSelected
                                        ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-semibold ring-1 ring-emerald-700/30'
                                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
                                    }`}
                                  >
                                    <span>{optionText}</span>
                                    {isSelected && <Check className="h-4 w-4 text-emerald-700 shrink-0" />}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <button
                      onClick={handleQuizSubmit}
                      disabled={
                        Object.keys(selectedAnswers).length <
                        (currentLesson.quiz.questions?.length || 0)
                      }
                      className="w-full rounded-xl bg-emerald-700 hover:bg-emerald-800 py-3 text-xs font-bold text-white transition shadow-sm disabled:opacity-40"
                    >
                      SUBMIT QUIZ ANSWERS
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-6 space-y-5 animate-in zoom-in-95">
                    <div
                      className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${
                        quizScorePercent! >= currentLesson.quiz.passingScore
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-rose-50 text-rose-600 border border-rose-200'
                      }`}
                    >
                      {quizScorePercent! >= currentLesson.quiz.passingScore ? (
                        <Trophy className="h-8 w-8" />
                      ) : (
                        <X className="h-8 w-8" />
                      )}
                    </div>

                    <div>
                      <span className="text-3xl font-black text-slate-900 font-mono">
                        {quizScorePercent}%
                      </span>
                      <p className="text-xs text-slate-600 mt-1">
                        {quizScorePercent! >= currentLesson.quiz.passingScore
                          ? `Passed! Benchmark was ${currentLesson.quiz.passingScore}%. Deliverable marked complete.`
                          : `Score below ${currentLesson.quiz.passingScore}% passing mark. Review the course guide and retry.`}
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        onClick={() => {
                          setShowQuizResult(false);
                          setSelectedAnswers({});
                        }}
                        className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-2xs"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Retake Quiz</span>
                      </button>

                      {currentLessonIndex < allLessons.length - 1 && (
                        <button
                          onClick={handleNavigateNext}
                          className="flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-5 py-2 text-xs font-bold text-white shadow-2xs"
                        >
                          <span>Next Module</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Associate Tier Assessment Rubric from Document 2 */}
                {currentModule.moduleAssessment && (
                  <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-xs">
                    <span className="font-bold text-slate-900 uppercase font-mono text-[10px]">
                      Associate Tier Credential Deliverable
                    </span>
                    <p className="text-slate-700">
                      <strong>Submission:</strong> {currentModule.moduleAssessment.deliverable}
                    </p>
                    <p className="text-emerald-900 font-semibold">
                      <strong>Evaluation Criteria:</strong> {currentModule.moduleAssessment.criteria}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
