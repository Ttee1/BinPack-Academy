import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { downloadTicketPdf, triggerTextDownload } from '../../lib/downloadHelpers';
import {
  Ticket,
  Calendar,
  Clock,
  MapPin,
  QrCode,
  Download,
  Share2,
  ExternalLink,
  CheckCircle2,
  Navigation,
  BookOpen,
  UserCheck,
  Award,
  Sparkles,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import { formatCurrency } from '../common/FormatBadge';

export const MyEventsPage: React.FC = () => {
  const {
    userTickets,
    tickets,
    courses,
    userProgress,
    setSelectedCourseId,
    setActiveView,
    showToast,
    checkInTicket,
    setActiveTicketModal,
    deleteTicket,
    deleteEventFromProfile
  } = useApp();
  const ticketList = (userTickets && userTickets.length > 0) ? userTickets : (tickets || []);
  const [selectedTicketId, setSelectedTicketId] = useState<string>(ticketList?.[0]?.id || '');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const activeTicket = ticketList?.find((t) => t.id === selectedTicketId) || ticketList?.[0];
  const activeCourse = activeTicket
    ? courses.find((c) => c.id === activeTicket.courseId || c.id === activeTicket.eventId) || courses[0]
    : null;

  const progress = activeCourse ? userProgress[activeCourse.id] : null;
  const quizScore =
    activeTicket?.quizScore !== undefined
      ? activeTicket.quizScore
      : progress?.inClassScore !== undefined
      ? progress.inClassScore
      : progress?.finalScore;
  const isQuizzed = quizScore !== undefined;
  const isCheckedIn = activeTicket?.checkedIn || activeTicket?.status === 'USED';

  const handleDownloadTicket = () => {
    if (activeTicket) {
      const matchedCourse = courses.find((c) => c.id === activeTicket.courseId || c.id === activeTicket.eventId);
      downloadTicketPdf(activeTicket, matchedCourse);
      showToast('Ticket Pass Downloaded', `Official admission pass ${activeTicket.ticketNumber} downloaded as PDF.`, 'success');
    }
  };

  const handleAddToCalendar = () => {
    if (!activeTicket) return;
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Binpack Academy//Event Ticket//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${activeTicket.eventTitle}`,
      `DESCRIPTION:Official Binpack admission pass. Ticket No: ${activeTicket.ticketNumber}`,
      `LOCATION:${activeTicket.venue}, ${activeTicket.address || activeTicket.locationCity || ''}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    triggerTextDownload(icsContent, `Binpack_Event_${activeTicket.ticketNumber}.ics`, 'text/calendar;charset=utf-8');
    showToast('Calendar Saved', 'Event .ics reminder file downloaded for Google / Apple Calendar', 'success');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            DIGITAL CREDENTIALS & ADMISSIONS
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            MY DIGITAL EVENT TICKETS & QR PASSES
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
            Present your unique scannable QR badge at the registration check-in desk upon venue arrival.
          </p>
        </div>

        {ticketList.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <Ticket className="mx-auto h-12 w-12 text-slate-400 mb-3" />
            <h3 className="text-base font-bold text-slate-900">No active event tickets</h3>
            <p className="text-xs text-slate-500 mt-1">
              Browse our executive masterclasses and summits to reserve admission passes.
            </p>
            <button
              onClick={() => setActiveView('events')}
              className="mt-5 rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-sm"
            >
              Explore Events
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Ticket Cards Selector */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-2">
                Purchased Passes ({ticketList.length})
              </span>

              {ticketList.map((t) => {
                const isSelected = activeTicket?.id === t.id;
                return (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTicketId(t.id)}
                    className={`rounded-2xl border p-4 transition cursor-pointer shadow-sm ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600/30'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800 uppercase">
                        {t.ticketTypeName}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">{t.ticketNumber}</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 mt-2 line-clamp-1">{t.eventTitle}</h4>

                    <div className="mt-3 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-2.5">
                      <span>📅 {t.eventDate}</span>
                      <span className="truncate max-w-[140px]">📍 {t.venue.split(',')[0]}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Detailed Boarding Pass with Scannable QR Code */}
            {activeTicket && (
              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                  
                  {/* Top Bar of Ticket */}
                  <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-700 text-white font-black text-xs">
                        ♻
                      </div>
                      <span className="text-xs font-black text-slate-900">
                        BINPACK<span className="text-emerald-700">Events</span> CIRCULAR PASS
                      </span>
                    </div>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-emerald-700" /> CONFIRMED
                    </span>
                  </div>

                  {/* Body Details */}
                  <div className="mt-6 space-y-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        {activeTicket.ticketTypeName} ADMISSION
                      </span>
                      <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                        {activeTicket.eventTitle}
                      </h2>
                    </div>

                    {/* Attendee Info Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs">
                      <div>
                        <span className="text-slate-500 block text-[10px] uppercase font-bold">
                          Attendee Name
                        </span>
                        <span className="font-bold text-slate-900 mt-0.5 block truncate">
                          {activeTicket.attendeeName}
                        </span>
                      </div>

                      <div>
                        <span className="text-slate-500 block text-[10px] uppercase font-bold">
                          Date & Time
                        </span>
                        <span className="font-bold text-slate-900 mt-0.5 block">
                          {activeTicket.eventDate}
                        </span>
                      </div>

                      <div>
                        <span className="text-slate-500 block text-[10px] uppercase font-bold">
                          Ticket Serial
                        </span>
                        <span className="font-mono font-bold text-emerald-700 mt-0.5 block">
                          {activeTicket.ticketNumber}
                        </span>
                      </div>
                    </div>

                    {/* Venue & Location */}
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-xs">
                      <div className="flex items-center gap-2 text-slate-800 font-semibold">
                        <MapPin className="h-4 w-4 text-emerald-700 shrink-0" />
                        <span>{activeTicket.venue}</span>
                      </div>
                      <p className="text-slate-500 pl-6 text-[11px]">{activeTicket.address}</p>
                    </div>

                    {/* Scannable Digital QR Code Frame */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-slate-900">
                      <div className="space-y-1 text-center sm:text-left">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                          Official Digital Check-in
                        </span>
                        <h4 className="text-base font-black text-slate-900">Scan at Venue Entrance</h4>
                        <p className="text-xs text-slate-600 max-w-xs">
                          Valid for 1 delegate entrance. Includes badge lanyard, summit materials, and networking luncheon.
                        </p>
                      </div>

                      {/* Visual QR Code Display */}
                      <div className="p-2 border border-slate-200 rounded-xl bg-slate-50 shrink-0 shadow-sm flex flex-col items-center">
                        <div className="h-28 w-28 flex items-center justify-center bg-white border border-slate-200 text-slate-900 rounded-lg p-2 font-mono text-[9px] text-center shadow-sm">
                          <QrCode className="h-24 w-24 text-slate-900" />
                        </div>
                        <span className="text-[9px] font-mono font-bold text-slate-700 mt-1">
                          {activeTicket.ticketNumber}
                        </span>
                      </div>
                    </div>

                    {/* In-Class Assessment / Quiz Evaluation Box */}
                    <div
                      className={`rounded-2xl border p-4 text-xs transition ${
                        isQuizzed
                          ? 'border-emerald-300 bg-emerald-50/80'
                          : 'border-amber-200 bg-amber-50/60'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              In-Class Evaluation Status
                            </span>
                            {isQuizzed ? (
                              <span className="rounded-full bg-[#229938] text-white px-2 py-0.5 text-[10px] font-bold">
                                Scored on Profile
                              </span>
                            ) : (
                              <span className="rounded-full bg-amber-100 border border-amber-300 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                                Pending In-Person Class
                              </span>
                            )}
                          </div>
                          {isQuizzed ? (
                            <p className="text-slate-900 font-bold text-sm flex items-center gap-2">
                              <span>In-Class Quiz Score:</span>
                              <span className="font-mono text-lg text-[#187b2e] font-black">{quizScore}%</span>
                              <span className="text-xs text-emerald-800 font-bold">(Passed • Grade A)</span>
                            </p>
                          ) : (
                            <p className="text-slate-700">
                              Once physically in the event, attend the class and complete the quiz to record your score under your profile.
                            </p>
                          )}
                        </div>

                        {activeCourse && (
                          <button
                            onClick={() => {
                              setSelectedCourseId(activeCourse.id);
                              setActiveView('player');
                            }}
                            className="rounded-xl bg-[#229938] hover:bg-[#187b2e] text-white px-3.5 py-2 text-xs font-bold transition shadow-xs shrink-0 flex items-center gap-1.5"
                          >
                            <Award className="h-3.5 w-3.5" />
                            <span>{isQuizzed ? 'Review Quiz' : 'Take In-Class Quiz'}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Venue Check-In Status */}
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Physical Attendance Status
                        </span>
                        {isCheckedIn ? (
                          <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            <span>Checked in at venue for live class session</span>
                          </div>
                        ) : (
                          <p className="text-slate-600">
                            Present your QR code at the reception desk, or check in directly here.
                          </p>
                        )}
                      </div>

                      {!isCheckedIn && (
                        <button
                          onClick={() => {
                            checkInTicket(activeTicket.id);
                            showToast(
                              'Checked In at Venue! ✅',
                              `Admission confirmed for ${activeTicket.eventTitle}. Your in-class test is ready under your profile.`,
                              'success'
                            );
                          }}
                          className="rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-2 text-xs font-bold transition shadow-xs flex items-center gap-1.5 shrink-0"
                        >
                          <UserCheck className="h-4 w-4" />
                          <span>Check In at Venue</span>
                        </button>
                      )}
                    </div>

                    {/* Action Controls */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {activeCourse && (
                        <button
                          onClick={() => {
                            setSelectedCourseId(activeCourse.id);
                            setActiveView('player');
                          }}
                          className="flex items-center gap-2 rounded-xl bg-[#229938] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#187b2e] transition shadow-sm"
                        >
                          <BookOpen className="h-4 w-4" />
                          <span>Attend Class & Live Modules</span>
                        </button>
                      )}

                      <button
                        onClick={handleDownloadTicket}
                        className="flex items-center gap-2 rounded-xl border border-slate-300 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition shadow-sm cursor-pointer"
                      >
                        <Download className="h-4 w-4 text-[#229938]" />
                        <span>Download Ticket Pass (PDF)</span>
                      </button>

                      <button
                        onClick={() => setActiveTicketModal(activeTicket)}
                        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-sm cursor-pointer"
                      >
                        <QrCode className="h-4 w-4 text-[#229938]" />
                        <span>View QR Pass</span>
                      </button>

                      <button
                        onClick={handleAddToCalendar}
                        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-sm"
                      >
                        <Calendar className="h-4 w-4 text-emerald-700" />
                        <span>Add to Calendar (.ics)</span>
                      </button>

                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(activeTicket.address)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition shadow-sm"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        <span>Get Directions</span>
                      </a>

                      <button
                        onClick={() => setConfirmDelete(true)}
                        className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 transition shadow-sm"
                        title="Delete this event and ticket from your profile"
                      >
                        <Trash2 className="h-3.5 w-3.5 text-rose-600" />
                        <span>Delete Event</span>
                      </button>
                    </div>

                  </div>

                </div>
              </div>
            )}

          </div>
        )}

        {/* Confirmation Modal */}
        {confirmDelete && activeTicket && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in"
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 shrink-0 shadow-xs">
                  <Trash2 className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">
                    Delete Event from Profile?
                  </h3>
                  <p className="text-xs text-slate-500">
                    Remove this event registration and digital admission ticket pass from your profile.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Event Title
                  </span>
                  <p className="font-bold text-slate-900 text-sm">{activeTicket.eventTitle}</p>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 text-slate-600">
                  <span>Admit Pass Serial:</span>
                  <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {activeTicket.ticketNumber}
                  </span>
                </div>

                <div className="flex items-start gap-2 pt-2 border-t border-slate-200/60 text-amber-800 text-[11px]">
                  <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    This will delete your admission ticket and remove any associated course access from your profile.
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => setConfirmDelete(false)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  Keep Event
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={async () => {
                    setIsDeleting(true);
                    try {
                      if (activeTicket.courseId) {
                        await deleteEventFromProfile(activeTicket.courseId);
                      } else {
                        await deleteTicket(activeTicket.id);
                      }
                      setConfirmDelete(false);
                      showToast('Event Deleted', `${activeTicket.eventTitle} removed from profile.`, 'info');
                    } catch (err) {
                      console.error('Failed to delete ticket:', err);
                    } finally {
                      setIsDeleting(false);
                    }
                  }}
                  className="flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-rose-700 transition shadow-sm disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{isDeleting ? 'Deleting...' : 'Yes, Delete Event'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
