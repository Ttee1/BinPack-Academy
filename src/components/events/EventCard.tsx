import React from 'react';
import { TrainingEvent } from '../../types';
import { FormatBadge, formatCurrency } from '../common/FormatBadge';
import { Calendar, MapPin, Clock, Ticket, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  isEarlyBirdActive,
  getActiveCohortPrice,
  COURSE_NORMAL_PRICE,
  EARLY_BIRD_BANNER_TEXT
} from '../../data/mockData';

interface EventCardProps {
  event: TrainingEvent;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const { setActiveView, setSelectedEventId, requireAuthForAction, tickets } = useApp();

  const isZwlCohort = !!event.courseId?.startsWith('course-zwl-');
  const earlyBirdActive = isZwlCohort && isEarlyBirdActive();
  const minPrice = isZwlCohort
    ? getActiveCohortPrice()
    : event.ticketTypes?.length
    ? Math.min(...event.ticketTypes.map((t) => t.price))
    : 0;
  const bookedForEvent = (tickets || []).filter((t) => t.eventId === event.id && t.status !== 'CANCELLED').length;
  const baseCapacity = event.capacity ?? 25;
  const totalAvailable = Math.max(0, baseCapacity - bookedForEvent);

  const handleClick = () => {
    requireAuthForAction(() => {
      setSelectedEventId(event.id);
      setActiveView('event-detail');
    }, `Create a profile to purchase tickets and register for ${event.title}.`);
  };

  return (
    <div
      id={`event-card-${event.id}`}
      onClick={handleClick}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md cursor-pointer"
    >
      {/* Event Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200">
        <img
          src={event.coverImage}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <FormatBadge format={event.format} size="sm" />
          <span className="flex items-center gap-1 rounded-md bg-white/95 border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700 shadow-sm">
            <Ticket className="h-3 w-3 text-sky-700" />
            {totalAvailable} spots left
          </span>
        </div>

        {/* City tag */}
        <div className="absolute bottom-2.5 left-3 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-white drop-shadow-sm">
          <MapPin className="h-3.5 w-3.5 text-sky-300" />
          <span>{event.locationCity}</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-sky-700 transition-colors leading-snug">
            {event.title}
          </h3>
          <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {event.shortDescription}
          </p>

          <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-700">
            <div className="flex items-center gap-2 text-slate-800 font-medium">
              <Calendar className="h-3.5 w-3.5 text-sky-600 shrink-0" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-[11px]">
              <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-[11px]">
              <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{event.venue}</span>
            </div>
          </div>
        </div>

        {/* Early bird note */}
        {earlyBirdActive && (
          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-2 text-[11px] font-semibold text-amber-900 leading-snug">
            {EARLY_BIRD_BANNER_TEXT}
          </div>
        )}

        {/* Price & Action */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <div>
            <span className="text-[10px] uppercase font-semibold text-slate-500 block">
              {earlyBirdActive ? 'Early Bird Fee' : 'Full 5-Day Course Fee'}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold text-slate-900 whitespace-nowrap">
                {formatCurrency(minPrice)}
              </span>
              {earlyBirdActive && (
                <span className="text-xs line-through text-slate-400 whitespace-nowrap">
                  {formatCurrency(COURSE_NORMAL_PRICE)}
                </span>
              )}
            </div>
          </div>

          <button
            className="flex items-center gap-1.5 rounded-xl bg-[#1a7b2e] hover:bg-[#229938] px-3.5 py-2 text-xs font-bold text-white transition-colors shadow-sm"
          >
            <span>VIEW EVENT</span>
            <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
