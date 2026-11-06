import React from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/color-change-card';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../common/ScrollReveal';

export const BinpackMPage: React.FC = () => {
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
                    src="/assets/logos/binpack-m.png"
                    alt="BinpackM Brand Logo"
                    className="h-full w-full object-contain select-none"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/assets/aistudio/binpackm-logo.png';
                    }}
                  />
                </div>
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-tight">
                BinpackM: Smart waste management for <span className="text-[#229938]">modern municipalities</span>.
              </h1>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl">
                BinpackM is a data-driven digital platform that empowers municipalities to transform their waste management systems through the power of AI and IoT. Designed to deliver real-time insights, predictive analytics, and operational efficiency, BinpackM enables cities to make smarter, more sustainable decisions.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <button
                  onClick={() => setActiveView('contact')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#229938] px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-bold text-white shadow-md hover:bg-[#1b7f2e] transition cursor-pointer"
                >
                  Schedule Municipal Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setActiveView('courses')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
                >
                  Municipal Capacity Training
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 xl:col-span-7 flex justify-center lg:justify-end relative z-20">
              <div className="relative w-full max-w-xl sm:max-w-2xl lg:max-w-4xl xl:max-w-5xl pointer-events-auto transition-transform duration-500 hover:scale-[1.02] flex justify-center lg:justify-end">
                <img
                  src="/assets/aistudio/BinpackM_Tablet-1024x833.png"
                  alt="BinpackM Municipal Telemetry and Route Management Tablet"
                  className="w-full h-auto max-h-[900px] sm:max-h-[1050px] lg:max-h-[1200px] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.25)] select-none"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      'https://binpack.co.za/wp-content/uploads/2026/01/BinpackM_Tablet-1024x833.png';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Pillars */}
      <section className="relative z-0 py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                End-to-End Visibility Across City Waste
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                Real-time telemetry, automated dispatch algorithms, and auditable municipal reporting designed to modernize urban sanitation infrastructure.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8" staggerDelay={0.15}>
            <StaggerItem className="h-full">
              <Card
                number="01"
                tag="IoT Sensor Telemetry"
                heading="Ultrasonic Fill Sensors"
                description="Ultrasonic smart sensors installed in communal and street bins monitor fill levels in real time, alerting municipal dispatch teams before bins overflow onto public sidewalks."
                imgSrc="/assets/binpackm/sa_muni_sensors_1790415562107.jpg"
                accentColor="cyan"
              />
            </StaggerItem>

            <StaggerItem className="h-full">
              <Card
                number="02"
                tag="AI Logistics"
                heading="Dynamic Route Dispatch"
                description="Smart dispatch algorithms calculate optimal collection sequences based on live fill data and traffic patterns, cutting compactor truck fuel consumption by up to 28%."
                imgSrc="/assets/binpackm/sa_muni_truck_1790415581891.jpg"
                accentColor="orange"
              />
            </StaggerItem>

            <StaggerItem className="h-full">
              <Card
                number="03"
                tag="Municipal Compliance"
                heading="Automated Auditing"
                description="Generate real-time tonnage reports, compliance verifications, and ward-by-ward collection logs for municipal council oversight and environmental ministry audits."
                imgSrc="/assets/binpackm/sa_muni_audit_1790415602907.jpg"
                accentColor="emerald"
              />
            </StaggerItem>
          </StaggerContainer>

          {/* Vibrant Municipal Impact Bar */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-none bg-slate-950 text-white border border-slate-800 shadow-xl">
            <div className="p-3 border-l-2 border-[#f37021]">
              <span className="block text-2xl sm:text-3xl font-black text-[#f37021]">28%</span>
              <span className="text-xs text-slate-300 font-medium">Diesel Fuel Reduction</span>
            </div>
            <div className="p-3 border-l-2 border-[#009fe3]">
              <span className="block text-2xl sm:text-3xl font-black text-[#009fe3]">97.4%</span>
              <span className="text-xs text-slate-300 font-medium">Ward SLA Uptime</span>
            </div>
            <div className="p-3 border-l-2 border-[#8cc63f]">
              <span className="block text-2xl sm:text-3xl font-black text-[#8cc63f]">45,000+</span>
              <span className="text-xs text-slate-300 font-medium">Smart Bins Monitored</span>
            </div>
            <div className="p-3 border-l-2 border-[#e01479]">
              <span className="block text-2xl sm:text-3xl font-black text-[#e01479]">100%</span>
              <span className="text-xs text-slate-300 font-medium">Auditable Tonnage Trail</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
