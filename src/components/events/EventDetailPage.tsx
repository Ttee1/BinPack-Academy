import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FormatBadge, formatCurrency } from '../common/FormatBadge';
import {
  isEarlyBirdActive,
  getActiveCohortPrice,
  COURSE_NORMAL_PRICE,
  EARLY_BIRD_BANNER_TEXT
} from '../../data/mockData';
import {
  Calendar,
  Clock,
  MapPin,
  Ticket,
  CheckCircle2,
  ShieldCheck,
  Users,
  Star,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ShoppingBag,
  Share2
} from 'lucide-react';

export const EventDetailPage: React.FC = () => {
  const {
    events,
    selectedEventId,
    setActiveView,
    addToCart,
    showToast,
    tickets
  } = useApp();

  const event = events.find((e) => e.id === selectedEventId) || events[0];

  const [selectedTicketId, setSelectedTicketId] = useState<string>(event?.ticketTypes?.[0]?.id || '');
  const [ticketQuantity, setTicketQuantity] = useState<number>(1);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  React.useEffect(() => {
    if (event?.ticketTypes?.[0]?.id) {
      setSelectedTicketId(event.ticketTypes[0].id);
      setTicketQuantity(1);
    }
  }, [event?.id]);

  const selectedTicket = event?.ticketTypes?.find((t) => t.id === selectedTicketId) || event?.ticketTypes?.[0];

  if (!event || !selectedTicket) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-slate-500 py-16">
        <p className="text-lg font-bold text-slate-900 mb-2">Event Not Found</p>
        <button onClick={() => setActiveView('events')} className="mt-4 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-800">
          Explore Live Events
        </button>
      </div>
    );
  }

  const cohortCapacity = event.capacity ?? 25;
  const cohortBookedCount = (tickets || []).filter(
    (t) => t.eventId === event.id && t.status !== 'CANCELLED'
  ).length;
  const cohortRemainingSeats = Math.max(0, cohortCapacity - cohortBookedCount);

  const isZwlCohort = !!event.courseId?.startsWith('course-zwl-');
  const earlyBirdActive = isZwlCohort && isEarlyBirdActive();
  const activeUnitPrice = isZwlCohort ? getActiveCohortPrice() : selectedTicket.price;

  const handleBuyTickets = () => {
    if (cohortRemainingSeats <= 0) {
      showToast('Cohort Full', 'All 25 seats in this cohort are booked. Please choose another cohort week.', 'info');
      return;
    }
    addToCart({
      type: 'event',
      productId: event.id,
      title: event.title,
      format: event.format,
      price: activeUnitPrice,
      image: event.coverImage,
      ticketTypeId: selectedTicket.id,
      ticketTypeName: selectedTicket.name,
      eventDate: event.date,
      eventLocation: `${event.locationCity} (${event.venue})`,
      venue: event.venue,
      quantity: ticketQuantity
    });
    setActiveView('checkout');
  };

  const handleAddToCart = () => {
    if (cohortRemainingSeats <= 0) {
      showToast('Cohort Full', 'All 25 seats in this cohort are booked. Please choose another cohort week.', 'info');
      return;
    }
    addToCart({
      type: 'event',
      productId: event.id,
      title: event.title,
      format: event.format,
      price: activeUnitPrice,
      image: event.coverImage,
      ticketTypeId: selectedTicket.id,
      ticketTypeName: selectedTicket.name,
      eventDate: event.date,
      eventLocation: `${event.locationCity} (${event.venue})`,
      venue: event.venue,
      quantity: ticketQuantity
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200 bg-white py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveView('events')}
              className="hover:text-emerald-700 transition font-medium"
            >
              Events
            </button>
            <span>/</span>
            <span className="text-slate-700 font-medium">{event.locationCity}</span>
            <span>/</span>
            <span className="text-slate-900 font-semibold truncate max-w-xs">{event.title}</span>
          </div>

          <button
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href);
                showToast('Link Copied', 'Event URL copied to your clipboard!', 'success');
              }
            }}
            className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-slate-50 pt-10 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <FormatBadge format={event.format} size="md" />
                <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-700 font-semibold shadow-sm">
                  {event.locationCity}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 leading-tight">
                {event.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {event.description}
              </p>

              {/* Event Logistics Info Box */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-xs shadow-sm overflow-hidden">
                <div className="flex items-start gap-2.5 min-w-0">
                  <Calendar className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <span className="font-bold text-slate-900 block">Date</span>
                    <span className="text-slate-500 text-[11px] leading-snug block break-words">{event.date}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 min-w-0">
                  <Clock className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <span className="font-bold text-slate-900 block">Time</span>
                    <span className="text-slate-500 text-[11px] leading-snug block break-words">{event.time}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 min-w-0">
                  <MapPin className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <span className="font-bold text-slate-900 block">Venue</span>
                    <span className="text-slate-500 text-[11px] leading-snug block break-words">{event.venue}</span>
                  </div>
                </div>
              </div>

              {/* Address details */}
              <p className="text-xs text-slate-500 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                <span>{event.address} • Registration 08:30 · Training 09:00–13:00 · Lunch 13:00–14:00</span>
              </p>
            </div>

            {/* Right Sticky Ticketing Box */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <Ticket className="h-4 w-4 text-emerald-700" />
                    COHORT REGISTRATION &amp; PASS
                  </h3>
                  <span className="text-[11px] text-emerald-700 font-semibold">
                    {cohortRemainingSeats} / {cohortCapacity} spots left
                  </span>
                </div>

                {earlyBirdActive && (
                  <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950 font-semibold leading-snug">
                    {EARLY_BIRD_BANNER_TEXT}
                  </div>
                )}

                {/* Ticket options */}
                <div className="mt-4 space-y-3">
                  {event.ticketTypes.map((tier) => {
                    const isSelected = selectedTicketId === tier.id;
                    const tierPrice = isZwlCohort ? getActiveCohortPrice() : tier.price;
                    return (
                      <div
                        key={tier.id}
                        onClick={() => setSelectedTicketId(tier.id)}
                        className={`rounded-2xl border p-4 transition cursor-pointer ${
                          isSelected
                            ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600/30'
                            : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <span className="text-xs font-black tracking-wider text-slate-900 block leading-snug">
                              {tier.name}
                            </span>
                            <span className="text-[10px] text-slate-500 block mt-0.5">
                              {cohortRemainingSeats} of {cohortCapacity} cohort seats available
                            </span>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-base font-black text-slate-900 whitespace-nowrap block">
                              {formatCurrency(tierPrice)}
                            </span>
                            {earlyBirdActive && (
                              <span className="text-[11px] line-through text-slate-400 whitespace-nowrap block">
                                {formatCurrency(COURSE_NORMAL_PRICE)}
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                          {tier.description}
                        </p>

                        {/* Perks */}
                        <div className="mt-3 space-y-1.5 border-t border-slate-200/60 pt-2.5">
                          {tier.perks.map((perk, i) => (
                            <div key={i} className="flex items-center gap-2 text-[11px] text-slate-700">
                              <CheckCircle2 className="h-3 w-3 text-emerald-700 shrink-0" />
                              <span>{perk}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Quantity */}
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-semibold text-slate-700">Quantity</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setTicketQuantity(Math.max(1, ticketQuantity - 1))}
                      className="h-7 w-7 rounded-lg border border-slate-200 bg-white text-slate-700 font-bold hover:bg-slate-50 shadow-sm"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-slate-900">{ticketQuantity}</span>
                    <button
                      onClick={() => setTicketQuantity(Math.min(Math.max(1, cohortRemainingSeats), ticketQuantity + 1))}
                      className="h-7 w-7 rounded-lg border border-slate-200 bg-white text-slate-700 font-bold hover:bg-slate-50 shadow-sm"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Total */}
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total</span>
                  <span className="text-xl font-black text-slate-900 whitespace-nowrap shrink-0">
                    {formatCurrency(activeUnitPrice * ticketQuantity)}
                  </span>
                </div>

                {/* Buttons */}
                <div className="mt-5 space-y-2">
                  <button
                    id="event-get-tickets-btn"
                    onClick={handleBuyTickets}
                    disabled={cohortRemainingSeats <= 0}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50 transition shadow-sm"
                  >
                    <span>{cohortRemainingSeats > 0 ? 'GET TICKETS NOW' : 'COHORT FULL'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    onClick={handleAddToCart}
                    disabled={cohortRemainingSeats <= 0}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition shadow-sm"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 text-emerald-700" />
                    <span>ADD TICKET TO CART</span>
                  </button>
                </div>

                <p className="text-center text-[10px] text-slate-500 mt-3">
                  ✓ Instant QR Pass generated • Lunch each day, printed workbook &amp; toolkit included
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Agenda, Outcomes, Speaker, FAQs */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">

          {/* WHAT ATTENDEES WILL LEARN */}
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-6">
              WHAT ATTENDEES WILL LEARN & GAIN
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {event.outcomes.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800 font-bold text-xs mt-0.5">
                    ✓
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* FULL EVENT AGENDA */}
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-6">
              EVENT AGENDA & SCHEDULE
            </h2>
            <div className="space-y-3">
              {event.agenda.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 gap-3 shadow-sm"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg shrink-0">
                      {item.time}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  {item.speakerName && (
                    <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded-md shrink-0 border border-slate-200">
                      Speaker: {item.speakerName}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SPEAKER / INSTRUCTOR */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-black text-slate-900 tracking-tight mb-6">
              KEYNOTE FACILITATOR
            </h2>
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <img
                src={event.instructor.avatar}
                alt={event.instructor.name}
                className="h-20 w-20 rounded-2xl object-cover object-[36%_15%] border border-slate-200 shadow-sm shrink-0"
              />
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">{event.instructor.name}</h3>
                <p className="text-xs text-emerald-700 font-medium">
                  {event.instructor.role} • {event.instructor.company}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                  {event.instructor.bio}
                </p>
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-6">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <div className="space-y-3">
              {event.faq.map((item, idx) => {
                const isOpen = expandedFaq === idx;
                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <button
                      onClick={() => setExpandedFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between p-4 text-left font-semibold text-xs text-slate-900 hover:bg-slate-50 transition"
                    >
                      <span>{item.question}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 text-slate-500" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-500" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 bg-slate-50/50 p-4 text-xs text-slate-600 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
