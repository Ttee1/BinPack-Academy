import React from 'react';
import { Course } from '../../types';
import { FormatBadge, formatCurrency } from '../common/FormatBadge';
import { Clock, BookOpen, MapPin, Calendar, ArrowRight, Ticket } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  isCohortUpcoming,
  isEarlyBirdActive,
  getActiveCohortPrice,
  COURSE_NORMAL_PRICE,
  EARLY_BIRD_BANNER_TEXT
} from '../../data/mockData';

interface CourseCardProps {
  course: Course;
  featured?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, featured = false }) => {
  const { setActiveView, setSelectedCourseId, addToCart, isEnrolled, requireAuthForAction } = useApp();

  const handleCardClick = () => {
    requireAuthForAction(() => {
      setSelectedCourseId(course.id);
      setActiveView('course-detail');
    }, `Create a profile to access full courses, lesson outlines, and registration options.`);
  };

  const isZwlCourse = course.id.startsWith('course-zwl-');
  const earlyBirdActive = isZwlCourse && isEarlyBirdActive();
  const effectivePrice = isZwlCourse
    ? getActiveCohortPrice()
    : course.ticketTypes?.[0]?.price || course.price;
  const effectiveNormalPrice = earlyBirdActive ? COURSE_NORMAL_PRICE : course.originalPrice;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isEnrolled(course.id)) {
      requireAuthForAction(() => {
        setSelectedCourseId(course.id);
        setActiveView('player');
      }, `Please sign in or create a profile to enter the classroom for ${course.title}.`);
      return;
    }

    requireAuthForAction(() => {
      const defaultTicket = course.ticketTypes?.[0];
      addToCart({
        type: 'course',
        productId: course.id,
        title: course.title,
        format: course.format,
        price: effectivePrice,
        image: course.coverImage,
        ticketTypeName: defaultTicket?.name || 'FULL 5-DAY COURSE PASS',
        eventDate: course.date,
        venue: course.venue,
        quantity: 1
      });
    }, `Create a profile or sign in to add tickets to your cart.`);
  };

  const handleLearnOrBook = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isEnrolled(course.id)) {
      requireAuthForAction(() => {
        setSelectedCourseId(course.id);
        setActiveView('player');
      }, `Please sign in or create a profile to enter the classroom for ${course.title}.`);
      return;
    }

    requireAuthForAction(() => {
      const defaultTicket = course.ticketTypes?.[0];
      addToCart({
        type: 'course',
        productId: course.id,
        title: course.title,
        format: course.format,
        price: effectivePrice,
        image: course.coverImage,
        ticketTypeName: defaultTicket?.name || 'FULL 5-DAY COURSE PASS',
        eventDate: course.date,
        venue: course.venue,
        quantity: 1
      });
      setActiveView('checkout');
    }, `Create a profile or log in to register and access course materials.`);
  };

  const badgeStyles: Record<string, string> = {
    'BEST SELLER': 'bg-amber-100 text-amber-900 border border-amber-300 font-bold',
    'NEW': 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold',
    'POPULAR': 'bg-sky-100 text-sky-900 border border-sky-300 font-bold',
    'LIMITED': 'bg-rose-100 text-rose-900 border border-rose-300 font-bold',
    'ASSOCIATE TIER': 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold',
    'PRACTITIONER TIER': 'bg-amber-100 text-amber-900 border border-amber-300 font-bold'
  };

  const isZwlCard =
    course.id === 'course-zwl-individuals' ||
    course.id === 'course-zwl-municipalities' ||
    course.id === 'course-zwl-private-sector';

  const nextUpcomingCohort = course.upcomingCohorts?.find((c) =>
    isCohortUpcoming(c.endIsoDate, c.isoDate)
  );
  const displayCohortDate =
    course.endIsoDate && !isCohortUpcoming(course.endIsoDate, course.isoDate) && nextUpcomingCohort
      ? nextUpcomingCohort.dates
      : course.date;

  return (
    <div
      id={`course-card-${course.id}`}
      onClick={handleCardClick}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer ${
        isZwlCard
          ? 'border-l-4 border-l-[#FFD100] border-slate-200/90 hover:border-slate-300'
          : 'border-slate-200/90 hover:border-slate-300'
      }`}
    >
      {/* Cover Image with Zoom Effect */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200">
        <img
          src={course.coverImage}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <FormatBadge format={course.format} size="sm" />
          {course.badge && (
            <span
              className={`rounded-md px-2 py-0.5 text-[10px] uppercase tracking-wider shadow-sm ${
                badgeStyles[course.badge] || 'bg-slate-100 text-slate-800 border border-slate-200'
              }`}
            >
              {course.badge}
            </span>
          )}
        </div>

        {/* Category Pill on Image Bottom */}
        <div className="absolute bottom-2.5 left-3 flex items-center gap-2">
          <span className="rounded bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800 shadow-sm">
            {course.category}
          </span>
          <span className="rounded bg-slate-900/80 px-1.5 py-0.5 text-[9px] font-semibold text-white border border-slate-700/50 flex items-center gap-1">
            <BookOpen className="h-2.5 w-2.5 text-amber-400" />
            Reading Guide + Toolkit
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div
        className={`flex flex-1 flex-col justify-between p-5 ${
          isZwlCard ? 'bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] text-white' : ''
        }`}
      >
        <div>
          <h3
            className={`text-sm font-bold line-clamp-2 transition-colors leading-snug ${
              isZwlCard
                ? 'text-white'
                : 'text-slate-900 group-hover:text-emerald-700'
            }`}
          >
            {course.title}
          </h3>
          <p
            className={`mt-2 text-xs line-clamp-2 leading-relaxed ${
              isZwlCard ? 'text-slate-200/90' : 'text-slate-600'
            }`}
          >
            {course.shortDescription}
          </p>

          {/* Physical Venue & Date row */}
          {course.venue && (
            <div
              className={`mt-3.5 rounded-xl border p-2.5 text-[11px] space-y-1 ${
                isZwlCard
                  ? 'border-blue-900/60 bg-[#0a1626]/70 text-slate-200'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div
                className={`flex items-center gap-1.5 font-medium truncate ${
                  isZwlCard ? 'text-slate-200' : 'text-slate-700'
                }`}
              >
                <MapPin
                  className={`h-3 w-3 shrink-0 ${
                    isZwlCard ? 'text-white' : 'text-emerald-700'
                  }`}
                />
                <span className="truncate">{course.venue}</span>
              </div>
              <div
                className={`flex items-center justify-between text-[10px] ${
                  isZwlCard ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                <span className="flex items-center gap-1">
                  <Calendar
                    className={`h-2.5 w-2.5 ${
                      isZwlCard ? 'text-white' : 'text-sky-600'
                    }`}
                  />
                  {displayCohortDate}
                </span>
                <span
                  className={`font-semibold ${
                    isZwlCard ? 'text-[#FFD100]' : 'text-emerald-800'
                  }`}
                >
                  {course.locationCity}
                </span>
              </div>
            </div>
          )}

          {/* Metrics bar */}
          <div
            className={`mt-3.5 flex flex-wrap items-center gap-3 border-t pt-3 text-[11px] ${
              isZwlCard
                ? 'border-blue-900/40 text-slate-300'
                : 'border-slate-100 text-slate-500'
            }`}
          >
            <div className="flex items-center gap-1">
              <BookOpen
                className={`h-3.5 w-3.5 ${
                  isZwlCard ? 'text-white' : 'text-slate-400'
                }`}
              />
              <span className={isZwlCard ? 'text-slate-200' : ''}>
                {course.modules?.length || 0} Modules
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Clock
                className={`h-3.5 w-3.5 ${
                  isZwlCard ? 'text-white' : 'text-slate-400'
                }`}
              />
              <span className={isZwlCard ? 'text-slate-200' : ''}>
                {course.durationHours} Hours
              </span>
            </div>
          </div>
        </div>

        {/* Early bird banner (auto-hides from 1 Feb 2027) */}
        {earlyBirdActive && (
          <div
            className={`mt-3 rounded-xl px-2.5 py-2 text-[11px] font-semibold leading-snug border ${
              isZwlCard
                ? 'bg-[#FFD100]/15 border-[#FFD100]/40 text-[#FFD100]'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            {EARLY_BIRD_BANNER_TEXT}
          </div>
        )}

        {/* Price & Action Row */}
        <div
          className={`mt-4 flex items-center justify-between gap-2 border-t pt-3 ${
            isZwlCard ? 'border-blue-900/40' : 'border-slate-100'
          }`}
        >
          <div>
            <div className="flex items-baseline gap-1.5">
              <span
                className={`text-base font-extrabold whitespace-nowrap ${
                  isZwlCard ? 'text-white' : 'text-slate-900'
                }`}
              >
                {formatCurrency(effectivePrice)}
              </span>
              {effectiveNormalPrice && (
                <span className="text-xs line-through text-slate-400 whitespace-nowrap">
                  {formatCurrency(effectiveNormalPrice)}
                </span>
              )}
            </div>
            <span
              className={`text-[10px] font-semibold block ${
                isZwlCard ? 'text-[#FFD100]' : 'text-emerald-700'
              }`}
            >
              5-Day Course, Lunch, Workbook &amp; Cert
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleQuickAdd}
              id={`quick-cart-btn-${course.id}`}
              className={`rounded-xl border p-2 transition ${
                isZwlCard
                  ? 'border-blue-900 bg-blue-950/60 text-white hover:bg-blue-900'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-600 hover:text-emerald-700 hover:bg-emerald-50'
              }`}
              title={isEnrolled(course.id) ? 'Continue Learning' : 'Book Ticket'}
            >
              <Ticket
                className={`h-3.5 w-3.5 ${
                  isZwlCard ? 'text-white' : 'text-emerald-700'
                }`}
              />
            </button>
            <button
              onClick={handleLearnOrBook}
              id={`learn-or-book-btn-${course.id}`}
              className="flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold text-white bg-[#229938] hover:bg-[#1db43b] transition-colors shadow-sm"
            >
              <span>
                {isEnrolled(course.id) ? 'LEARN' : 'TICKETS'}
              </span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
