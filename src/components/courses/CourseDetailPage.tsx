import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  isCohortUpcoming,
  isEarlyBirdActive,
  getActiveCohortPrice,
  COURSE_NORMAL_PRICE,
  EARLY_BIRD_BANNER_TEXT
} from '../../data/mockData';
import {
  downloadToolkitGuidePdf,
  downloadPersonalReadinessExcel,
  downloadStakeholderMatrixExcel,
  downloadProjectRoadmapExcel,
  downloadCertificationChecklistPdf,
  downloadMunicipalToolkitGuidePdf,
  downloadMunicipalReadinessExcel,
  downloadMunicipalStakeholderPolicyExcel,
  downloadMunicipalCooperativeSopDoc,
  downloadMunicipalRoadmapExcel
} from '../../lib/downloadHelpers';
import {
  Star,
  Clock,
  BookOpen,
  Users,
  CheckCircle2,
  Lock,
  PlayCircle,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Award,
  Sparkles,
  Share2,
  Download,
  Video,
  FileSpreadsheet,
  FileText,
  Check,
  ExternalLink,
  HelpCircle,
  BarChart3,
  Layers,
  Flame,
  UserCheck,
  Sliders,
  Wrench,
  Ticket,
  Calendar,
  MapPin
} from 'lucide-react';

