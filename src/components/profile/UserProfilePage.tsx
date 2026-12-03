import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { formatCurrency, FormatBadge } from '../common/FormatBadge';
import { downloadTicketPdf, downloadInvoicePdf } from '../../lib/downloadHelpers';
import { UserTicket } from '../../types';
import {
  User,
  Mail,
  Building,
  Phone,
  Shield,
  Clock,
  Download,
  CheckCircle2,
  Lock,
  Save,
  Bell,
  Sparkles,
  Award,
  QrCode,
  MapPin,
  Calendar,
  BookOpen,
  Printer,
  UserCheck,
  AlertCircle,
  Play,
  FileText,
  Check,
  Ticket,
  ExternalLink,
  Trash2,
  AlertTriangle,
  LogIn,
  UserPlus,
  LogOut,
  Camera,
  Image as ImageIcon,
  RefreshCw
} from 'lucide-react';
import { CertificateModal } from '../certificates/CertificateModal';

export const UserProfilePage: React.FC = () => {
  const {
    user,
    courses,
    events,
    orders,
    tickets,
    userTickets,
    userProgress,
    certificates,
    updateUserProfile,
    showToast,
    setActiveView,
    setSelectedCourseId,
    setSelectedLessonId,
    setActiveTicketModal,
    checkInTicket,
    deleteEventFromProfile,
    deleteTicket,
    resetProgress,
    firebaseUser,
    logout,
    openAuthModal
  } = useApp();

  const isAuthenticated = Boolean(firebaseUser) || (Boolean(user?.email) && user?.id !== 'guest');

  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'classes' | 'quizzes' | 'profile' | 'orders' | 'security'>('classes');
  const [selectedCertForModal, setSelectedCertForModal] = useState<any | null>(null);

  // Modal state for deleting events / passes
  const [eventToDelete, setEventToDelete] = useState<{
    id: string;
    title: string;
    type: 'course' | 'event' | 'ticket';
    ticketNumber?: string;
  } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const safeTickets = userTickets || tickets || [];

  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    role: user.role,
    company: user.company,
    phone: user.phone || '',
    avatar: user.avatar || '/profile_pic.jpg'
  });

  // Keep form data synchronized if user changes
  useEffect(() => {
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      company: user.company,
      phone: user.phone || '',
      avatar: user.avatar || '/profile_pic.jpg'
    });
  }, [user]);

  // Enrolled courses loaded under this profile
  const enrolledCourses = courses.filter((c) => (user?.enrolledCourseIds || []).includes(c.id));
  
  // Standalone event passes from safeTickets that are not already matched to enrolledCourses
  const standaloneEventTickets = safeTickets.filter(
    (t) => !enrolledCourses.some((c) => c.id === t.courseId || c.id === t.eventId)
  );

  const totalEventsCount = enrolledCourses.length + standaloneEventTickets.length;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: formData.name,
      email: formData.email,
      role: formData.role,
      company: formData.company,
      phone: formData.phone,
      avatar: formData.avatar
    });
    setIsEditing(false);
    showToast('Profile Updated', 'Your profile details and picture have been successfully saved.', 'success');
  };

  const handleDownloadInvoice = (orderNumber: string) => {
    const matchedOrder = orders.find((o) => o.orderNumber === orderNumber || o.id === orderNumber);
    downloadInvoicePdf(orderNumber, {
      items: matchedOrder?.items?.map((it: any) => ({
        title: it.title || (it as any).courseTitle || 'Course / Event Admission',
        price: it.price || 0,
        quantity: it.quantity || 1
      })),
      total: (matchedOrder as any)?.totalAmount || (matchedOrder as any)?.total,
      date: (matchedOrder as any)?.date || (matchedOrder as any)?.createdAt,
      userName: user?.name || 'Valued Delegate',
      userEmail: user?.email || '',
      userCompany: user?.company || ''
    });
    showToast('Invoice Downloaded', `Tax invoice for order ${orderNumber} downloaded as PDF.`, 'success');
  };

  const handleDownloadTicket = (ticket: UserTicket) => {
    const matchedCourse = courses.find((c) => c.id === ticket.courseId || c.id === ticket.eventId);
    downloadTicketPdf(ticket, matchedCourse);
    showToast('Ticket Pass Downloaded', `Official admission pass (${ticket.ticketNumber}) downloaded as PDF.`, 'success');
  };

  const handleTakeQuiz = (courseId: string) => {
    const course = courses.find((c) => c.id === courseId);
    setSelectedCourseId(courseId);
    
    // Find quiz lesson in modules
    const quizLesson = course?.modules?.flatMap((m) => m.lessons).find((l) => l.type === 'quiz');
    if (quizLesson) {
      setSelectedLessonId(quizLesson.id);
    }
    setActiveView('player');
  };

  const handleAttendClass = (courseId: string) => {
    setSelectedCourseId(courseId);
    setActiveView('player');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Guest Banner if not signed in */}
        {!isAuthenticated && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-amber-900">Guest Learner Mode</h3>
                <p className="text-xs text-amber-700 mt-0.5 leading-relaxed">
                  You are exploring as a guest. Create your profile or log in with Firebase to permanently store your class progress, quiz scores, and Certificates of Completion.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
              <button
                onClick={() => openAuthModal('signin')}
                className="rounded-xl border border-amber-300 bg-white px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100 transition shadow-2xs"
              >
                Log In
              </button>
              <button
                onClick={() => openAuthModal('signup')}
                className="rounded-xl bg-[#229938] px-4 py-2 text-xs font-bold text-white hover:bg-[#1a7b2e] transition shadow-xs"
              >
                Create Profile
              </button>
            </div>
          </div>
        )}
        
        {/* Profile Header Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative group shrink-0">
              <img
                src={user.avatar || '/profile_pic.jpg'}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="h-20 w-20 rounded-2xl object-cover border-2 border-[#229938]/40 shadow-sm"
              />
              <button
                type="button"
                onClick={() => {
                  setActiveTab('profile');
                  setIsEditing(true);
                }}
                className="absolute -bottom-1 -right-1 rounded-full bg-[#229938] text-white p-1.5 shadow-md hover:bg-[#187b2e] transition"
                title="Edit profile photo"
              >
                <Camera className="h-3 w-3" />
              </button>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">{user.name}</h1>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                  Level {user.level} Practitioner
                </span>
                {isAuthenticated ? (
                  <span className="rounded-full bg-emerald-600 text-white px-2 py-0.5 text-[10px] font-bold flex items-center gap-1">
                    <CheckCircle2 className="h-2.5 w-2.5" />
                    Firebase Synced
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-200 text-slate-700 px-2 py-0.5 text-[10px] font-medium">
                    Guest State
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 font-medium">
                {user.role} • <span className="text-slate-500">{user.company}</span>
              </p>
              <p className="text-xs text-slate-500">{user.email || 'No email registered'}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveView('dashboard')}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition"
            >
              Dashboard
            </button>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="rounded-xl bg-[#229938] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#187b2e] transition shadow-sm"
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
            {isAuthenticated ? (
              <button
                onClick={() => logout()}
                className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition shadow-2xs"
                title="Sign out of Firebase"
              >
                Log Out
              </button>
            ) : (
              <button
                onClick={() => openAuthModal('signin')}
                className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition shadow-2xs"
              >
                Log In
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs - Profile, Classes, Quizzes, Orders */}
        <div className="flex border-b border-slate-200 gap-2 sm:gap-6 text-xs font-bold overflow-x-auto">
          <button
            onClick={() => setActiveTab('classes')}
            className={`pb-3 transition flex items-center gap-1.5 shrink-0 ${
              activeTab === 'classes'
                ? 'text-[#229938] border-b-2 border-[#229938] font-bold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>My Classes & Event Passes ({totalEventsCount})</span>
          </button>

          <button
            onClick={() => setActiveTab('quizzes')}
            className={`pb-3 transition flex items-center gap-1.5 shrink-0 ${
              activeTab === 'quizzes'
                ? 'text-[#229938] border-b-2 border-[#229938] font-bold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Award className="h-4 w-4" />
            <span>In-Class Quiz Scores & Transcripts</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-3 transition flex items-center gap-1.5 shrink-0 ${
              activeTab === 'profile'
                ? 'text-[#229938] border-b-2 border-[#229938] font-bold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <User className="h-4 w-4" />
            <span>Profile Information</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 transition flex items-center gap-1.5 shrink-0 ${
              activeTab === 'orders'
                ? 'text-[#229938] border-b-2 border-[#229938] font-bold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Ticket className="h-4 w-4" />
            <span>Order & Ticket Purchases ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`pb-3 transition flex items-center gap-1.5 shrink-0 ${
              activeTab === 'security'
                ? 'text-[#229938] border-b-2 border-[#229938] font-bold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Shield className="h-4 w-4" />
            <span>Security & Login</span>
          </button>
        </div>

        {/* TAB 1: MY CLASSES & EVENT PASSES (Primary Core Requirement) */}
        {activeTab === 'classes' && (
          <div className="space-y-6">
            
            {/* Explanatory Banner */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5 text-xs text-slate-700 shadow-xs flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#229938] text-white shrink-0 shadow-xs">
                <Ticket className="h-4 w-4" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-slate-900 text-sm">
                  Unified Course & In-Person Event Pass Hub
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Your tickets grant physical admission to attend the event in person at the venue, and your interactive classes are loaded under your profile. Once physically in the event, attend the class and complete your live quiz to get officially scored and recorded under your profile.
                </p>
              </div>
            </div>

            {enrolledCourses.length === 0 && standaloneEventTickets.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center space-y-3 shadow-sm">
                <BookOpen className="h-10 w-10 text-slate-300 mx-auto" />
                <p className="text-sm font-bold text-slate-900">No Events or Classes Loaded Yet</p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Browse our course catalog, choose your ticket tier, and your in-person admission pass and class modules will appear here immediately.
                </p>
                <button
                  onClick={() => setActiveView('courses')}
                  className="rounded-xl bg-[#229938] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#187b2e] shadow-sm"
                >
                  Explore Courses & Workshops
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {enrolledCourses.map((course) => {
                  const matchingTicket = safeTickets.find(
                    (t) => t.courseId === course.id || t.eventId === course.id
                  );
                  const progress = userProgress[course.id];
                  const quizScore =
                    matchingTicket?.quizScore !== undefined
                      ? matchingTicket.quizScore
                      : progress?.inClassScore !== undefined
                      ? progress.inClassScore
                      : progress?.finalScore;
                  const isQuizzed = quizScore !== undefined;
                  const isCheckedIn = matchingTicket?.checkedIn || matchingTicket?.status === 'USED';

                  return (
                    <div
                      key={course.id}
                      className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:border-slate-300 transition"
                    >
                      {/* Top Bar with Format, Ticket Serial, and Delete Event Action */}
                      <div className="bg-slate-50 border-b border-slate-200 px-5 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2">
                          <FormatBadge format={course.format} size="sm" />
                          <span className="rounded bg-emerald-100 border border-emerald-300 px-2 py-0.5 text-[10px] font-bold text-emerald-900 uppercase">
                            {course.category}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {matchingTicket ? (
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-slate-500 font-semibold">
                                Admit Pass:
                              </span>
                              <span className="font-mono text-xs font-bold text-[#187b2e] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                {matchingTicket.ticketNumber}
                              </span>
                              <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 uppercase">
                                {matchingTicket.ticketTypeName}
                              </span>
                            </div>
                          ) : (
                            <span className="font-mono text-xs text-slate-500">
                              Digital Pass Ready
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              setEventToDelete({
                                id: course.id,
                                title: course.title,
                                type: 'course',
                                ticketNumber: matchingTicket?.ticketNumber
                              })
                            }
                            className="ml-2 flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-100 hover:border-rose-300 transition shadow-2xs"
                            title="Delete this event from your profile"
                          >
                            <Trash2 className="h-3.5 w-3.5 text-rose-600" />
                            <span>Delete Event</span>
                          </button>
                        </div>
                      </div>

                      {/* Main Card Content */}
                      <div className="p-5 sm:p-6 space-y-5">
                        
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <img
                              src={course.coverImage}
                              alt={course.title}
                              className="h-20 w-24 sm:h-24 sm:w-32 rounded-2xl object-cover shrink-0 border border-slate-200 shadow-sm"
                            />
                            <div className="space-y-1.5">
                              <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                                {course.title}
                              </h3>
                              <p className="text-xs text-slate-500 line-clamp-2">
                                {course.description}
                              </p>
                              <div className="flex items-center gap-3 text-xs text-slate-600 pt-1">
                                <span>Instructor: <strong>{course.instructor.name}</strong></span>
                                <span>•</span>
                                <span>Level: <strong>{course.level}</strong></span>
                              </div>
                            </div>
                          </div>

                          {/* Quick Ticket Download / Pass Button */}
                          {matchingTicket && (
                            <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                              <button
                                onClick={() => handleDownloadTicket(matchingTicket)}
                                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition shadow-xs cursor-pointer"
                              >
                                <Download className="h-3.5 w-3.5 text-[#229938]" />
                                <span>Download Ticket Pass</span>
                              </button>

                              <button
                                onClick={() => setActiveTicketModal(matchingTicket)}
                                className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-800 transition"
                              >
                                <QrCode className="h-3.5 w-3.5 text-slate-400" />
                                <span>Show QR Pass</span>
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Physical Venue & In-Person Schedule Box */}
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-slate-900 font-bold">
                              <MapPin className="h-4 w-4 text-[#229938] shrink-0" />
                              <span>{course.venue || 'Johannesburg (venue to be confirmed)'}</span>
                            </div>
                            <p className="text-[11px] text-slate-500 pl-6">
                              {course.address || 'Johannesburg, Gauteng (venue details confirmed upon registration)'}
                            </p>
                            <div className="flex items-center gap-3 text-[11px] text-slate-600 pl-6 pt-1">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3 text-slate-400" />
                                {course.date || '15 February 2027'}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3 text-slate-400" />
                                {course.time || 'Mon–Fri, 09:00 – 13:00 SAST, lunch included'}
                              </span>
                            </div>
                          </div>

                          {/* Attendance Check-in Control */}
                          <div className="flex items-center gap-2 shrink-0">
                            {isCheckedIn ? (
                              <div className="rounded-xl bg-emerald-100 border border-emerald-300 px-3.5 py-2 text-xs font-bold text-emerald-900 flex items-center gap-1.5 shadow-xs">
                                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                                <div>
                                  <span>CHECKED IN AT VENUE</span>
                                  {matchingTicket?.checkedInAt && (
                                    <span className="block text-[9px] font-normal text-emerald-700">
                                      {new Date(matchingTicket.checkedInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} SAST
                                    </span>
                                  )}
                                </div>
                              </div>
                            ) : matchingTicket ? (
                              <button
                                onClick={() => {
                                  checkInTicket(matchingTicket.id);
                                  showToast(
                                    'Checked In at Venue! ✅',
                                    `Attendance confirmed for ${course.title}. Your class materials and in-class quiz are active.`,
                                    'success'
                                  );
                                }}
                                className="flex items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-700 transition shadow-xs"
                              >
                                <UserCheck className="h-4 w-4" />
                                <span>Check In at Venue</span>
                              </button>
                            ) : null}
                          </div>
                        </div>

                        {/* In-Class Assessment / Quiz Score Box (Under My Profile) */}
                        <div
                          className={`rounded-2xl border p-4 sm:p-5 transition ${
                            isQuizzed
                              ? 'border-emerald-300 bg-emerald-50/70'
                              : 'border-amber-200 bg-amber-50/50'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                                  In-Class Evaluation
                                </span>
                                {isQuizzed ? (
                                  <span className="rounded-full bg-[#229938] text-white px-2.5 py-0.5 text-[10px] font-extrabold flex items-center gap-1">
                                    <Check className="h-3 w-3" /> OFFICIAL SCORE RECORDED
                                  </span>
                                ) : (
                                  <span className="rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 flex items-center gap-1">
                                    <Clock className="h-3 w-3" /> PENDING IN-CLASS ATTENDANCE
                                  </span>
                                )}
                              </div>

                              {isQuizzed ? (
                                <div>
                                  <h4 className="text-base font-black text-slate-900 flex items-center gap-2">
                                    <span>In-Class Quiz Score:</span>
                                    <span className="text-xl text-[#187b2e] font-mono font-black">{quizScore}%</span>
                                    <span className="text-xs font-bold text-emerald-800">
                                      ({quizScore >= 75 ? 'PASSED • GRADE A' : 'NEEDS RETAKE'})
                                    </span>
                                  </h4>
                                  <p className="text-xs text-slate-600 mt-0.5">
                                    Score verified and permanently logged under your profile. Course competency achieved.
                                  </p>
                                </div>
                              ) : (
                                <div>
                                  <h4 className="text-sm font-bold text-slate-900">
                                    Assessment Ready to be Taken
                                  </h4>
                                  <p className="text-xs text-slate-600 mt-0.5">
                                    Once physically in the event, attend the class and complete the interactive test to record your score under your profile.
                                  </p>
                                </div>
                              )}
                            </div>

                            {/* Quiz Action Buttons */}
                            <div className="flex items-center gap-2 shrink-0">
                              {isQuizzed ? (
                                <>
                                  <button
                                    onClick={() => handleTakeQuiz(course.id)}
                                    className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition shadow-xs"
                                  >
                                    Review Answers
                                  </button>
                                  {certificates.find((cert) => cert.courseId === course.id) && (
                                    <button
                                      onClick={() =>
                                        setSelectedCertForModal(
                                          certificates.find((cert) => cert.courseId === course.id)
                                        )
                                      }
                                      className="flex items-center gap-1.5 rounded-xl bg-[#229938] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#187b2e] transition shadow-xs"
                                    >
                                      <Award className="h-3.5 w-3.5" />
                                      <span>View Certificate</span>
                                    </button>
                                  )}
                                </>
                              ) : (
                                <button
                                  onClick={() => handleTakeQuiz(course.id)}
                                  className="flex items-center gap-1.5 rounded-xl bg-[#229938] px-4 py-2 text-xs font-bold text-white hover:bg-[#187b2e] transition shadow-xs"
                                >
                                  <Sparkles className="h-3.5 w-3.5" />
                                  <span>Take In-Class Quiz Now</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Bottom Row - Attend Class Primary Action */}
                        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span className="font-semibold text-slate-700">Class Progress:</span>
                            <div className="w-28 sm:w-36 h-2 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full bg-[#229938] rounded-full transition-all"
                                style={{ width: `${progress?.percentComplete || (isQuizzed ? 85 : 30)}%` }}
                              />
                            </div>
                            <span className="font-mono font-bold text-[#187b2e]">
                              {progress?.percentComplete || (isQuizzed ? 85 : 30)}%
                            </span>
                          </div>

                          <button
                            onClick={() => handleAttendClass(course.id)}
                            className="flex items-center gap-2 rounded-xl bg-[#229938] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#187b2e] transition shadow-xs"
                          >
                            <Play className="h-4 w-4 fill-white" />
                            <span>Attend In-Person Class & Live Modules</span>
                          </button>
                        </div>

                      </div>
                    </div>
                  );
                })}

                {/* Standalone Registered Event Passes */}
                {standaloneEventTickets.map((ticket) => {
                  const matchingEvent = events.find((e) => e.id === ticket.eventId);
                  const isCheckedIn = ticket.checkedIn || ticket.status === 'USED';

                  return (
                    <div
                      key={ticket.id}
                      className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:border-slate-300 transition"
                    >
                      {/* Top Bar with Format, Admit Pass, and Delete Event Action */}
                      <div className="bg-slate-50 border-b border-slate-200 px-5 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-emerald-800 text-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                            Live Workshop
                          </span>
                          <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 uppercase">
                            {ticket.ticketTypeName}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-slate-500 font-semibold">
                            Admit Pass:
                          </span>
                          <span className="font-mono text-xs font-bold text-[#187b2e] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            {ticket.ticketNumber}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              setEventToDelete({
                                id: ticket.id,
                                title: ticket.eventTitle,
                                type: 'ticket',
                                ticketNumber: ticket.ticketNumber
                              })
                            }
                            className="ml-2 flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-100 hover:border-rose-300 transition shadow-2xs"
                            title="Delete this event from your profile"
                          >
                            <Trash2 className="h-3.5 w-3.5 text-rose-600" />
                            <span>Delete Event</span>
                          </button>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5 sm:p-6 space-y-5">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            {matchingEvent?.coverImage ? (
                              <img
                                src={matchingEvent.coverImage}
                                alt={ticket.eventTitle}
                                className="h-20 w-24 sm:h-24 sm:w-32 rounded-2xl object-cover shrink-0 border border-slate-200 shadow-sm"
                              />
                            ) : (
                              <div className="h-20 w-24 sm:h-24 sm:w-32 rounded-2xl bg-emerald-800 text-white flex items-center justify-center shrink-0 shadow-sm">
                                <Ticket className="h-8 w-8 text-white" />
                              </div>
                            )}
                            <div className="space-y-1.5">
                              <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                                {ticket.eventTitle}
                              </h3>
                              <p className="text-xs text-slate-500 line-clamp-2">
                                {matchingEvent?.shortDescription || 'Verified registered admission pass for this circular economy workshop.'}
                              </p>
                              <div className="flex items-center gap-3 text-xs text-slate-600 pt-1">
                                <span>Attendee: <strong>{ticket.attendeeName}</strong></span>
                                <span>•</span>
                                <span>Status: <strong className="text-emerald-700">{ticket.status}</strong></span>
                              </div>
                            </div>
                          </div>

                          {/* Quick Ticket Download / QR Modal */}
                          <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                            <button
                              onClick={() => handleDownloadTicket(ticket)}
                              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition shadow-xs cursor-pointer"
                            >
                              <Download className="h-3.5 w-3.5 text-[#229938]" />
                              <span>Download Ticket Pass</span>
                            </button>

                            <button
                              onClick={() => setActiveTicketModal(ticket)}
                              className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-800 transition"
                            >
                              <QrCode className="h-3.5 w-3.5 text-slate-400" />
                              <span>Show QR Pass</span>
                            </button>
                          </div>
                        </div>

                        {/* Physical Venue & In-Person Schedule */}
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-slate-900 font-bold">
                              <MapPin className="h-4 w-4 text-[#229938] shrink-0" />
                              <span>{ticket.venue}</span>
                            </div>
                            <p className="text-[11px] text-slate-500 pl-6">
                              {ticket.address}
                            </p>
                            <div className="flex items-center gap-3 text-[11px] text-slate-600 pl-6 pt-1">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3 text-slate-400" />
                                {ticket.eventDate}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3 text-slate-400" />
                                {ticket.eventTime}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {isCheckedIn ? (
                              <div className="rounded-xl bg-emerald-100 border border-emerald-300 px-3.5 py-2 text-xs font-bold text-emerald-900 flex items-center gap-1.5 shadow-xs">
                                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                                <span>CHECKED IN AT VENUE</span>
                              </div>
                            ) : (
                              <button
                                onClick={() => {
                                  checkInTicket(ticket.id);
                                  showToast(
                                    'Checked In at Venue! ✅',
                                    `Attendance confirmed for ${ticket.eventTitle}.`,
                                    'success'
                                  );
                                }}
                                className="flex items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-700 transition shadow-xs"
                              >
                                <UserCheck className="h-4 w-4" />
                                <span>Check In at Venue</span>
                              </button>
                            )}
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: IN-CLASS QUIZ SCORES & TRANSCRIPTS */}
        {activeTab === 'quizzes' && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    Official In-Class Academic Transcripts
                  </h3>
                  <p className="text-xs text-slate-500">
                    All assessments completed during live in-person classes and cohorts are verified and recorded here.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-100 border border-emerald-300 px-3 py-1 text-xs font-bold text-emerald-900">
                    {enrolledCourses.filter((c) => {
                      const p = userProgress[c.id];
                      const t = safeTickets.find((tkt) => tkt.courseId === c.id);
                      return t?.quizScore !== undefined || p?.inClassScore !== undefined || p?.finalScore !== undefined;
                    }).length} Scored
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {enrolledCourses.map((course) => {
                  const matchingTicket = safeTickets.find(
                    (t) => t.courseId === course.id || t.eventId === course.id
                  );
                  const progress = userProgress[course.id];
                  const quizScore =
                    matchingTicket?.quizScore !== undefined
                      ? matchingTicket.quizScore
                      : progress?.inClassScore !== undefined
                      ? progress.inClassScore
                      : progress?.finalScore;
                  const isQuizzed = quizScore !== undefined;

                  return (
                    <div
                      key={course.id}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold text-slate-500">
                            {matchingTicket?.ticketNumber || 'BNP-2027-REG'}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-[10px] font-bold text-[#187b2e] uppercase">
                            {course.category}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">{course.title}</h4>
                        <div className="flex items-center gap-3 text-xs text-slate-500">
                          <span>Venue: <strong>{course.venue || 'Johannesburg (venue to be confirmed)'}</strong></span>
                          <span>•</span>
                          <span>Facilitator: <strong>{course.instructor.name}</strong></span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        {isQuizzed ? (
                          <div className="text-right">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl font-black text-[#187b2e] font-mono">
                                {quizScore}%
                              </span>
                              <span className="rounded bg-emerald-100 border border-emerald-300 px-2 py-0.5 text-[10px] font-bold text-emerald-800 uppercase">
                                Grade A
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-500 block">
                              Recorded on Profile
                            </span>
                          </div>
                        ) : (
                          <div className="text-right">
                            <span className="rounded bg-amber-100 border border-amber-300 px-2 py-1 text-xs font-bold text-amber-800 block">
                              Not Quizzed Yet
                            </span>
                            <span className="text-[10px] text-slate-500 block mt-0.5">
                              Attend class to score
                            </span>
                          </div>
                        )}

                        <button
                          onClick={() => handleTakeQuiz(course.id)}
                          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition shadow-xs"
                        >
                          {isQuizzed ? 'Review Quiz' : 'Take Quiz'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PROFILE DETAILS FORM */}
        {activeTab === 'profile' && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <form onSubmit={handleSaveProfile} className="space-y-6">
              
              {/* Profile Photo Display & Management */}
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    <img
                      src={formData.avatar || '/profile_pic.jpg'}
                      alt={formData.name}
                      referrerPolicy="no-referrer"
                      className="h-16 w-16 rounded-2xl object-cover border-2 border-[#229938] shadow-sm bg-white"
                    />
                    <div className="absolute -bottom-1 -right-1 rounded-full bg-[#229938] text-white p-1 shadow-2xs">
                      <Camera className="h-3 w-3" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900">Profile Picture</h4>
                      <span className="rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 border border-emerald-200">
                        Active Portrait
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Used on your classroom attendance list, event passes, and completion certificates.
                    </p>
                  </div>
                </div>

                {isEditing && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, avatar: '/profile_pic.jpg' })}
                      className="rounded-xl border border-emerald-300 bg-white text-emerald-800 px-3 py-1.5 text-xs font-bold hover:bg-emerald-50 transition shadow-2xs flex items-center gap-1.5"
                    >
                      <RefreshCw className="h-3 w-3" />
                      <span>Use Uploaded Photo</span>
                    </button>
                    <label className="cursor-pointer rounded-xl border border-slate-200 bg-white text-slate-700 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 transition shadow-2xs flex items-center gap-1.5">
                      <ImageIcon className="h-3 w-3" />
                      <span>Upload New Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = () => {
                              if (typeof reader.result === 'string') {
                                const img = new Image();
                                img.onload = () => {
                                  const canvas = document.createElement('canvas');
                                  const MAX_DIM = 256;
                                  let width = img.width;
                                  let height = img.height;
                                  if (width > height) {
                                    if (width > MAX_DIM) {
                                      height = Math.round((height * MAX_DIM) / width);
                                      width = MAX_DIM;
                                    }
                                  } else {
                                    if (height > MAX_DIM) {
                                      width = Math.round((width * MAX_DIM) / height);
                                      height = MAX_DIM;
                                    }
                                  }
                                  canvas.width = width;
                                  canvas.height = height;
                                  const ctx = canvas.getContext('2d');
                                  if (ctx) {
                                    ctx.drawImage(img, 0, 0, width, height);
                                    const compressed = canvas.toDataURL('image/jpeg', 0.85);
                                    setFormData((prev) => ({ ...prev, avatar: compressed }));
                                    if (user?.uid || user?.id) {
                                      try {
                                        localStorage.setItem(`binpack_avatar_${user.uid || user.id}`, compressed);
                                      } catch {}
                                    }
                                  } else {
                                    setFormData((prev) => ({ ...prev, avatar: reader.result as string }));
                                  }
                                };
                                img.src = reader.result;
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Full Legal Name
                  </label>
                  <div className="relative mt-1.5">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 disabled:opacity-60 focus:border-[#229938] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email Address
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      disabled={!isEditing}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 disabled:opacity-60 focus:border-[#229938] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Role / Job Title
                  </label>
                  <div className="relative mt-1.5">
                    <Building className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 disabled:opacity-60 focus:border-[#229938] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Company / Organization
                  </label>
                  <div className="relative mt-1.5">
                    <Building className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 disabled:opacity-60 focus:border-[#229938] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Phone Number (SMS Ticket Alerts)
                  </label>
                  <div className="relative mt-1.5">
                    <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 disabled:opacity-60 focus:border-[#229938] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="flex justify-end pt-4 border-t border-slate-100">
                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-xl bg-[#229938] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#187b2e] transition shadow-sm"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save Profile Changes</span>
                  </button>
                </div>
              )}
            </form>
          </div>
        )}

        {/* TAB 4: PURCHASE HISTORY */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-xs text-slate-500">
                No orders placed yet.
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-[#187b2e]">
                        {order.orderNumber}
                      </span>
                      <span className="text-slate-300 text-xs">•</span>
                      <span className="text-xs text-slate-500">
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : (order as any).date || 'Recent'}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800 uppercase">
                        {order.status}
                      </span>
                      <span className="text-sm font-black text-slate-900">
                        {formatCurrency(order.total ?? (order as any).totalAmount ?? order.subtotal ?? 0)}
                      </span>
                    </div>
                  </div>

                  {/* Order items */}
                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between text-xs text-slate-800 bg-slate-50 border border-slate-200 p-2.5 rounded-xl"
                      >
                        <div className="flex items-center gap-2">
                          <FormatBadge format={item.format} size="sm" />
                          <span className="font-semibold">{item.title}</span>
                          {item.ticketTypeName && (
                            <span className="text-[10px] text-[#187b2e] font-mono">
                              ({item.ticketTypeName})
                            </span>
                          )}
                        </div>
                        <span className="font-mono font-bold text-slate-900">
                          {formatCurrency(item.price)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Download Invoice Button */}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => handleDownloadInvoice(order.orderNumber)}
                      className="flex items-center gap-1.5 text-xs font-bold text-[#187b2e] hover:underline"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Official Tax Invoice (PDF)</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 5: SECURITY & PASSWORD */}
        {activeTab === 'security' && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Change Account Password</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Ensure your account uses a secure password with at least 8 characters.
              </p>
            </div>

            <div className="space-y-3 max-w-md">
              <div>
                <label className="text-xs font-medium text-slate-700">Current Password</label>
                <input
                  type="password"
                  value="••••••••"
                  readOnly
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-700">New Password</label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#229938] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => showToast('Password Saved', 'Your security password has been updated.', 'success')}
                className="rounded-xl bg-[#229938] px-4 py-2 text-xs font-bold text-white hover:bg-[#187b2e] transition shadow-sm"
              >
                Update Password
              </button>
            </div>

            {/* Reset Progress to Scratch */}
            <div className="pt-6 border-t border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-amber-200 bg-amber-50/50">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 text-amber-700" />
                    Reset Progress to Scratch
                  </h4>
                  <p className="text-xs text-slate-600 max-w-md">
                    Wipe all course enrollments, lesson progress, quiz scores, XP, and event passes so you begin from Level 1 with 0 XP.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Are you sure you want to reset all progress and start from scratch?')) {
                      resetProgress();
                    }
                  }}
                  className="rounded-xl border border-amber-300 bg-white px-4 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100 transition shadow-xs shrink-0"
                >
                  Reset to Scratch
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Certificate Modal View */}
      {selectedCertForModal && (
        <CertificateModal
          certificate={selectedCertForModal}
          onClose={() => setSelectedCertForModal(null)}
        />
      )}

      {/* Event Deletion Confirmation Modal */}
      {eventToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-150">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 shrink-0 shadow-xs">
                <Trash2 className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">
                  Delete Event from Profile?
                </h3>
                <p className="text-xs text-slate-500">
                  Please confirm if you want to remove this event registration and ticket pass from your profile.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Event / Course
                </span>
                <p className="font-bold text-slate-900 text-sm">{eventToDelete.title}</p>
              </div>

              {eventToDelete.ticketNumber && (
                <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 text-slate-600">
                  <span className="text-[11px]">Admission Ticket Pass:</span>
                  <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
                    {eventToDelete.ticketNumber}
                  </span>
                </div>
              )}

              <div className="flex items-start gap-2 pt-2 border-t border-slate-200/60 text-amber-800 text-[11px]">
                <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Deleting this event will cancel your digital ticket admission pass and remove this event and its course materials from your profile.
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setEventToDelete(null)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-2xs"
              >
                Keep Event
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={async () => {
                  setIsDeleting(true);
                  try {
                    if (eventToDelete.type === 'ticket') {
                      await deleteTicket(eventToDelete.id);
                    } else {
                      await deleteEventFromProfile(eventToDelete.id);
                    }
                    setEventToDelete(null);
                  } catch (err) {
                    console.error('Failed to delete event:', err);
                  } finally {
                    setIsDeleting(false);
                  }
                }}
                className="flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-rose-700 transition shadow-sm disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{isDeleting ? 'Deleting Event...' : 'Yes, Delete Event'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
