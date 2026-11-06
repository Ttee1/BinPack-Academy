import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowRight
} from 'lucide-react';
import { Card } from '@/components/ui/color-change-card';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../common/ScrollReveal';

export const BinpackEPage: React.FC = () => {
  const { setActiveView } = useApp();

  return (
    <div className="bg-[#edf1ed] text-slate-900 min-h-screen overflow-x-hidden">
      {/* Header Banner */}
      <section className="relative z-10 bg-gradient-to-b from-[#f3f7f3] to-[#edf1ed] py-8 sm:py-12 lg:py-14 border-b border-emerald-950/10 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5 xl:col-span-5 space-y-4">
              <div>
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-white border border-emerald-200/90 shadow-xs p-1 transition-transform hover:scale-105">
                  <img
                    src="/assets/logos/binpack-e.png"
                    alt="BinpackE Brand Logo"
                    className="h-full w-full object-contain select-none"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/binpacke-logo.png';
                    }}
                  />
                </div>
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-tight">
                BinpackE: Intelligent waste management for <span className="text-[#229938]">corporate sustainability</span>.
              </h1>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl">
                BinpackE is a cutting-edge, data-driven waste management solution that combines the power of Artificial Intelligence (AI) and the Internet of Things (IoT) to transform how commercial industries handle waste. Designed for businesses across all sectors, BinpackE enables smarter, more efficient, and more sustainable waste operations.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <button
                  onClick={() => setActiveView('contact')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#229938] px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-bold text-white shadow-md hover:bg-[#1b7f2e] transition cursor-pointer"
                >
                  Request Corporate Waste Audit
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setActiveView('courses')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
                >
                  Corporate ESG Masterclasses
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 xl:col-span-7 flex justify-center lg:justify-end relative z-20">
              <div className="relative w-full max-w-xl sm:max-w-2xl lg:max-w-4xl xl:max-w-5xl pointer-events-auto transition-transform duration-500 hover:scale-[1.02] flex justify-center lg:justify-end">
                <img
                  src="/assets/aistudio/BinpackE-1009x1024.png"
                  alt="BinpackE Corporate Dashboard on MacBook"
                  className="w-full h-auto max-h-[900px] sm:max-h-[1050px] lg:max-h-[1200px] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.25)] select-none"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      'https://binpack.co.za/wp-content/uploads/2026/01/BinpackE-1009x1024.png';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Benefits */}
      <section className="relative z-0 py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                From Waste Expense to Auditable ESG Leadership
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                Transform decentralized operational waste into verified carbon avoidance metrics, legally binding compliance documentation, and auditable corporate value.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8" staggerDelay={0.15}>
            <StaggerItem className="h-full">
              <Card
                number="01"
                tag="ESG Carbon Accounting"
                heading="Scope 3 Accounting"
                description="Automate calculation of greenhouse gas emissions avoided through landfill diversion, providing certified metrics for annual corporate sustainability and integrated reports."
                imgSrc="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
                accentColor="purple"
              />
            </StaggerItem>

            <StaggerItem className="h-full">
              <Card
                number="02"
                tag="Regulatory Compliance"
                heading="Chain of Custody"
                description="Legally binding Chain of Custody documentation and waste transfer manifests digitally stamped at every step from factory floor to certified recycling processor."
                imgSrc="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
                accentColor="cyan"
              />
            </StaggerItem>

            <StaggerItem className="h-full">
              <Card
                number="03"
                tag="Facility Infrastructure"
                heading="On-Site Separation"
                description="Tailored recycling stations, compactors, and employee onboarding toolkits to streamline waste sorting right across warehouses, corporate campuses, and retail chains."
                imgSrc="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80"
                accentColor="magenta"
              />
            </StaggerItem>
          </StaggerContainer>

          {/* Vibrant Enterprise ESG Impact Metrics Strip */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-none bg-slate-950 text-white border border-slate-800 shadow-xl">
            <div className="p-3 border-l-2 border-[#7c3aed]">
              <span className="block text-2xl sm:text-3xl font-black text-[#a855f7]">100%</span>
              <span className="text-xs text-slate-300 font-medium">Scope 3 Audit Readiness</span>
            </div>
            <div className="p-3 border-l-2 border-[#009fe3]">
              <span className="block text-2xl sm:text-3xl font-black text-[#009fe3]">Zero</span>
              <span className="text-xs text-slate-300 font-medium">Waste-to-Landfill Target</span>
            </div>
            <div className="p-3 border-l-2 border-[#f37021]">
              <span className="block text-2xl sm:text-3xl font-black text-[#f37021]">84%</span>
              <span className="text-xs text-slate-300 font-medium">Facility Diversion Rate</span>
            </div>
            <div className="p-3 border-l-2 border-[#e01479]">
              <span className="block text-2xl sm:text-3xl font-black text-[#e01479]">Instant</span>
              <span className="text-xs text-slate-300 font-medium">Digital Waste Manifests</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