export const CourseDetailPage: React.FC = () => {
  const {
    courses,
    selectedCourseId,
    setActiveView,
    setSelectedEventId,
    isEnrolled,
    hasProfile,
    openAuthModal,
    enrollInCourse,
    showToast,
    setSelectedLessonId,
    requireAuthForAction,
    userProgress,
    addToCart,
    tickets,
    userTickets,
    setActiveTicketModal,
    setIsCartOpen
  } = useApp();

  const course = courses.find((c) => c.id === selectedCourseId) || courses[0];
  const enrolled = course ? isEnrolled(course.id) : false;

  const [selectedTicketId, setSelectedTicketId] = useState<string>(
    course?.ticketTypes?.[1]?.id || course?.ticketTypes?.[0]?.id || ''
  );

  useEffect(() => {
    setSelectedTicketId(course?.ticketTypes?.[1]?.id || course?.ticketTypes?.[0]?.id || '');
  }, [course?.id]);
  const selectedTicket =
    course?.ticketTypes?.find((t) => t.id === selectedTicketId) ||
    course?.ticketTypes?.[0];

  const matchingTicket = (userTickets || tickets || []).find(
    (t) => (t.courseId === course?.id || t.eventId === course?.id) && t.status !== 'CANCELLED'
  );

  const progress = (course && userProgress[course.id]) || {
    courseId: course?.id || '',
    completedLessonIds: [],
    quizScores: {},
    isCompleted: false,
    percentComplete: 0
  };

  const totalLessons = course?.modules?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || 0;
  const completedCount = progress.completedLessonIds?.length || 0;
  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  // Expanded modules state
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    [course?.modules?.[0]?.id || '']: true,
    [course?.modules?.[1]?.id || '']: true
  });

  if (!course) {
    return (
      <div className="min-h-screen bg-[#f7faf8] flex flex-col items-center justify-center text-slate-500 py-16">
        <p className="text-lg font-bold text-slate-900 mb-2">Course Not Found</p>
        <button
          onClick={() => setActiveView('courses')}
          className="mt-4 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-800"
        >
          Explore Courses
        </button>
      </div>
    );
  }

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const handleOpenLesson = (lessonId: string) => {
    requireAuthForAction(() => {
      if (!isEnrolled(course.id)) {
        showToast(
          'Ticket Required',
          'Please purchase a course ticket to unlock the lessons and facilitator classroom.',
          'info'
        );
        const paygateCard = document.getElementById('course-ticket-paygate-card');
        if (paygateCard) {
          paygateCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }
      setSelectedLessonId(lessonId);
      setActiveView('player');
    }, `Sign in to access your course lessons.`);
  };

  const isZwlCourse = course.id.startsWith('course-zwl-');
  const earlyBirdActive = isZwlCourse && isEarlyBirdActive();
  const activeCoursePrice = isZwlCourse
    ? getActiveCohortPrice()
    : selectedTicket?.price || course.price;

  const handlePayForTicket = (ticket: any, directCheckout: boolean = true) => {
    const itemPrice = isZwlCourse ? getActiveCohortPrice() : ticket.price;
    requireAuthForAction(() => {
      addToCart({
        type: 'course',
        productId: course.id,
        title: course.title,
        format: course.format,
        price: itemPrice,
        image: course.coverImage,
        ticketTypeName: ticket.name,
        eventDate: course.date,
        venue: course.venue,
        quantity: 1
      });
      if (directCheckout) {
        setActiveView('checkout');
      } else {
        showToast('Ticket Added to Cart', `${ticket.name} added. Proceed to checkout to unlock the course.`, 'success');
        if (setIsCartOpen) setIsCartOpen(true);
      }
    }, 'Sign in or create a profile to proceed to ticket checkout and unlock your course.');
  };

  const isMunicipal = course.id === 'course-zwl-municipalities';
  const isPrivateSector = course.id === 'course-zwl-private-sector';
  const isPractitionerTier = isMunicipal || isPrivateSector;

  const handleDownloadToolkitItem = (title: string, filename: string) => {
    requireAuthForAction(() => {
      if (!enrolled) {
        showToast(
          'Enrolment Required',
          'Please select a course package to unlock and download the full toolkit templates.',
          'info'
        );
        const paygateCard = document.getElementById('course-ticket-paygate-card');
        if (paygateCard) {
          paygateCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      if (isMunicipal) {
        if (filename.includes('Guide') || filename.includes('Item_1')) {
          downloadMunicipalToolkitGuidePdf();
        } else if (filename.includes('Checklist') || filename.includes('Item_5') || filename.includes('Readiness')) {
          downloadMunicipalReadinessExcel();
        } else if (filename.includes('Policy') || filename.includes('Item_2') || filename.includes('Stakeholder')) {
          downloadMunicipalStakeholderPolicyExcel();
        } else if (filename.includes('SOP') || filename.includes('Item_3') || filename.includes('Cooperative')) {
          downloadMunicipalCooperativeSopDoc();
        } else if (filename.includes('Roadmap') || filename.includes('Item_4')) {
          downloadMunicipalRoadmapExcel();
        } else {
          downloadMunicipalToolkitGuidePdf();
        }
      } else {
        if (filename.includes('Item_1') || filename.includes('Guide')) {
          downloadToolkitGuidePdf();
        } else if (filename.includes('Item_2') || filename.includes('Diagnostic')) {
          downloadPersonalReadinessExcel();
        } else if (filename.includes('Item_3') || filename.includes('Empathy') || filename.includes('Stakeholder')) {
          downloadStakeholderMatrixExcel();
        } else if (filename.includes('Item_4') || filename.includes('Roadmap')) {
          downloadProjectRoadmapExcel();
        } else if (filename.includes('Item_5') || filename.includes('Checklist') || filename.includes('Certification')) {
          downloadCertificationChecklistPdf();
        } else {
          downloadToolkitGuidePdf();
        }
      }
      showToast('Toolkit Item Downloaded', `${title} (${filename}) downloaded successfully.`, 'success');
    }, 'Sign in and enrol to download the ZWL Toolkit Vault items.');
  };

  const firstLessonId = course.modules?.[0]?.lessons?.[0]?.id || '';

  return (
    <div className="min-h-screen bg-[#f7faf8]">
      {/* Top Breadcrumb Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500">
            <button
              onClick={() => setActiveView('courses')}
              className="hover:text-emerald-700 font-medium transition"
            >
              ← Back to Courses
            </button>
            <span>/</span>
            <span className="font-semibold text-slate-800 uppercase tracking-wider">
              {course.category}
            </span>
            <span>/</span>
            <span className="text-slate-900 font-bold truncate max-w-[240px]">
              {course.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {enrolled ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 font-semibold text-emerald-800">
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                TICKET VERIFIED • ACCESS UNLOCKED
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-300 px-3 py-1 font-semibold text-amber-900">
                <Lock className="h-3.5 w-3.5 text-amber-700" />
                PAYGATE ACCESS • TICKET REQUIRED
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Hero Section: Facilitator-Led Masterclass Overview (No Ticket Purchase Card) */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Column: Course Identity, Equation & Pedagogical Pillars */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badges & Meta */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md bg-emerald-800 text-white px-3 py-1 font-mono font-bold tracking-wider uppercase">
                  ZERO WASTE TO LANDFILL (ZWL) PRACTITIONER PROGRAMME
                </span>
                <span className="rounded-md bg-slate-100 border border-slate-200 px-3 py-1 font-semibold text-slate-700">
                  5 Half-Day Modules • 17.5 Total Hours
                </span>
                <span className="rounded-md bg-amber-50 border border-amber-200 px-3 py-1 font-bold text-amber-800 flex items-center gap-1">
                  <Video className="h-3.5 w-3.5" />
                  90% Facilitator Talk-Throughs
                </span>
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-3">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                  {course.title}
                </h1>
                <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
                  {course.subtitle || 'People-Centred Design for Waste & Circular Economy Practitioners'}
                </p>
                <div className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {(course.description || '').split('\n\n').map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              </div>

              {/* THE CORE ZWL EQUATION BANNER */}
              <div className="rounded-2xl border-2 border-emerald-600/30 bg-emerald-50/50 p-5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-emerald-900 uppercase tracking-wider">
                    THE CORE ZWL EQUATION
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    Universal Sequencing Rule
                  </span>
                </div>
                
                <div className="p-3.5 rounded-xl bg-white border border-emerald-200 text-center font-mono font-black text-sm sm:text-base text-emerald-900 tracking-wide shadow-xs">
                  People + Process + Technology = Zero Waste To Landfill
                </div>

                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>The Sequencing Rule:</strong> A waste or circular economy intervention succeeds only when 
                  the people affected by it and the process that governs it are addressed <em>before</em> any technology is introduced. 
                  When technology is deployed first, it lands on unprepared ground — and stalls.
                </p>
              </div>

              {/* TWO CORE OPERATIONAL PRINCIPLES */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 shadow-xs">
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-800">
                      1
                    </span>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      Principle 1: Name Accountability Explicitly
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Accountability must be stated, not implied. A recommendation that says a change will be "monitored" 
                    without naming who monitors it and what happens when something fails has not addressed the operational gap.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 shadow-xs">
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-800">
                      2
                    </span>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      Principle 2: Anchor in Verifiable Evidence
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Change management is a resourcing line, not a soft cost. Reframe the ask as risk mitigation supported by 
                    a named, independently verifiable source rather than internal assertion alone.
                  </p>
                </div>
              </div>

              {/* SOUTH AFRICA'S EVIDENCE BASE PILLARS */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">
                  South Africa's Evidence Base (Anchors for Every Project)
                </span>
                {course.statHighlights && course.statHighlights.length > 0 ? (
                  <div className={`grid gap-3 pt-1 ${course.statHighlights.length === 1 ? 'grid-cols-1 max-w-sm' : 'grid-cols-1 sm:grid-cols-2'}`}>
                    {course.statHighlights.map((stat, sIdx) => (
                      <div key={sIdx} className="bg-white border border-slate-200 p-3 rounded-lg text-center">
                        <span className="block text-xl font-black text-rose-700 font-mono">{stat.value}</span>
                        <span className="block text-[11px] font-bold text-slate-800">{stat.label}</span>
                        <span className="block text-[10px] text-slate-500">Source: {stat.source}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    <div className="bg-white border border-slate-200 p-2.5 rounded-lg text-center">
                      <span className="block text-base font-black text-rose-700 font-mono">90%</span>
                      <span className="block text-[10px] font-bold text-slate-800">Goes to Landfill</span>
                      <span className="block text-[9px] text-slate-500">DSI/CSIR Waste Roadmap</span>
                    </div>
                    <div className="bg-white border border-slate-200 p-2.5 rounded-lg text-center">
                      <span className="block text-base font-black text-rose-700 font-mono">97%</span>
                      <span className="block text-[10px] font-bold text-slate-800">Non-Compliant Sites</span>
                      <span className="block text-[9px] text-slate-500">AGSA 2024-25 MFMA Audit</span>
                    </div>
                    <div className="bg-white border border-slate-200 p-2.5 rounded-lg text-center">
                      <span className="block text-base font-black text-emerald-800 font-mono">NWMS</span>
                      <span className="block text-[10px] font-bold text-slate-800">2026 Statutory Targets</span>
                      <span className="block text-[9px] text-slate-500">National Policy Pillar</span>
                    </div>
                  </div>
                )}
              </div>

              {/* WHO IT'S FOR & COHORT FORMAT HIGHLIGHTS */}
              {(course.whoItsFor || (course.formatPoints && course.formatPoints.length > 0)) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  {course.whoItsFor && (
                    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5 shadow-xs">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block">
                        Who It's For
                      </span>
                      <p className="text-[11px] text-slate-600 leading-relaxed">{course.whoItsFor}</p>
                    </div>
                  )}
                  {course.formatPoints && course.formatPoints.length > 0 && (
                    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5 shadow-xs">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block">
                        Cohort Format & Inclusions
                      </span>
                      <ul className="space-y-1 text-[11px] text-slate-600 leading-snug">
                        {course.formatPoints.map((pt, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-1.5">
                            <Check className="h-3 w-3 text-emerald-700 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* Right Column: Dynamic Paygate Card (if not enrolled) or Practitioner Classroom Portal (if enrolled) */}
            <div className="lg:col-span-5 space-y-6">
              
              {enrolled ? (
                /* CLASSROOM ENTRY CARD (User has purchased ticket) */
                <div className="rounded-3xl border-2 border-emerald-600 bg-white p-6 shadow-sm space-y-5">
                  
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-emerald-600 animate-ping" />
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 font-mono">
                        Practitioner Classroom Portal
                      </span>
                    </div>
                    <span className="rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 border border-emerald-200">
                      Active Package
                    </span>
                  </div>

                  {/* Progress Visualizer */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">Course Progress</span>
                      <span className="font-mono font-bold text-emerald-800">{progressPercent}%</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-emerald-700 rounded-full transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>{completedCount} of {totalLessons} lessons completed</span>
                      <span>5 Module Quizzes</span>
                    </div>
                  </div>

                  {/* Primary CTA: Launch Classroom */}
                  <button
                    id="enter-classroom-hero-btn"
                    onClick={() => handleOpenLesson(firstLessonId)}
                    className="w-full flex items-center justify-center gap-2.5 rounded-2xl bg-[#1e7637] hover:bg-emerald-800 text-white font-bold py-4 px-6 text-sm sm:text-base shadow-sm hover:shadow transition transform active:scale-[0.99]"
                  >
                    <PlayCircle className="h-5 w-5" />
                    <span>{completedCount > 0 ? 'RESUME FACILITATOR CLASSROOM' : 'ENTER FACILITATOR CLASSROOM'}</span>
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </button>

                  {/* If user has matching ticket, offer digital ticket badge */}
                  {matchingTicket && (
                    <button
                      onClick={() => setActiveTicketModal(matchingTicket)}
                      className="w-full flex items-center justify-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 font-bold py-2.5 px-4 text-xs transition"
                    >
                      <Ticket className="h-4 w-4 text-emerald-700" />
                      <span>View Verified Admission Ticket ({matchingTicket.ticketCode || matchingTicket.id.slice(0, 8)})</span>
                    </button>
                  )}

                  <p className="text-center text-[11px] text-slate-500">
                    Start with Module 1 • 90% Facilitator Talk-Throughs + Interactive Tools & Quizzes
                  </p>

                  {/* Lead Facilitator Spotlight */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 flex items-center gap-3.5">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="h-12 w-12 rounded-xl object-cover object-[36%_15%] border border-slate-200 shrink-0"
                    />
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-900">{course.instructor.name}</span>
                        <span className="rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.2">
                          Facilitator
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        {course.instructor.role}, {course.instructor.company}
                      </p>
                      <p className="text-[10px] text-emerald-800 font-medium">
                        Developer of the ZWL Equation & Practitioner Framework
                      </p>
                    </div>
                  </div>

                  {/* Pedagogical Breakdown Bar */}
                  <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center">
                    <div className="bg-slate-50 rounded-xl p-2">
                      <span className="block text-xs font-black text-slate-900">90%</span>
                      <span className="block text-[10px] text-slate-500">Facilitator Video</span>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2">
                      <span className="block text-xs font-black text-slate-900">5 Tools</span>
                      <span className="block text-[10px] text-slate-500">Interactive Labs</span>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2">
                      <span className="block text-xs font-black text-slate-900">{isPractitionerTier ? 'Practitioner' : 'Associate'}</span>
                      <span className="block text-[10px] text-slate-500">Tier Credential</span>
                    </div>
                  </div>

                </div>
              ) : (
                /* PAYGATE TICKET SELECTION CARD (Locked behind paygate) */
                <div
                  id="course-ticket-paygate-card"
                  className="rounded-3xl border-2 border-[#1e7637] bg-white p-6 shadow-md space-y-5"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-amber-500 animate-pulse" />
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 font-mono">
                        Course Ticket Paygate
                      </span>
                    </div>
                    <span className="rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold px-2.5 py-0.5 border border-amber-200 flex items-center gap-1">
                      <Lock className="h-2.5 w-2.5" />
                      Payment Required
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-900">
                      Full 5-Day Course Registration
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Includes five half-day modules (Mon–Fri, 09:00–13:00 SAST), lunch each day, the printed workbook and toolkit, digital course access, and the Binpack Certificate of Completion.
                    </p>
                  </div>

                  {earlyBirdActive && (
                    <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3 text-xs font-semibold text-amber-950 leading-snug">
                      {EARLY_BIRD_BANNER_TEXT}
                    </div>
                  )}

                  {/* Ticket Tier Radios */}
                  <div className="space-y-3">
                    {(course.ticketTypes || []).map((tkt) => {
                      const isSelected = selectedTicketId === tkt.id;
                      const tierPrice = isZwlCourse ? getActiveCohortPrice() : tkt.price;

                      return (
                        <div
                          key={tkt.id}
                          onClick={() => setSelectedTicketId(tkt.id)}
                          className={`relative rounded-2xl border-2 p-3.5 transition cursor-pointer ${
                            isSelected
                              ? 'border-[#1e7637] bg-emerald-50/40 shadow-xs ring-1 ring-[#1e7637]/20'
                              : 'border-slate-200 bg-white hover:border-emerald-300'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="space-y-1 min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <input
                                  type="radio"
                                  name="course-ticket-tier"
                                  checked={isSelected}
                                  onChange={() => setSelectedTicketId(tkt.id)}
                                  className="h-4 w-4 text-emerald-700 border-slate-300 focus:ring-emerald-500 cursor-pointer shrink-0"
                                />
                                <span className="text-xs font-black text-slate-900 tracking-tight">
                                  {tkt.name}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-600 leading-snug pl-6">
                                {tkt.description}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="text-sm sm:text-base font-black text-emerald-800 font-mono whitespace-nowrap block">
                                R{tierPrice.toLocaleString()}
                              </span>
                              {earlyBirdActive && (
                                <span className="text-[10px] line-through text-slate-400 font-mono whitespace-nowrap block">
                                  R{COURSE_NORMAL_PRICE.toLocaleString()}
                                </span>
                              )}
                              <span className="text-[9px] text-slate-400 block font-medium">
                                per learner
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Primary Action: Checkout Ticket */}
                  <div className="space-y-2.5 pt-1">
                    <button
                      id="pay-and-unlock-course-btn"
                      onClick={() => selectedTicket && handlePayForTicket(selectedTicket, true)}
                      className="w-full flex items-center justify-center gap-2.5 rounded-2xl bg-[#1e7637] hover:bg-emerald-800 text-white font-bold py-4 px-6 text-sm sm:text-base shadow-sm hover:shadow transition transform active:scale-[0.99]"
                    >
                      <Ticket className="h-5 w-5" />
                      <span>
                        PAY &amp; UNLOCK COURSE — R{activeCoursePrice.toLocaleString()}
                      </span>
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </button>

                    <button
                      id="add-ticket-cart-btn"
                      onClick={() => selectedTicket && handlePayForTicket(selectedTicket, false)}
                      className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 font-semibold py-2.5 px-4 text-xs transition"
                    >
                      <span>Add Ticket Pass to Cart</span>
                    </button>
                  </div>

                  {/* Trust & Guarantee points */}
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1.5 text-[11px] text-slate-600">
                    <div className="flex items-center gap-2 font-medium text-slate-700">
                      <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
                      <span>Instant Course Access Upon Payment</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                      <span>Includes 5 Video Modules, Interactive Labs & Toolkit Downloads</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                      <span>Secure checkout via PayFast (Visa, Mastercard, Instant EFT, SnapScan)</span>
                    </div>
                  </div>

                  {/* Lead Facilitator Spotlight */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 flex items-center gap-3.5">
                    <img
                      src={course.instructor.avatar}
                      alt={course.instructor.name}
                      className="h-12 w-12 rounded-xl object-cover object-[36%_15%] border border-slate-200 shrink-0"
                    />
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-900">{course.instructor.name}</span>
                        <span className="rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.2">
                          Facilitator
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        {course.instructor.role}, {course.instructor.company}
                      </p>
                      <p className="text-[10px] text-emerald-800 font-medium">
                        Developer of the ZWL Equation & Practitioner Framework
                      </p>
                    </div>
                  </div>

                  {/* Pedagogical Breakdown Bar */}
                  <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center">
                    <div className="bg-slate-50 rounded-xl p-2">
                      <span className="block text-xs font-black text-slate-900">90%</span>
                      <span className="block text-[10px] text-slate-500">Facilitator Video</span>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2">
                      <span className="block text-xs font-black text-slate-900">5 Tools</span>
                      <span className="block text-[10px] text-slate-500">Interactive Labs</span>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2">
                      <span className="block text-xs font-black text-slate-900">{isPractitionerTier ? 'Practitioner' : 'Associate'}</span>
                      <span className="block text-[10px] text-slate-500">Tier Credential</span>
                    </div>
                  </div>
                </div>
              )}

              {/* DOWNLOADABLE TOOLKIT VAULT (5 Toolkit Items from the PDFs) */}
              <div className="rounded-3xl border border-slate-200 bg-[#1e7637] p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-[#f2f2f2]" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#f0f0f0]">
                      {isMunicipal
                        ? 'Official ZWL Municipal Toolkit Vault'
                        : isPrivateSector
                        ? 'Official ZWL Private Sector Toolkit Vault'
                        : 'Official ZWL Toolkit Vault'}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#b0b0b6]">5 Take-Home Items</span>
                </div>

                <p className="text-xs text-[#f0f1f6] leading-relaxed">
                  {isMunicipal
                    ? 'Every municipal policy template, reclaimer onboarding SOP, diagnostic checklist, and implementation roadmap is available for immediate download and council application.'
                    : isPrivateSector
                    ? 'Included in print with every in-person Private Sector cohort, and available digitally here for ESG, operations, procurement, and CSI teams applying the templates to their own initiative.'
                    : 'Every template and diagnostic tool referenced in the facilitator lessons is available for immediate download and application to your own municipal, corporate, or consulting projects.'}
                </p>

                <div className="space-y-2.5">
                  {(isMunicipal
                    ? [
                        {
                          id: 'tk-muni-1',
                          title: 'Toolkit Item 1: Guide — Why Municipal Waste Programmes Stall Without People-Centred Design',
                          type: 'PDF Reference Guide',
                          badge: 'PDF GUIDE',
                          badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
                          size: '1.4 MB PDF',
                          filename: 'Toolkit_Item_1_Municipal_Guide.pdf',
                          subtitleColor: '#0d1622'
                        },
                        {
                          id: 'tk-muni-2',
                          title: 'Toolkit Item 2: Municipal Readiness Checklist & Risk Diagnostic',
                          type: 'Scored Diagnostic Tool (Scores 1-5)',
                          badge: 'DIAGNOSTIC EXCEL',
                          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
                          size: '410 KB Excel',
                          filename: 'Toolkit_Item_5_Municipal_Readiness_Checklist.xlsx',
                          subtitleColor: '#191f2f'
                        },
                        {
                          id: 'tk-muni-3',
                          title: 'Toolkit Item 3: Stakeholder Management Policy & Roles Matrix',
                          type: 'Council Governance Framework',
                          badge: 'POLICY MATRIX',
                          badgeColor: 'bg-sky-100 text-sky-800 border-sky-300',
                          size: '430 KB Excel',
                          filename: 'Toolkit_Item_2_Stakeholder_Management_Policy_Template.xlsx',
                          subtitleColor: '#0d0d11'
                        },
                        {
                          id: 'tk-muni-4',
                          title: 'Toolkit Item 4: SOP Template — Co-operative & Community Partner Onboarding',
                          type: 'Standard Operating Procedure (SOP)',
                          badge: 'SOP MANUAL',
                          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
                          size: '220 KB Text/Doc',
                          filename: 'Toolkit_Item_3_Cooperative_Onboarding_SOP.txt',
                          subtitleColor: '#121415'
                        },
                        {
                          id: 'tk-muni-5',
                          title: 'Toolkit Item 5: 4-Phase Municipal Implementation Roadmap Template',
                          type: 'Gantt Milestone Matrix',
                          badge: 'ROADMAP EXCEL',
                          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
                          size: '440 KB Excel',
                          filename: 'Toolkit_Item_4_4_Phase_Implementation_Roadmap.xlsx',
                          subtitleColor: '#121214'
                        }
                      ]
                    : isPrivateSector
                    ? [
                        {
                          id: 'tk-priv-1',
                          title: 'Toolkit Item 1: Guide — People-Centred Corporate Waste & EPR Transformation',
                          type: 'PDF Reference Guide',
                          badge: 'PDF GUIDE',
                          badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
                          size: '1.3 MB PDF',
                          filename: 'Toolkit_Item_1_The_Guide.pdf',
                          subtitleColor: '#0d1622'
                        },
                        {
                          id: 'tk-priv-2',
                          title: 'Toolkit Item 2: Corporate Transformation Risk Diagnostic',
                          type: 'Scored Diagnostic Tool (Scores 1-5)',
                          badge: 'DIAGNOSTIC EXCEL',
                          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
                          size: '390 KB Excel',
                          filename: 'Toolkit_Item_2_Personal_Readiness_Diagnostic.xlsx',
                          subtitleColor: '#191f2f'
                        },
                        {
                          id: 'tk-priv-3',
                          title: 'Toolkit Item 3: Value-Chain Stakeholder & Empathy Mapping Template',
                          type: 'Employees, Contractors, Suppliers & Recyclers Matrix',
                          badge: 'EMPATHY MATRIX',
                          badgeColor: 'bg-pink-100 text-pink-800 border-pink-300',
                          size: '430 KB Excel',
                          filename: 'Toolkit_Item_3_Stakeholder_Empathy_Mapping_Template.xlsx',
                          subtitleColor: '#0d0d11'
                        },
                        {
                          id: 'tk-priv-4',
                          title: 'Toolkit Item 4: Policy, SOP & Recycler Onboarding Template',
                          type: 'Standard Operating Procedure & Accountability Matrix',
                          badge: 'SOP & POLICY',
                          badgeColor: 'bg-sky-100 text-sky-800 border-sky-300',
                          size: '450 KB Excel',
                          filename: 'Toolkit_Item_4_4_Phase_Project_Roadmap_Template.xlsx',
                          subtitleColor: '#121415'
                        },
                        {
                          id: 'tk-priv-5',
                          title: 'Toolkit Item 5: 4-Phase Corporate Pilot & Implementation Roadmap',
                          type: 'Phased Rollout & ESG Feedback Loop Plan',
                          badge: 'ROADMAP & RUBRIC',
                          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
                          size: '210 KB PDF',
                          filename: 'Toolkit_Item_5_Associate_Tier_Certification_Prep_Checklist.pdf',
                          subtitleColor: '#121214'
                        }
                      ]
                    : [
                        {
                          id: 'tk-1',
                          title: 'Toolkit Item 1: Guide — Why Transformation Efforts Fail',
                          type: 'PDF Reference Guide',
                          badge: 'PDF GUIDE',
                          badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
                          size: '1.2 MB PDF',
                          filename: 'Toolkit_Item_1_The_Guide.pdf',
                          subtitleColor: '#0d1622'
                        },
                        {
                          id: 'tk-2',
                          title: 'Toolkit Item 2: Personal Readiness Diagnostic',
                          type: 'Scored Diagnostic Tool (Scores 1-5)',
                          badge: 'DIAGNOSTIC EXCEL',
                          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
                          size: '380 KB Excel',
                          filename: 'Toolkit_Item_2_Personal_Readiness_Diagnostic.xlsx',
                          subtitleColor: '#191f2f'
                        },
                        {
                          id: 'tk-3',
                          title: 'Toolkit Item 3: Stakeholder & Empathy Mapping Template',
                          type: '4-Quadrant Stakeholder Matrix',
                          badge: 'EMPATHY MATRIX',
                          badgeColor: 'bg-pink-100 text-pink-800 border-pink-300',
                          size: '420 KB Excel',
                          filename: 'Toolkit_Item_3_Stakeholder_Empathy_Mapping_Template.xlsx',
                          subtitleColor: '#0d0d11'
                        },
                        {
                          id: 'tk-4',
                          title: 'Toolkit Item 4: 4-Phase Project Roadmap Template',
                          type: 'Sequenced Implementation Roadmap',
                          badge: 'ROADMAP EXCEL',
                          badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
                          size: '480 KB Excel',
                          filename: 'Toolkit_Item_4_4_Phase_Project_Roadmap_Template.xlsx',
                          subtitleColor: '#121415'
                        },
                        {
                          id: 'tk-5',
                          title: 'Toolkit Item 5: Associate Tier Certification Prep Checklist',
                          type: 'Evaluation Rubric & Submission Guide',
                          badge: 'CERT RUBRIC',
                          badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
                          size: '190 KB PDF',
                          filename: 'Toolkit_Item_5_Associate_Tier_Certification_Prep_Checklist.pdf',
                          subtitleColor: '#121214'
                        }
                      ]
                  ).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 hover:border-slate-300 hover:shadow-2xs transition group"
                    >
                      <div className="space-y-1 pr-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${item.badgeColor}`}>
                            {item.badge}
                          </span>
                          <span className="text-xs font-bold text-slate-900 group-hover:text-emerald-800 transition block line-clamp-1">
                            {item.title}
                          </span>
                        </div>
                        <span className="text-[10px] block" style={{ color: item.subtitleColor }}>
                          {item.type} • {item.size}
                        </span>
                      </div>
                      <button
                        onClick={() => handleDownloadToolkitItem(item.title, item.filename)}
                        className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition shrink-0 shadow-2xs ${
                          enrolled
                            ? 'bg-slate-50 border-slate-200 text-slate-700 hover:text-emerald-700 hover:border-emerald-300 hover:bg-white'
                            : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
                        }`}
                      >
                        {enrolled ? <Download className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                        <span>{enrolled ? 'Download' : hasProfile ? 'Enrol' : 'Locked'}</span>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 pt-3 text-[11px] text-[#c1c1c2] leading-relaxed">
                  <strong className="text-[#d1d0d0]">Certification Note:</strong> Submitting deliverables based on these 5 toolkit items completes 
                  your portfolio for {isPractitionerTier ? 'Practitioner tier' : 'Associate tier'} certification in the ZWL programme pathway.
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Main Content Area: What You'll Gain, 5 Modules Curriculum, Instructor & Accreditation */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">

          {/* WHAT YOU'LL LEARN / LEARNING OUTCOMES */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800">
                Core Competencies & Capabilities
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
                WHAT YOU'LL GAIN FROM THE PROGRAMME
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Practical, audit-tested capabilities designed for waste practitioners, sustainability leads, and municipal managers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {course.learningOutcomes?.map((outcome, idx) => {
                const checkStyles = [
                  'bg-sky-100 text-[#009fe3] border-sky-300',
                  'bg-pink-100 text-[#e01479] border-pink-300',
                  'bg-amber-100 text-[#f37021] border-amber-300',
                  'bg-emerald-100 text-[#229938] border-emerald-300',
                  'bg-purple-100 text-[#7c3aed] border-purple-300'
                ];
                const checkStyle = checkStyles[idx % checkStyles.length];

                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs transition hover:border-slate-300"
                  >
                    <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border ${checkStyle} font-bold text-xs mt-0.5 shadow-2xs`}>
                      ✓
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      {outcome}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* UPCOMING 2027 IN-PERSON COHORTS */}
          {course.upcomingCohorts && course.upcomingCohorts.length > 0 && (() => {
            const openCohorts = course.upcomingCohorts.filter((c) =>
              isCohortUpcoming(c.endIsoDate, c.isoDate)
            );
            if (openCohorts.length === 0) return null;

            return (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800">
                      2027 Johannesburg Training Schedule
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
                      UPCOMING COHORTS FOR {course.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Monday to Friday, 09:00 – 13:00 SAST, lunch included • Venue: {course.venue || 'Johannesburg (venue to be confirmed)'} • Capped at 25 seats per cohort
                    </p>
                    {earlyBirdActive && (
                      <p className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5 inline-block mt-2">
                        {EARLY_BIRD_BANNER_TEXT}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {openCohorts.map((cohort) => {
                    const bookedForCohort = tickets
                      .filter((t) => t.eventId === cohort.eventId && t.status !== 'CANCELLED')
                      .reduce((sum, t) => sum + (t.quantity || 1), 0);
                    const seatsLeft = Math.max(0, 25 - bookedForCohort);

                    return (
                      <div
                        key={cohort.eventId}
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between gap-4 hover:border-emerald-300 transition"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-900">
                              Cohort {cohort.cohortNumber} of 14
                            </span>
                            <span
                              className={`text-[11px] font-bold ${
                                seatsLeft === 0 ? 'text-rose-700' : 'text-emerald-800'
                              }`}
                            >
                              {seatsLeft === 0 ? 'Cohort Full' : `${seatsLeft} of 25 spots left`}
                            </span>
                          </div>

                          <div className="flex items-start gap-2 text-sm font-black text-slate-900">
                            <Calendar className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                            <span>{cohort.dates}</span>
                          </div>

                          <div className="space-y-1 text-[11px] text-slate-600">
                            <div className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                              <span>Mon–Fri, 09:00 – 13:00 SAST, lunch included</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                              <span>{course.venue || 'Johannesburg (venue to be confirmed)'}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={seatsLeft === 0}
                          onClick={() => {
                            requireAuthForAction(() => {
                              setSelectedEventId(cohort.eventId);
                              setActiveView('event-detail');
                            }, `Sign in or create a profile to book a seat in Cohort ${cohort.cohortNumber} (${cohort.dates}).`);
                          }}
                          className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                            seatsLeft === 0
                              ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                              : 'bg-[#1e7637] text-white hover:bg-emerald-800 shadow-2xs'
                          }`}
                        >
                          <span>{seatsLeft === 0 ? 'Cohort Full' : 'Select Cohort'}</span>
                          {seatsLeft > 0 && <ArrowRight className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* COURSE CURRICULUM: THE 5 HALF-DAY MODULES */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800">
                  Instructional Blueprint
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
                  THE 5-MODULE FACILITATOR CURRICULUM
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  5 half-day modules • 17.5 instructional hours • 90% facilitator talk-throughs • Interactive labs & quizzes
                </p>
              </div>

              <button
                onClick={() => {
                  const allExpanded = Object.keys(expandedModules).length === (course.modules?.length || 0);
                  if (allExpanded) {
                    setExpandedModules({});
                  } else {
                    const newExp: Record<string, boolean> = {};
                    course.modules?.forEach((m) => (newExp[m.id] = true));
                    setExpandedModules(newExp);
                  }
                }}
                className="text-xs font-semibold text-emerald-700 hover:underline shrink-0"
              >
                Expand / Collapse All Modules
              </button>
            </div>

            {/* Modules Accordion List */}
            <div className="space-y-4">
              {(course.modules || []).map((mod, modIdx) => {
                const isExpanded = !!expandedModules[mod.id];
                const phaseKey = (mod.phase || '').toUpperCase();
                const phaseStyles: Record<string, { badge: string; num: string }> = {
                  UNDERSTAND: {
                    badge: 'bg-sky-100 text-sky-950 border-sky-300',
                    num: 'bg-sky-50 text-sky-900 border-sky-300'
                  },
                  EMPATHISE: {
                    badge: 'bg-pink-100 text-pink-950 border-pink-300',
                    num: 'bg-pink-50 text-pink-900 border-pink-300'
                  },
                  DESIGN: {
                    badge: 'bg-amber-100 text-amber-950 border-amber-300',
                    num: 'bg-amber-50 text-amber-900 border-amber-300'
                  },
                  REDESIGN: {
                    badge: 'bg-orange-100 text-orange-950 border-orange-300',
                    num: 'bg-orange-50 text-orange-900 border-orange-300'
                  },
                  MOBILISE: {
                    badge: 'bg-emerald-100 text-emerald-950 border-emerald-300',
                    num: 'bg-emerald-50 text-emerald-900 border-emerald-300'
                  },
                  IMPLEMENT: {
                    badge: 'bg-emerald-100 text-emerald-950 border-emerald-300',
                    num: 'bg-emerald-50 text-emerald-900 border-emerald-300'
                  }
                };
                const style = phaseStyles[phaseKey] || {
                  badge: 'bg-purple-100 text-purple-950 border-purple-300',
                  num: 'bg-purple-50 text-purple-900 border-purple-300'
                };

                return (
                  <div
                    key={mod.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition shadow-xs"
                  >
                    {/* Module Accordion Header */}
                    <button
                      onClick={() => toggleModule(mod.id)}
                      className="flex w-full items-center justify-between p-5 sm:p-6 text-left hover:bg-slate-50 transition border-b border-transparent data-[expanded=true]:border-slate-100"
                      data-expanded={isExpanded}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.num} font-mono font-bold text-sm shrink-0 border shadow-2xs`}>
                          {`0${modIdx + 1}`.slice(-2)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`rounded ${style.badge} text-[10px] font-mono font-bold px-2 py-0.5 border shadow-2xs`}>
                              PHASE: {mod.phase || 'UNDERSTAND'}
                            </span>
                            <span className="text-xs font-bold text-slate-500 font-mono">
                              {mod.durationLabel || `${mod.durationHours} Hours`}
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                            {mod.title}
                          </h3>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                            {mod.focus || mod.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 text-xs">
                        <span className="text-slate-500 hidden sm:inline font-mono">
                          {mod.lessons?.length || 0} items
                        </span>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </div>
                      </div>
                    </button>

                    {/* Module Expanded Details & Lesson List */}
                    {isExpanded && (
                      <div className="p-5 sm:p-6 bg-slate-50/50 space-y-5 border-t border-slate-100">
                        {!hasProfile ? (
                          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                            <div className="flex items-start gap-2.5">
                              <Lock className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                              <div>
                                <p className="font-bold text-slate-900">Sign in to preview module activities and lesson structure</p>
                                <p className="text-[11px] text-slate-600 mt-0.5">
                                  Detailed module outlines, interactive labs, and toolkit downloads are restricted to signed-in and enrolled learners.
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => openAuthModal('signin', 'Sign in to view module details and enrol in this programme.')}
                              className="rounded-lg bg-[#1e7637] hover:bg-emerald-800 px-3.5 py-2 text-[11px] font-bold text-white shrink-0 transition"
                            >
                              Log In / Register
                            </button>
                          </div>
                        ) : (
                          <>
                        {/* Module Interactive Tool & Assessment Deliverable Callout */}
                        {(mod.interactiveActivity || mod.moduleAssessment) && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            {mod.interactiveActivity && (
                              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-1">
                                <span className="font-mono text-[10px] font-bold text-emerald-900 uppercase block">
                                  Module Interactive Activity & Tool
                                </span>
                                <p className="font-bold text-slate-900 text-xs">
                                  {mod.interactiveActivity.tool}
                                </p>
                                <p className="text-[11px] text-slate-600 leading-relaxed">
                                  {mod.interactiveActivity.task}
                                </p>
                              </div>
                            )}

                            {mod.moduleAssessment && (
                              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-1">
                                <span className="font-mono text-[10px] font-bold text-amber-900 uppercase block">
                                  {isPractitionerTier ? 'Practitioner Tier' : 'Associate Tier'} Deliverable & Rubric
                                </span>
                                <p className="font-bold text-slate-900 text-xs">
                                  {mod.moduleAssessment.deliverable}
                                </p>
                                <p className="text-[11px] text-slate-600 leading-relaxed">
                                  Criteria: {mod.moduleAssessment.criteria}
                                </p>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Lessons List inside this Module */}
                        <div className="space-y-2">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
                            Lessons, Activities & Knowledge Check
                          </span>

                          <div className="space-y-2">
                            {mod.lessons.map((lesson, lesIdx) => {
                              const isCompleted = progress.completedLessonIds?.includes(lesson.id);
                              const isVideo = lesson.type === 'video';
                              const isQuiz = lesson.type === 'quiz';
                              const isExercise = lesson.type === 'exercise';
                              const isReading = lesson.type === 'reading' || (!isVideo && !isQuiz && !isExercise);

                              return (
                                <div
                                  key={lesson.id}
                                  onClick={() => handleOpenLesson(lesson.id)}
                                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 hover:border-emerald-400 hover:bg-emerald-50/20 transition cursor-pointer group shadow-2xs"
                                >
                                  <div className="flex items-center gap-3.5 pr-4">
                                    <div
                                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-bold text-xs ${
                                        isCompleted
                                          ? 'bg-emerald-700 text-white'
                                          : isReading
                                          ? 'bg-emerald-50 text-emerald-800 group-hover:bg-emerald-100'
                                          : isQuiz
                                          ? 'bg-amber-100 text-amber-900'
                                          : 'bg-teal-100 text-teal-900'
                                      }`}
                                    >
                                      {isCompleted ? (
                                        <Check className="h-4 w-4" />
                                      ) : isReading ? (
                                        <BookOpen className="h-4 w-4" />
                                      ) : isQuiz ? (
                                        <Award className="h-4 w-4" />
                                      ) : (
                                        <Wrench className="h-4 w-4" />
                                      )}
                                    </div>

                                    <div className="space-y-1">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition">
                                          {lesson.title}
                                        </span>
                                        {isReading && (
                                          <span className="rounded bg-emerald-50 text-emerald-800 border border-emerald-200 text-[9px] font-bold px-2 py-0.2">
                                            COURSE GUIDE & TALK-THROUGH
                                          </span>
                                        )}
                                        {isQuiz && (
                                          <span className="rounded bg-amber-50 text-amber-800 border border-amber-200 text-[9px] font-bold px-2 py-0.2">
                                            KNOWLEDGE CHECK QUIZ
                                          </span>
                                        )}
                                        {isExercise && (
                                          <span className="rounded bg-teal-50 text-teal-800 border border-teal-200 text-[9px] font-bold px-2 py-0.2">
                                            PRACTICAL TOOLKIT ACTIVITY
                                          </span>
                                        )}
                                      </div>

                                      {lesson.summaryText && (
                                        <p className="text-[11px] text-slate-600 line-clamp-1">
                                          {lesson.summaryText}
                                        </p>
                                      )}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-3 shrink-0">
                                    <span className="text-xs font-mono text-slate-500 hidden sm:inline">
                                      {lesson.durationMinutes} min
                                    </span>
                                    {enrolled ? (
                                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 group-hover:translate-x-0.5 transition">
                                        <span>{isQuiz ? 'Take Quiz' : 'Start'}</span>
                                        <ArrowRight className="h-3.5 w-3.5" />
                                      </span>
                                    ) : (
                                      <span className="flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200/80 rounded-lg px-2.5 py-1 group-hover:bg-amber-100 transition">
                                        <Lock className="h-3 w-3 text-amber-700" />
                                        <span>Locked (Ticket)</span>
                                      </span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                          </>
                        )}

                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* INSTRUCTOR / FACILITATOR DOSSIER */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6 shadow-xs">
            <div className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-emerald-700" />
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                MEET YOUR LEAD FACILITATOR
              </h2>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-start">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="h-28 w-28 rounded-2xl object-cover object-[36%_15%] border-2 border-emerald-600/20 shrink-0"
              />
              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{course.instructor.name}</h3>
                  <p className="text-xs text-emerald-800 font-semibold">
                    {course.instructor.role}, {course.instructor.company}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-3xl">
                  {course.instructor.bio}
                </p>
                <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600 pt-1">
                  <span>• Southern African Circular Economy Lead</span>
                </div>
              </div>
            </div>
          </div>

          {/* CERTIFICATION ROADMAP */}
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50/40 p-6 sm:p-10 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900">
                Practical Circular Development
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
                {isPractitionerTier ? 'PRACTITIONER TIER' : 'ASSOCIATE TIER'} CERTIFICATION PATHWAY
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                How to complete and submit your portfolio for your Certificate of Completion in the Zero Waste To Landfill pathway.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div className="bg-white rounded-xl p-4 border border-emerald-200 space-y-1.5 shadow-2xs">
                <span className="font-mono text-[10px] font-bold text-emerald-800">STEP 1</span>
                <h4 className="font-bold text-slate-900">Complete Facilitator Sessions</h4>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  Watch 90% facilitator video walk-throughs across all 5 modules and internalize the ZWL Equation.
                </p>
              </div>

              <div className="bg-white rounded-xl p-4 border border-emerald-200 space-y-1.5 shadow-2xs">
                <span className="font-mono text-[10px] font-bold text-emerald-800">STEP 2</span>
                <h4 className="font-bold text-slate-900">Submit 5 Module Deliverables</h4>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  Apply the 5 take-home toolkit items to your actual project (Diagnostic, Empathy Map, SOP, 1-Page Case, Roadmap).
                </p>
              </div>

              <div className="bg-white rounded-xl p-4 border border-emerald-200 space-y-1.5 shadow-2xs">
                <span className="font-mono text-[10px] font-bold text-emerald-800">STEP 3</span>
                <h4 className="font-bold text-slate-900">Capstone Review & Certificate</h4>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  Submit your integrated Capstone Transformation Plan for evaluation to earn your Certificate of Completion.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-emerald-200 pt-4 text-xs">
              <p className="text-slate-700">
                Questions about the programme? Contact Binpack Academy at{' '}
                <strong className="font-mono text-emerald-900">info@binpack.co.za</strong>
              </p>
              <button
                onClick={() => handleOpenLesson(firstLessonId)}
                className="rounded-xl bg-emerald-700 text-white font-bold px-5 py-2.5 hover:bg-emerald-800 transition shrink-0 shadow-2xs"
              >
                Enter Classroom Now
              </button>
            </div>
          </div>

          {/* LEARNER REVIEWS */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-2">
            <h2 className="text-lg font-black text-slate-900 tracking-tight">LEARNER REVIEWS</h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Learner reviews will appear here after our first cohort in 2027.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};
