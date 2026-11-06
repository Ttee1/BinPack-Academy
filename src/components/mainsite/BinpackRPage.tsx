import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ScrollReveal } from '../common/ScrollReveal';
import {
  Smartphone,
  ArrowRight,
  Truck,
  Scale,
  CalendarClock,
  Award,
  Recycle,
  Navigation,
  Leaf
} from 'lucide-react';

export const BinpackRPage: React.FC = () => {
  const { setActiveView, addToast } = useApp();

  // Pay-per-kg interactive calculator
  const [kgWaste, setKgWaste] = useState<number>(25);
  const [wasteType, setWasteType] = useState<'mixed' | 'clean-recyclables'>('clean-recyclables');

  // Rates in ZAR
  const ratePerKg = wasteType === 'clean-recyclables' ? 3.5 : 5.0;
  const rewardPoints = Math.round(kgWaste * (wasteType === 'clean-recyclables' ? 12 : 2));
  const estimatedCost = (kgWaste * ratePerKg).toFixed(2);

  return (
    <div className="bg-[#edf1ed] text-slate-900 min-h-screen">
      {/* Header Banner */}
      <section className="relative z-10 bg-gradient-to-b from-[#f3f7f3] to-[#edf1ed] py-8 sm:py-12 lg:py-14 border-b border-emerald-950/10 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5 xl:col-span-5 space-y-4">
              <div>
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-white border border-emerald-200/90 shadow-xs p-1 transition-transform hover:scale-105">
                  <img
                    src="/assets/logos/binpack-r.png"
                    alt="BinpackR Brand Logo"
                    className="h-full w-full object-contain select-none"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/binpackr-logo.png';
                    }}
                  />
                </div>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-tight">
                BinpackR: Waste on demand for <span className="text-[#229938]">homes &amp; shops</span>.
              </h1>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl">
                BinpackR is an innovative mobile application designed specifically for residents. Built for convenience, BinpackR allows users to request waste pickups exactly when needed — no fixed schedules, no overflowing bins, and no unnecessary costs.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <button
                  onClick={() => addToast('Download App', 'BinpackR mobile app is available on Google Play & App Store for Gauteng users.', 'info')}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] hover:from-[#112440] hover:to-[#0c1b30] border border-blue-900/50 px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-bold text-white shadow-md transition transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <Smartphone className="h-4 w-4 text-white" />
                  <span>Get BinpackR App</span>
                </button>
                <button
                  onClick={() => setActiveView('contact')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
                >
                  Request Neighborhood Rollout
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 xl:col-span-7 flex justify-center lg:justify-end relative z-20">
              <div className="relative w-full max-w-xl sm:max-w-2xl lg:max-w-4xl xl:max-w-5xl pointer-events-auto transition-transform duration-500 hover:scale-[1.02] flex justify-center lg:justify-end">
                <img
                  src="/assets/aistudio/BinpackR-1009x1024.png"
                  alt="BinpackR Mobile Application Interface"
                  className="w-full h-auto max-h-[900px] sm:max-h-[1050px] lg:max-h-[1200px] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.25)] select-none"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      'https://binpack.co.za/wp-content/uploads/2026/01/BinpackR-1009x1024.png';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section matching official screenshot */}
      <section className="py-14 sm:py-20 bg-[#f9fbf9] border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-slate-900 tracking-tight text-center mb-14 sm:mb-18">
              Key Features
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-10 sm:gap-y-12">
            {/* Column 1 */}
            <div className="space-y-10 sm:space-y-12">
              <ScrollReveal direction="up" delay={0.08}>
                <div className="flex items-start gap-4 sm:gap-5 group">
                  <div className="flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-full bg-[#009FE3] text-white border border-[#009FE3] shadow-xs transition-all duration-300 group-hover:bg-cyan-100 group-hover:text-[#0082CA] group-hover:border-cyan-300 group-hover:shadow-md">
                    <Truck className="h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0082CA] transition-colors">
                      On-Demand Collection:
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      Request pickups anytime through the BinpackR app or web platform.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.14}>
                <div className="flex items-start gap-4 sm:gap-5 group">
                  <div className="flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-full bg-[#F59E0B] text-white border border-[#F59E0B] shadow-xs transition-all duration-300 group-hover:bg-amber-100 group-hover:text-[#D97706] group-hover:border-amber-300 group-hover:shadow-md">
                    <Scale className="h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#D97706] transition-colors">
                      Pay-Per-Kilogram Pricing:
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      Transparent, usage-based pricing ensures cost efficiency.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <div className="flex items-start gap-4 sm:gap-5 group">
                  <div className="flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-full bg-[#229938] text-white border border-[#229938] shadow-xs transition-all duration-300 group-hover:bg-emerald-100 group-hover:text-[#229938] group-hover:border-emerald-300 group-hover:shadow-md">
                    <CalendarClock className="h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#18752a] transition-colors">
                      Smart Scheduling:
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      Flexible pickup times tailored to individual or business needs.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.26}>
                <div className="flex items-start gap-4 sm:gap-5 group">
                  <div className="flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-full bg-[#E6007E] text-white border border-[#E6007E] shadow-xs transition-all duration-300 group-hover:bg-pink-100 group-hover:text-[#C30068] group-hover:border-pink-300 group-hover:shadow-md">
                    <Award className="h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#C30068] transition-colors">
                      Incentive-Driven System:
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      Earn rewards and discounts for responsible waste sorting, recycling, and consistent participation.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Column 2 */}
            <div className="space-y-10 sm:space-y-12">
              <ScrollReveal direction="up" delay={0.08}>
                <div className="flex items-start gap-4 sm:gap-5 group">
                  <div className="flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-full bg-[#8DC63F] text-slate-950 border border-[#8DC63F] shadow-xs transition-all duration-300 group-hover:bg-lime-100 group-hover:text-[#527d1d] group-hover:border-lime-300 group-hover:shadow-md">
                    <Recycle className="h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#527d1d] transition-colors">
                      Recycling Support:
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      Separate and recycle with ease through guided collection options.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.14}>
                <div className="flex items-start gap-4 sm:gap-5 group">
                  <div className="flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-full bg-[#F37021] text-white border border-[#F37021] shadow-xs transition-all duration-300 group-hover:bg-orange-100 group-hover:text-[#D95B11] group-hover:border-orange-300 group-hover:shadow-md">
                    <Navigation className="h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#D95B11] transition-colors">
                      Real-Time Tracking:
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      Monitor collection status and history directly from the platform.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <div className="flex items-start gap-4 sm:gap-5 group">
                  <div className="flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-full bg-[#006735] text-white border border-[#006735] shadow-xs transition-all duration-300 group-hover:bg-emerald-100 group-hover:text-[#006735] group-hover:border-emerald-300 group-hover:shadow-md">
                    <Leaf className="h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#006735] transition-colors">
                      Eco-Friendly Operations:
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      Designed to reduce landfill waste and promote sustainability.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Bottom Italicized Brand Mission Statement */}
          <ScrollReveal direction="up" delay={0.28}>
            <p className="mt-16 sm:mt-20 text-center text-sm sm:text-base italic text-slate-600 max-w-3xl mx-auto leading-relaxed">
              BinpackR transforms waste management into a convenient, rewarding, and environmentally conscious experience for every user.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Pay-Per-Kg Simulator with Image Background */}
      <section className="relative py-20 sm:py-28 overflow-hidden border-b border-emerald-950/10">
        {/* Background Image replacing grey background */}
        <div className="absolute inset-0 z-0 select-none">
          <img
            src="/binpackr_pickup_banner.jpg"
            alt="BinpackR on-demand pickup background"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/assets/images/binpackr_pickup_banner_1790348343584.jpg';
            }}
          />
          {/* Subtle backdrop overlay ensuring high contrast and focus on the calculator */}
          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-slate-950/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" delay={0.1}>
            <div className="rounded-none border border-white/20 bg-white/95 backdrop-blur-md p-8 sm:p-10 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-100">
              <div className="text-center sm:text-left">
                <h3 className="text-2xl font-bold text-slate-900">
                  Interactive Pickup &amp; Reward Calculator
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  See how much you save when separating recyclables at source with BinpackR.
                </p>
              </div>
              <img
                src="/assets/logos/binpack-r.png"
                alt="BinpackR"
                className="h-10 w-10 object-contain shrink-0 opacity-85 select-none"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/binpackr-logo.png';
                }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {/* Material Type */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase">
                  Select Waste Stream
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setWasteType('clean-recyclables')}
                    className={`p-3 rounded-none border text-xs font-bold transition text-center ${
                      wasteType === 'clean-recyclables'
                        ? 'border-[#229938] bg-emerald-50 text-emerald-900 shadow-2xs'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    ♻️ Recyclables (Plastic/Cardboard)
                  </button>
                  <button
                    type="button"
                    onClick={() => setWasteType('mixed')}
                    className={`p-3 rounded-none border text-xs font-bold transition text-center ${
                      wasteType === 'mixed'
                        ? 'border-[#229938] bg-emerald-50 text-emerald-900 shadow-2xs'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    🗑️ General Mixed Waste
                  </button>
                </div>
              </div>

              {/* Weight Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold text-slate-700">
                  <span>Estimated Batch Weight:</span>
                  <span className="font-bold text-[#229938] text-sm">{kgWaste} kg</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={kgWaste}
                  onChange={(e) => setKgWaste(parseInt(e.target.value))}
                  className="w-full accent-[#229938] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>5 kg</span>
                  <span>50 kg</span>
                  <span>100 kg</span>
                </div>
              </div>
            </div>

            {/* Outcome Display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-none bg-gradient-to-br from-emerald-950 via-emerald-900 to-[#022812] p-6 text-white text-center border border-emerald-700/40 shadow-lg">
              <div>
                <p className="text-xs text-emerald-200 uppercase font-semibold">Estimated Cost</p>
                <p className="text-3xl font-extrabold text-white mt-1">R {estimatedCost}</p>
                <p className="text-[11px] text-emerald-300 mt-0.5">Rate: R{ratePerKg.toFixed(2)} / kg</p>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-emerald-800/80 pt-4 sm:pt-0">
                <p className="text-xs text-emerald-200 uppercase font-semibold">Green Rewards Earned</p>
                <p className="text-3xl font-extrabold text-[#FFD100] mt-1 drop-shadow-xs">+{rewardPoints} Pts</p>
                <p className="text-[11px] text-emerald-300 mt-0.5">Redeemable on Binpack Rewards</p>
              </div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
