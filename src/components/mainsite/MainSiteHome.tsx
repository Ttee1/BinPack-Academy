import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { ScrollReelTestimonials, ScrollReelTestimonial } from '@/components/ui/scroll-reel-testimonials';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../common/ScrollReveal';
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Recycle,
  CheckCircle2,
  Users,
  Award,
  Phone,
  Mail,
  MapPin,
  TrendingUp,
  Cpu,
  Building2,
  Globe2,
  Quote,
  Star,
  Clock,
  Send
} from 'lucide-react';

const BINPACK_TESTIMONIALS: ScrollReelTestimonial[] = [
  {
    quote:
      "It's user friendly design makes all activities effortless. Every feature is built to make the process transparent. BinpackR has made recycling more accessible, efficient and rewarding.",
    author: "Sipho • Registered Driver & Hauler, Gauteng",
    image:
      "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=80",
    alt: "Portrait of Sipho, Registered Driver & Hauler",
  },
  {
    quote:
      "Using BinpackR has completely changed the way I deal with both my recyclables and waste at home. The convenience of scheduling pickups and tracking waste through the app makes the entire process effortless.",
    author: "Lauren • Homeowner & Resident, Johannesburg",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80",
    alt: "Portrait of Lauren, Johannesburg Resident",
  },
  {
    quote:
      "As a waste collector using the BinpackR mobile platform, the experience has been transformative. The efficiency of the payment system stands out — there’s no need to wait until the end of the month.",
    author: "James • Waste Collector & Transporter",
    image:
      "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&w=400&q=80",
    alt: "Portrait of James, Transporter",
  },
  {
    quote:
      "BinpackM gives our municipal team real-time telemetry on bin fill levels across the metro area. Route dispatch is 34% faster, reducing fuel overhead and overflow incidents.",
    author: "Naledi M. • Municipal Waste Operations Lead",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    alt: "Portrait of Naledi, Municipal Operations Lead",
  },
  {
    quote:
      "BinpackE enabled our logistics distribution facilities to track, divert, and verify tons of packaging waste with auditable chain-of-custody certificates for ESG compliance.",
    author: "David K. • Commercial ESG & Logistics Director",
    image:
      "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?auto=format&fit=crop&w=400&q=80",
    alt: "Portrait of David, ESG & Logistics Director",
  },
];

