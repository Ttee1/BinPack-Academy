import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserTicket, Course } from '../../types';
import { useApp } from '../../context/AppContext';
import { downloadTicketPdf } from '../../lib/downloadHelpers';
import {
  X,
  Download,
  Printer,
  QrCode,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  BookOpen,
  Award,
  ShieldCheck,
  Building2,
  UserCheck,
  Share2,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { formatCurrency } from '../common/FormatBadge';

interface TicketPassModalProps {
  ticket: UserTicket;
  onClose: () => void;
}

export const TicketPassModal: React.FC<TicketPassModalProps> = ({ ticket, onClose }) => {
  const {
    courses,
    setSelectedCourseId,
    setActiveView,
    checkInTicket,
    showToast
  } = useApp();

  const [isCheckingIn, setIsCheckingIn] = useState(false);

  const matchedCourse = courses.find(
    (c) => c.id === ticket.courseId || c.id === ticket.eventId
  );

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    downloadTicketPdf(ticket, matchedCourse);
    showToast(
      'Ticket Pass Downloaded',
      `Official Binpack attendee admission pass (${ticket.ticketNumber}) downloaded as PDF.`,
      'success'
    );
  };

  const handleVenueCheckIn = () => {
    setIsCheckingIn(true);
    setTimeout(() => {
      checkInTicket(ticket.id);
      setIsCheckingIn(false);
      showToast(
        'Checked In at Venue! ✅',
        `Welcome to the event! Your attendance is verified and your class modules & live quiz are unlocked under your profile.`,
        'success'
      );
    }, 600);
  };

  const handleEnterClass = () => {
    if (matchedCourse) {
      setSelectedCourseId(matchedCourse.id);
      setActiveView('player');
      onClose();
    } else {
      setActiveView('dashboard');
      onClose();
    }
  };

  return (
    <div
      id="ticket-pass-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl my-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
      >
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 sm:px-6 py-3.5 bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#229938] text-white font-black text-xs shadow-xs">
              ♻
            </div>
            <span className="text-xs font-black tracking-wider text-slate-900 uppercase">
              Official Course & In-Person Event Ticket
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Printable Ticket Pass Body */}
        <div className="p-5 sm:p-7 space-y-6" id="printable-ticket-pass">
          
          {/* Main Ticket Card */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-[#229938]/40 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/20 p-5 sm:p-6 shadow-sm">
            
            {/* Top Brand Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#229938] border border-white/40 p-1 shadow-sm shrink-0">
                  <img
                    src="/Binpack-Logo-For-Dev-150px-x-150px.png"
                    alt="Binpack"
                    className="h-full w-full object-contain"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/logo.png';
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 tracking-tight flex items-center gap-1.5">
                    BINPACK<span className="text-[#229938]">Academy</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">• ADMIT ONE</span>
                  </h3>
                  <p className="text-[10px] text-slate-500 font-semibold">
                    Waste is a resource, not a burden. • Circular Learning Ecosystem
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-2">
                {ticket.checkedIn || ticket.status === 'USED' ? (
                  <span className="rounded-full bg-emerald-100 border border-emerald-300 px-3 py-1 text-[11px] font-bold text-emerald-800 flex items-center gap-1 shadow-xs">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                    CHECKED IN AT VENUE
                  </span>
                ) : (
                  <span className="rounded-full bg-amber-50 border border-amber-300 px-3 py-1 text-[11px] font-bold text-amber-800 flex items-center gap-1">
                    <UserCheck className="h-3.5 w-3.5 text-amber-600" />
                    CONFIRMED • READY FOR ENTRY
                  </span>
                )}
              </div>
            </div>

            {/* Course & Event Title */}
            <div className="py-4 space-y-1">
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#229938] text-white px-2 py-0.5 text-[10px] font-black uppercase tracking-wider">
                  {ticket.ticketTypeName}
                </span>
                <span className="text-[11px] font-bold text-[#187b2e] uppercase tracking-wide">
                  Course In-Person Class Cohort
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                {ticket.eventTitle}
              </h2>
            </div>

            {/* Grid of Key Ticket Metadata */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl border border-slate-200 bg-white/80 p-3.5 text-xs shadow-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Attendee</span>
                <span className="font-bold text-slate-900 truncate block mt-0.5">{ticket.attendeeName}</span>
                <span className="text-[10px] text-slate-500 truncate block">{ticket.attendeeEmail}</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Date & Session</span>
                <span className="font-bold text-slate-900 block mt-0.5">{ticket.eventDate}</span>
                <span className="text-[10px] text-slate-500 block">{ticket.eventTime}</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Ticket Serial</span>
                <span className="font-mono font-bold text-[#187b2e] block mt-0.5">{ticket.ticketNumber}</span>
                <span className="text-[10px] text-slate-500 block">Admit 1 Delegate</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">In-Class Assessment</span>
                {ticket.quizScore !== undefined ? (
                  <span className="font-bold text-emerald-700 block mt-0.5 flex items-center gap-1">
                    <Award className="h-3 w-3" /> {ticket.quizScore}% Scored
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-amber-700 block mt-0.5">
                    Quizzed in Class
                  </span>
                )}
                <span className="text-[10px] text-slate-500 block">Linked to Profile</span>
              </div>
            </div>

            {/* Venue & Room Info */}
            <div className="mt-3 rounded-xl border border-slate-200 bg-white/70 p-3.5 space-y-1 text-xs">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <MapPin className="h-4 w-4 text-[#229938] shrink-0" />
                <span>{ticket.venue}</span>
              </div>
              <p className="text-[11px] text-slate-500 pl-6">{ticket.address}</p>
            </div>

            {/* QR Code and Verification Strip */}
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Digital Security Check-in
                </span>
                <h4 className="text-xs sm:text-sm font-black text-slate-900">
                  Scan at Door to Enter Class & Unlock Quizzes
                </h4>
                <p className="text-[11px] text-slate-500 max-w-sm">
                  Show this pass on your phone screen or printed copy to the venue coordinator to register your attendance and record your class quiz under your profile.
                </p>
              </div>

              {/* QR and Barcode Graphic */}
              <div className="flex flex-col items-center p-2 rounded-xl border border-slate-200 bg-slate-50 shrink-0">
                <div className="h-24 w-24 bg-white p-1 rounded-lg border border-slate-200 flex items-center justify-center shadow-xs">
                  <QrCode className="h-20 w-20 text-slate-900" />
                </div>
                <span className="font-mono text-[9px] font-bold text-slate-700 mt-1">
                  {ticket.ticketNumber}
                </span>
              </div>
            </div>

            {/* Simulated Ticket Stub Barcode */}
            <div className="mt-4 border-t border-dashed border-slate-300 pt-3 flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <div className="tracking-widest flex items-center gap-1">
                <span>||| | | || ||| || ||| | ||| |||| | ||</span>
                <span className="text-slate-500 font-bold ml-2">{ticket.ticketNumber}</span>
              </div>
              <span>BINPACK-SECURE-VERIFIED</span>
            </div>

          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              {!(ticket.checkedIn || ticket.status === 'USED') && (
                <button
                  onClick={handleVenueCheckIn}
                  disabled={isCheckingIn}
                  className="flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-amber-700 transition shadow-xs"
                >
                  <UserCheck className="h-4 w-4" />
                  <span>{isCheckingIn ? 'Verifying...' : 'Check In at Venue'}</span>
                </button>
              )}

              <button
                onClick={handleEnterClass}
                className="flex items-center gap-2 rounded-xl bg-[#229938] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#187b2e] transition shadow-xs"
              >
                <BookOpen className="h-4 w-4" />
                <span>Attend In-Person Class & Live Quiz</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-xs"
              >
                <Printer className="h-3.5 w-3.5 text-slate-600" />
                <span>Print Pass</span>
              </button>

              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-xs"
              >
                <Download className="h-3.5 w-3.5 text-slate-600" />
                <span>Download Pass</span>
              </button>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(ticket.address || ticket.venue)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-xs"
              >
                <MapPin className="h-3.5 w-3.5 text-[#229938]" />
                <span className="hidden sm:inline">Directions</span>
              </a>
            </div>
          </div>

        </div>

      </motion.div>
    </div>
  );
};
