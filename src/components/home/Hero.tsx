import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight, Sparkles, Trophy, CheckCircle2, Play, Flame, Shield, ArrowUpRight } from 'lucide-react';
import { FormatBadge } from '../common/FormatBadge';

export const Hero: React.FC = () => {
  const { setActiveView, setSelectedCourseId, user, addXP, hasProfile, requireAuthForAction, openAuthModal } = useApp();
  const [selectedDemoChoice, setSelectedDemoChoice] = useState<number | null>(null);
  const [hasAnsweredDemo, setHasAnsweredDemo] = useState(false);

  const handleDemoSubmit = (idx: number) => {
    setSelectedDemoChoice(idx);
    setHasAnsweredDemo(true);
    if (idx === 1) {
      addXP(15, 'Interactive Checkpoint Cleared! +15 XP');
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-black/20 pt-12 pb-16 lg:pt-20 lg:pb-24 text-white shadow-inner bg-slate-950">
      {/* LAYER 0: Background Hero Image */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-black">
        <img
          src="/hero_banner.jpg"
          alt="Binpack collector and truck at sunrise"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-95 brightness-95 transition-opacity duration-300"
          style={{ opacity: 0.95, filter: 'brightness(0.95)' }}
        />
      </div>

      {/* LAYER 1: Solid black background overlay with 35% opacity */}
      <div 
        className="absolute inset-0 z-[1] bg-black opacity-35 pointer-events-none" 
        style={{ backgroundColor: '#000000', opacity: 0.35 }}
      />

      {/* LAYER 2: Subtle gradient over text area to ensure readability */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/40 via-black/10 to-transparent pointer-events-none" />

      {/* LAYER 3: Interactive and textual content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Dynamic Personalized Eyebrow / Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-xs font-bold text-white shadow-xs backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#a5f8a0] animate-pulse" />
              <span>
                {hasProfile && (user?.enrolledCourseIds?.length || 0) > 0
                  ? `Welcome back, ${user?.name ? user.name.split(' ')[0] : 'Learner'} • 7-Day Active Streak 🔥`
                  : hasProfile
                  ? `Welcome, ${user?.name ? user.name.split(' ')[0] : 'Learner'} • Binpack Circular Academy`
                  : '🌱 Official Binpack Circular Academy • Overview Mode'}
              </span>
            </div>

            {/* Main Headline with Binpack Core Philosophy */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] drop-shadow-xs">
              WASTE IS A RESOURCE. <br />
              <span className="text-[#a5f8a0]">
                NOT A BURDEN.
              </span> <br />
              LEARN & SCALE.
            </h1>

            {/* Supporting Copy from binpack.co.za */}
            <p className="max-w-xl text-base sm:text-lg text-white/90 leading-relaxed font-normal">
              We lead the global transition towards greener, more efficient waste solutions. Master circular economy operations, BinpackR collector logistics, municipal IoT telemetry, and corporate ESG reporting.
            </p>

            {/* Binpack Platform Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="rounded-full bg-white/20 border border-white/35 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                BinpackR • On-Demand
              </span>
              <span className="rounded-full bg-white/20 border border-white/35 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                BinpackM • Municipal AI
              </span>
              <span className="rounded-full bg-white/20 border border-white/35 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                BinpackE • Enterprise ESG
              </span>
              <span className="rounded-full bg-white/20 border border-white/35 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                Certified Packages
              </span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                id="hero-explore-courses-btn"
                onClick={() => {
                  requireAuthForAction(
                    () => setActiveView('courses'),
                    'Create a profile or log in to access accredited courses and lesson materials.'
                  );
                }}
                className="flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-[#176127] hover:bg-emerald-50 transition shadow-lg hover:scale-[1.02] active:scale-[0.99]"
              >
                <span>EXPLORE COURSES</span>
                <ArrowRight className="h-4 w-4 text-[#229938]" />
              </button>

              <button
                id="hero-view-events-btn"
                onClick={() => {
                  requireAuthForAction(
                    () => setActiveView('events'),
                    'Create a profile or log in to purchase tickets for circular summits and workshops.'
                  );
                }}
                className="flex items-center gap-2 rounded-xl border-2 border-white/80 bg-white/10 backdrop-blur-xs px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition shadow-sm"
              >
                <span>CIRCULAR SUMMITS</span>
                <ArrowUpRight className="h-4 w-4 text-white" />
              </button>
            </div>

            {/* Key Trust Badges */}
            <div className="grid grid-cols-3 gap-4 rounded-2xl border border-white/25 bg-black/15 backdrop-blur-md p-4 max-w-lg text-xs text-white shadow-xs">
              <div>
                <span className="block text-xl font-black text-white">1,420+ Tonnes</span>
                <span className="text-emerald-100 text-[11px] font-medium">Diverted from Landfill</span>
              </div>
              <div className="border-x border-white/20 px-2">
                <span className="block text-xl font-black text-white">450+ Certified</span>
                <span className="text-emerald-100 text-[11px] font-medium">Drivers & Collectors</span>
              </div>
              <div>
                <span className="block text-xl font-black text-white">ISO 14001</span>
                <span className="text-emerald-100 text-[11px] font-medium">Verified Credentials</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Ecosystem Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative overflow-hidden rounded-none border-l-4 border-l-[#FFD100] border-t border-r border-b border-blue-900/40 bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] p-5 sm:p-6 shadow-2xl text-white">
              {/* Subtle ambient colorful flares */}
              <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#009FE3]/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#229938]/15 blur-3xl" />
              
              {/* Header preview of active learning card */}
              <div className="relative z-10 flex items-center justify-between border-b border-blue-900/40 pb-3">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#229938] animate-pulse" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Interactive Activity Checkpoint
                  </span>
                </div>
                <span className="rounded-none bg-[#FFD100]/15 border border-[#FFD100]/40 px-2.5 py-0.5 text-[10px] font-bold text-[#FFD100]">
                  +15 XP AVAILABLE
                </span>
              </div>

              {/* Scenario interactive test in hero */}
              <div className="relative z-10 mt-4 space-y-3">
                <div className="rounded-none bg-blue-950/70 p-4 border border-blue-800/40">
                  <span className="text-[11px] font-bold text-[#FFD100] uppercase tracking-wider block">
                    Scenario: The ZWL Equation in Practice
                  </span>
                  <p className="mt-1 text-xs text-slate-200 font-medium leading-relaxed">
                    "A municipality deploys a new digital recycling app and automated sorting lines, but skips informal reclaimer consultations and SOP design. What happens?"
                  </p>
                </div>

                {/* Options */}
                <div className="space-y-2">
                  {[
                    { text: 'A. Technology solves operational and human resistance automatically', isCorrect: false },
                    { text: 'B. The intervention lands on unprepared ground, stalling without people and process groundwork', isCorrect: true },
                    { text: 'C. Reclaimers immediately adopt the app without training or buyback incentives', isCorrect: false }
                  ].map((choice, idx) => {
                    const isSelected = selectedDemoChoice === idx;
                    let optionClass = 'border-blue-900/50 bg-[#0e1f36]/80 text-slate-200 hover:border-[#009FE3] hover:bg-[#122846]';
                    if (hasAnsweredDemo) {
                      if (choice.isCorrect) {
                        optionClass = 'border-[#229938] bg-emerald-900/60 text-white font-semibold ring-1 ring-[#229938]';
                      } else if (isSelected && !choice.isCorrect) {
                        optionClass = 'border-rose-500/60 bg-rose-950/50 text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleDemoSubmit(idx)}
                        disabled={hasAnsweredDemo}
                        className={`w-full text-left rounded-none border p-3 text-xs transition flex items-center justify-between ${optionClass}`}
                      >
                        <span>{choice.text}</span>
                        {hasAnsweredDemo && choice.isCorrect && (
                          <CheckCircle2 className="h-4 w-4 text-[#229938] shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Feedback state */}
                {hasAnsweredDemo && (
                  <div className="rounded-none border border-emerald-500/40 bg-emerald-950/60 p-3.5 text-xs text-white animate-in fade-in">
                    <p className="font-bold flex items-center gap-1.5 text-emerald-300">
                      <Sparkles className="h-4 w-4 text-[#229938]" />
                      Correct! People + Process + Technology = Zero Waste To Landfill.
                    </p>
                    <p className="text-[11px] text-slate-200 mt-1">
                      Technology deployed without people and process groundwork is the most common failure pattern across African waste systems. Course 1 teaches human-centred transformation design.
                    </p>
                  </div>
                )}
              </div>

              {/* Floating mini stats pill */}
              <div className="relative z-10 mt-4 rounded-none border border-blue-900/40 bg-[#0b1728]/70 p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-none bg-amber-500/20 border border-amber-400/30 text-amber-400">
                    <Flame className="h-5 w-5 fill-amber-400" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white">
                      {(user?.streakDays || 0) > 0 ? `${user.streakDays}-Day Streak Active` : 'Fresh Start • Scratch'}
                    </span>
                    <span className="text-[10px] text-slate-300 font-semibold block">
                      Level {user?.level || 1} • {user?.xp || 0} XP
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (!hasProfile) {
                      openAuthModal('signup', 'Create a profile to enroll in courses, access interactive modules, and earn credentials.');
                      return;
                    }
                    if ((user?.enrolledCourseIds || []).length > 0) {
                      setSelectedCourseId(user.enrolledCourseIds[0]);
                      setActiveView('player');
                    } else {
                      setActiveView('courses');
                    }
                  }}
                  className="rounded-none bg-[#229938] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1a7b2e] transition shadow-xs"
                >
                  {!hasProfile
                    ? 'Create Profile →'
                    : (user?.enrolledCourseIds || []).length > 0
                    ? 'Resume Lesson →'
                    : 'Start from Scratch →'}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