export const MainSiteHome: React.FC = () => {
  const { setActiveView, addToast } = useApp();

  // Callback form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: 'Driver Inquiry',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Quick driver estimator state
  const [driverVehicle, setDriverVehicle] = useState<'bakkie' | 'truck' | 'cart'>('bakkie');
  const [dailyLoads, setDailyLoads] = useState<number>(4);

  const estimatedWeeklyEarnings =
    driverVehicle === 'truck'
      ? dailyLoads * 850 * 5
      : driverVehicle === 'bakkie'
      ? dailyLoads * 450 * 5
      : dailyLoads * 220 * 5;

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      addToast('Missing Details', 'Please provide at least your name and phone number.', 'error');
      return;
    }
    setFormSubmitted(true);
    addToast('Inquiry Submitted', 'Thank you! Our operations desk will call you back shortly.', 'success');
  };

  return (
    <div className="bg-[#edf1ed] text-slate-900 overflow-x-hidden selection:bg-[#229938] selection:text-white">
      {/* =========================================================================
          HERO BANNER SECTION (Faithful recreation of binpack.co.za hero)
          ========================================================================= */}
      <section className="relative overflow-visible bg-slate-950 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-20 border-b border-black/20">
        {/* Background Hero Image with Recycling Collectors & Black Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/hero_banner.jpg"
            alt="Binpack recycling collection team"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-90 brightness-95"
          />
          {/* Black Gradient Overlay with same opacity effect so image is visible */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/75 to-black/90 pointer-events-none" />
          <div className="absolute inset-0 bg-radial from-transparent to-black/20 pointer-events-none" />
        </div>

        {/* Hero Text Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-6 drop-shadow-sm">
            Waste is a <span className="text-[#88dc9e]">resource</span>, not a burden.
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-emerald-50/95 leading-relaxed font-normal max-w-2xl mx-auto mb-8 drop-shadow-xs">
            We aspire to lead the global transition towards greener, more efficient waste solutions that enhance the quality of life and preserve the planet for future generations.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-10">
            <button
              id="hero-become-driver-btn"
              onClick={() => setActiveView('driver-hub')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#145022] shadow-md hover:bg-emerald-50 transition transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <Truck className="h-4 w-4 text-[#229938]" />
              Become a Driver / Hauler
            </button>

            <button
              id="hero-explore-academy-btn"
              onClick={() => setActiveView('academy')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/80 bg-white/15 backdrop-blur-md px-6 py-3.5 text-sm font-bold text-white shadow-xs hover:bg-white hover:text-[#145022] transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Award className="h-4 w-4 text-[#88dc9e]" />
              Enter Binpack Academy
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-emerald-100/90 border-t border-white/15 pt-6 max-w-2xl mx-auto">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FFD100] shadow-xs" />
              <span>Soweto &amp; Gauteng Operational Hub</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#009FE3] shadow-xs" />
              <span>UN SDGs 1, 11, 12 &amp; 13 Aligned</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#229938] shadow-xs" />
              <span>100% Real-Time Driver Payouts</span>
            </div>
          </div>
        </div>

        {/* Mobile UI Image Hovering across the boundary between Hero and White section below */}
        <div className="relative z-30 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-4 sm:mt-8 lg:mt-12 -mb-32 sm:-mb-48 md:-mb-64 lg:-mb-80 pointer-events-auto">
          <ScrollReveal direction="up" delay={0.2} duration={0.8} scale={true}>
            <div className="animate-float-gentle transition-transform duration-500 hover:scale-[1.015] flex justify-center">
              <img
                src="/assets/aistudio/home_banner.png"
                alt="Binpack Mobile Application Suite"
                referrerPolicy="no-referrer"
                className="w-full max-w-4xl lg:max-w-5xl h-auto drop-shadow-[0_25px_35px_rgba(0,0,0,0.35)] select-none"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    'https://binpack.co.za/wp-content/uploads/2026/01/home_banner-1-1024x548.png';
                }}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================================================
          SOLUTIONS & PRODUCTS SECTION (BinpackR, BinpackM, BinpackE in White Space)
          ========================================================================= */}
      <section className="relative z-10 bg-white pt-36 sm:pt-52 md:pt-68 lg:pt-84 pb-16 sm:pb-24 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* 3 Core Pillars matching card.jpg reference style */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-8 lg:gap-10 pt-10 sm:pt-14 mb-16 sm:mb-20 items-stretch" staggerDelay={0.15}>
            {/* BinPackR Card */}
            <StaggerItem className="h-full">
            <div className="group relative flex flex-col justify-between rounded-none bg-[#f1f4f5] border border-slate-200/90 border-t-4 border-t-[#009FE3] px-6 sm:px-8 pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 text-slate-900 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 h-full">
              {/* Protruding Circular Logo Badge at Top-Left */}
              <div
                className="absolute -top-10 -left-3 sm:-top-12 sm:-left-5 z-20 size-24 sm:size-28 lg:size-32 rounded-full bg-white border-[7px] sm:border-[8px] border-[#f1f4f5] ring-1 ring-cyan-200 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300 select-none"
                aria-hidden="true"
              >
                <img
                  src="/assets/logos/binpack-r.png"
                  alt="BinPackR logo"
                  className="h-16 w-16 sm:h-20 sm:w-20 object-contain p-1"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/img-1-1.png';
                  }}
                />
              </div>

              {/* Card Body Content */}
              <div className="w-full flex flex-col items-center text-center">
                {/* Category Subtitle */}
                <p className="text-[#0082CA] text-sm sm:text-base font-bold tracking-wide text-center mb-6">
                  Residents &amp; Households
                </p>

                {/* Main Heading */}
                <h3 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight text-center mb-6">
                  BinPackR
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center max-w-[270px] mx-auto mb-10 sm:mb-12 font-normal">
                  BinpackR is an innovative mobile application designed specifically for residents.
                </p>

                {/* Key Highlight */}
                <p className="text-slate-900 text-sm sm:text-base font-semibold text-center mb-8 sm:mb-10">
                  On-Demand Recycling Pickups
                </p>
              </div>

              {/* Pill Button */}
              <div className="w-full flex justify-center">
                <button
                  id="pillar-binpackr-btn"
                  onClick={() => setActiveView('binpackr')}
                  className="w-full max-w-[230px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#006735] hover:bg-[#00522b] px-7 py-3 sm:py-3.5 text-sm sm:text-base font-bold text-white shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-5 w-5 text-white stroke-[2.5]" />
                </button>
              </div>
            </div>
            </StaggerItem>

            {/* BinPackM Card */}
            <StaggerItem className="h-full">
            <div className="group relative flex flex-col justify-between rounded-none bg-[#f1f4f5] border border-slate-200/90 border-t-4 border-t-[#F37021] px-6 sm:px-8 pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 text-slate-900 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 h-full">
              {/* Protruding Circular Logo Badge at Top-Left */}
              <div
                className="absolute -top-10 -left-3 sm:-top-12 sm:-left-5 z-20 size-24 sm:size-28 lg:size-32 rounded-full bg-white border-[7px] sm:border-[8px] border-[#f1f4f5] ring-1 ring-amber-200 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300 select-none"
                aria-hidden="true"
              >
                <img
                  src="/assets/logos/binpack-m.png"
                  alt="BinPackM logo"
                  className="h-16 w-16 sm:h-20 sm:w-20 object-contain p-1"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/img-2-1.png';
                  }}
                />
              </div>

              {/* Card Body Content */}
              <div className="w-full flex flex-col items-center text-center">
                {/* Category Subtitle */}
                <p className="text-[#D95B11] text-sm sm:text-base font-bold tracking-wide text-center mb-6">
                  Municipalities &amp; Smart Cities
                </p>

                {/* Main Heading */}
                <h3 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight text-center mb-6">
                  BinPackM
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center max-w-[270px] mx-auto mb-10 sm:mb-12 font-normal">
                  BinpackM offers comprehensive waste management systems tailored for municipalities.
                </p>

                {/* Key Highlight */}
                <p className="text-slate-900 text-sm sm:text-base font-semibold text-center mb-8 sm:mb-10">
                  IoT Ultrasonic Bin Telemetry
                </p>
              </div>

              {/* Pill Button */}
              <div className="w-full flex justify-center">
                <button
                  id="pillar-binpackm-btn"
                  onClick={() => setActiveView('binpackm')}
                  className="w-full max-w-[230px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#006735] hover:bg-[#00522b] px-7 py-3 sm:py-3.5 text-sm sm:text-base font-bold text-white shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-5 w-5 text-white stroke-[2.5]" />
                </button>
              </div>
            </div>
            </StaggerItem>

            {/* BinPackE Card */}
            <StaggerItem className="h-full">
            <div className="group relative flex flex-col justify-between rounded-none bg-[#f1f4f5] border border-slate-200/90 border-t-4 border-t-[#E6007E] px-6 sm:px-8 pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 text-slate-900 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 h-full">
              {/* Protruding Circular Logo Badge at Top-Left */}
              <div
                className="absolute -top-10 -left-3 sm:-top-12 sm:-left-5 z-20 size-24 sm:size-28 lg:size-32 rounded-full bg-white border-[7px] sm:border-[8px] border-[#f1f4f5] ring-1 ring-pink-200 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300 select-none"
                aria-hidden="true"
              >
                <img
                  src="/assets/logos/binpack-e.png"
                  alt="BinPackE logo"
                  className="h-16 w-16 sm:h-20 sm:w-20 object-contain p-1"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/img-3.png';
                  }}
                />
              </div>

              {/* Card Body Content */}
              <div className="w-full flex flex-col items-center text-center">
                {/* Category Subtitle */}
                <p className="text-[#C30068] text-sm sm:text-base font-bold tracking-wide text-center mb-6">
                  Large Commercial Enterprises
                </p>

                {/* Main Heading */}
                <h3 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight text-center mb-6">
                  BinPackE
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center max-w-[270px] mx-auto mb-10 sm:mb-12 font-normal">
                  BinpackE is specifically crafted for large commercial enterprises that are keen on aligning their waste management processes.
                </p>

                {/* Key Highlight */}
                <p className="text-slate-900 text-sm sm:text-base font-semibold text-center mb-8 sm:mb-10">
                  Scope 3 Diversion Audits
                </p>
              </div>

              {/* Pill Button */}
              <div className="w-full flex justify-center">
                <button
                  id="pillar-binpacke-btn"
                  onClick={() => setActiveView('binpacke')}
                  className="w-full max-w-[230px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#006735] hover:bg-[#00522b] px-7 py-3 sm:py-3.5 text-sm sm:text-base font-bold text-white shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-5 w-5 text-white stroke-[2.5]" />
                </button>
              </div>
            </div>
            </StaggerItem>
          </StaggerContainer>

          {/* =========================================================================
              FEATURED ACADEMY HIGHLIGHT BANNER
              ========================================================================= */}
          <ScrollReveal direction="up" delay={0.1} className="relative mt-8 sm:mt-12">
            <div className="relative overflow-hidden rounded-none bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] p-8 sm:p-10 lg:p-12 text-white shadow-xl border-l-4 border-l-[#FFD100]">
              {/* Subtle ambient colorful flares */}
              <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#009FE3]/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#229938]/15 blur-3xl" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Content */}
                <div className="lg:col-span-8 space-y-4 text-left">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                    Binpack Academy: Training Leaders for the Circular Economy
                  </h3>

                  <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed max-w-2xl">
                    Explore accredited zero-waste-to-landfill courses, interactive diagnostic toolkits, and practitioner masterclasses designed for community champions, municipal officers, and ESG sustainability managers.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-white pt-2">
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#009FE3] shadow-xs" />
                      <span className="font-medium text-slate-200">12+ Specialized Modules</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FFD100] shadow-xs" />
                      <span className="font-medium text-slate-200">Digital Certificates</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#E6007E] shadow-xs" />
                      <span className="font-medium text-slate-200">In-Person Field Workshops</span>
                    </span>
                  </div>
                </div>

                {/* Right Stacked Action Buttons */}
                <div className="lg:col-span-4 flex flex-col gap-3.5 justify-center w-full max-w-xs mx-auto lg:mx-0 lg:ml-auto">
                  <button
                    id="home-banner-browse-courses"
                    onClick={() => setActiveView('courses')}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#229938] hover:bg-[#1db43b] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <Award className="h-4 w-4" />
                    <span>Browse Academy Courses</span>
                  </button>
                  <button
                    id="home-banner-view-events"
                    onClick={() => setActiveView('events')}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#229938] hover:bg-[#1db43b] border border-white/10 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <span>View Upcoming Events</span>
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================================================
          DRIVER & HAULER ONBOARDING HUB (Faithful to binpack.co.za)
          ========================================================================= */}
      <section className="relative py-20 sm:py-24 bg-slate-950 overflow-hidden border-b border-emerald-950/20">
        {/* Background Image with Cinematic Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://hvtijepfqdowhvignrum.supabase.co/storage/v1/object/public/Binpack%20images/1788802843922-01a07cf4-b94b-771d-800a-8f1b2d1f776d.png"
            alt="Binpack driver and hauler bakkie on route"
            className="h-full w-full object-cover object-[center_35%]"
            referrerPolicy="no-referrer"
          />
          {/* Multi-stage gradient overlays with opacity reduced by 30% so background image is much more visible */}
          <div className="absolute inset-0 opacity-70">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/65 to-slate-950/30 lg:to-slate-950/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/40" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight drop-shadow-md">
                Your professional waste collection dashboard — on the road, in your hands.
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-xs">
                Join our growing fleet of registered haulers and waste collectors across Soweto and Gauteng. Get assigned optimized pickup routes, access weighing hubs, and receive direct digital payouts immediately upon delivery.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3 rounded-none bg-[#006735] backdrop-blur-md p-4 border border-emerald-600/40 shadow-lg">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Guaranteed Timely Earnings</h4>
                    <p className="text-xs text-emerald-100/80 mt-0.5">
                      No waiting until the end of the month. Transparent pay-per-kg rates credited directly to your registered bank account.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-none bg-[#006735] backdrop-blur-md p-4 border border-emerald-600/40 shadow-lg">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Optimized Collection Zones</h4>
                    <p className="text-xs text-emerald-100/80 mt-0.5">
                      Our system clusters nearby pickups in Soweto, Johannesburg South, and surrounding areas to save you fuel and time.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <button
                  onClick={() => setActiveView('driver-hub')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#229938] hover:bg-[#1b7f2e] px-7 py-3.5 text-sm font-bold text-white shadow-xl hover:shadow-emerald-900/40 transition active:scale-[0.98]"
                >
                  <Truck className="h-4 w-4" />
                  Register as a Driver Today
                </button>
              </div>
            </div>

            {/* Right Estimator Card */}
            <div className="lg:col-span-6">
              <div className="rounded-none border border-white/20 bg-white/95 backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  Hauler Earnings Calculator
                </h3>
                <p className="text-xs text-slate-500 mb-6">
                  Estimate your gross weekly earnings based on vehicle class and average daily collection volume.
                </p>

                {/* Vehicle Selection */}
                <div className="space-y-3 mb-6">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                    Select Your Vehicle
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: 'cart', label: 'Cart / Trolley', icon: '🛒', activeColor: 'border-[#229938] bg-emerald-50 text-emerald-950' },
                      { id: 'bakkie', label: 'Bakkie / Van', icon: '🛻', activeColor: 'border-[#009FE3] bg-cyan-50 text-cyan-950' },
                      { id: 'truck', label: 'Commercial Truck', icon: '🚛', activeColor: 'border-[#F37021] bg-orange-50 text-orange-950' }
                    ].map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setDriverVehicle(v.id as any)}
                        className={`flex flex-col items-center justify-center p-3 rounded-none border text-center transition ${
                          driverVehicle === v.id
                            ? `${v.activeColor} font-bold shadow-xs`
                            : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className="text-xl mb-1">{v.icon}</span>
                        <span className="text-xs">{v.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Daily Loads Slider */}
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-slate-700">Estimated Daily Pickups:</span>
                    <span className="font-bold text-[#229938] text-sm">{dailyLoads} loads / day</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={12}
                    value={dailyLoads}
                    onChange={(e) => setDailyLoads(parseInt(e.target.value))}
                    className="w-full accent-[#229938] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>1 load</span>
                    <span>6 loads</span>
                    <span>12 loads</span>
                  </div>
                </div>

                {/* Result box */}
                <div className="rounded-none bg-[#006735] border border-emerald-700/60 p-5 text-white mb-6 text-center shadow-md">
                  <p className="text-xs text-emerald-200 uppercase font-semibold tracking-wider">
                    Estimated Weekly Gross Earnings
                  </p>
                  <p className="text-3xl font-extrabold text-[#FFD100] mt-1">
                    R {estimatedWeeklyEarnings.toLocaleString('en-ZA')}
                  </p>
                  <p className="text-[11px] text-emerald-100/80 mt-1">
                    Calculated over a 5-day cycle. Exact payouts depend on material weights verified at weigh stations.
                  </p>
                </div>

                <button
                  onClick={() => setActiveView('driver-hub')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#006735] hover:bg-[#00522b] py-3 text-xs font-bold text-white transition shadow-md cursor-pointer"
                >
                  Start Your Driver Application →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          REAL TESTIMONIALS SECTION (Scroll Reel Interactive Testimonials)
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                What Our Users &amp; Drivers Say
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Real stories from residents, haulers, city planners, and enterprise partners using the Binpack circular ecosystem.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.15}>
            <div className="flex justify-center w-full">
              <ScrollReelTestimonials
                testimonials={BINPACK_TESTIMONIALS}
                theme="brand-green"
                autoScrollInterval={10000}
                className="border-emerald-700/80 bg-[#006735] shadow-2xl hover:shadow-[0_25px_60px_-15px_rgba(0,103,53,0.4)] transition-shadow"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================================================
          GET A CALL BACK / CONTACT INQUIRY SECTION (Faithful to binpack.co.za)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#edf1ed]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="rounded-none border border-slate-200 bg-white p-8 sm:p-12 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Get a Call Back
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Have questions about partnering as a driver, requesting municipal IoT pilot trials, enterprise waste audits, or enrolling in Binpack Academy? Leave your details and our team will get in touch.
                </p>

                <div className="space-y-3 pt-3 text-xs text-slate-700">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#229938]" />
                    <span className="font-semibold">+27 81 466 4922</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#229938]" />
                    <span className="font-semibold">info@binpack.co.za</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[#229938]" />
                    <span>Emdeni Ext, Soweto, Gauteng, 1868 South Africa</span>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-7">
                {formSubmitted ? (
                  <div className="rounded-none bg-emerald-50 border border-emerald-200 p-8 text-center space-y-3">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#229938] text-white">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold text-emerald-950">Inquiry Received</h4>
                    <p className="text-xs text-emerald-800">
                      Thank you for contacting Binpack. Our dispatch and support coordinators have received your request and will call you on {formData.phone}.
                    </p>
                    <button
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({ name: '', phone: '', email: '', inquiryType: 'Driver Inquiry', message: '' });
                      }}
                      className="mt-2 text-xs font-bold text-[#229938] underline"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCallbackSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Thabo Ndlovu"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +27 82 000 0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. thabo@example.co.za"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Inquiry Type
                        </label>
                        <select
                          value={formData.inquiryType}
                          onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden bg-white"
                        >
                          <option value="Driver Inquiry">Driver / Hauler Registration</option>
                          <option value="BinpackR Resident">BinpackR Resident Collection</option>
                          <option value="BinpackM Municipality">BinpackM Municipalities</option>
                          <option value="BinpackE Commercial">BinpackE Commercial Enterprise</option>
                          <option value="Academy Training">Binpack Academy Training & LMS</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Message / Notes (Optional)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about your location, vehicle type or inquiry details..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#229938] py-3 text-xs font-bold text-white shadow-sm hover:bg-[#1b7f2e] transition"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Submit Callback Request
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
