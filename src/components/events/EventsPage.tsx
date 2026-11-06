import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { EventCard } from './EventCard';
import { Calendar, Search, MapPin, SlidersHorizontal, Sparkles } from 'lucide-react';
import { FormatBadge } from '../common/FormatBadge';

export const EventsPage: React.FC = () => {
  const { events } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');

  const cities = ['All', 'Johannesburg', 'Cape Town', 'Nairobi'];

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (
        searchTerm &&
        !e.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !e.venue.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !e.locationCity.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false;
      }
      if (selectedFormat !== 'All' && e.format !== selectedFormat) {
        return false;
      }
      if (selectedCity !== 'All' && e.locationCity !== selectedCity) {
        return false;
      }
      return true;
    });
  }, [events, searchTerm, selectedFormat, selectedCity]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#edf2ee] via-[#ebf0ec] to-[#e4eae5] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Banner */}
        <div className="relative overflow-hidden rounded-none bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] border-l-4 border-l-[#FFD100] p-6 sm:p-8 lg:p-10 text-white shadow-xl mb-8">
          {/* Subtle ambient colorful flares */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#009FE3]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#229938]/15 blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              <Calendar className="h-3.5 w-3.5 text-[#FFD100]" />
              <span>CIRCULAR WORKSHOPS & SUMMITS</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              EVENT TICKETING MARKETPLACE
            </h1>
            <p className="text-xs sm:text-sm text-slate-200/90 mt-2 max-w-2xl leading-relaxed">
              Secure digital tickets for in-person masterclasses, physical workshops, and hybrid interactive conferences. Receive verified QR-code entry passes and delegate materials immediately upon checkout.
            </p>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs mb-8">
          {/* Search */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-emerald-600" />
            <input
              id="events-search-input"
              type="text"
              placeholder="Search by city, venue, or topic..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-emerald-100 bg-emerald-50/30 py-2 pl-9 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* Format filter */}
            <div className="flex items-center gap-1.5">
              {['All', 'in-person', 'hybrid'].map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setSelectedFormat(fmt)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition ${
                    selectedFormat === fmt
                      ? 'bg-sky-700 text-white font-bold shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {fmt === 'All' ? 'All Formats' : fmt}
                </button>
              ))}
            </div>

            {/* City filter */}
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-sky-600 focus:outline-none shadow-sm"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city === 'All' ? 'All Cities' : city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Event Cards Grid */}
        {filteredEvents.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <Calendar className="mx-auto h-12 w-12 text-slate-400 mb-3" />
            <h3 className="text-base font-bold text-slate-900">No events found matching your criteria</h3>
            <p className="text-xs text-slate-600 mt-1">Try resetting the city or format filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
