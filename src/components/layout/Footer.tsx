import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Globe, Phone, Mail, MapPin, ExternalLink, ArrowRight, Award, Truck, Smartphone, Building2, Briefcase, GraduationCap } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveView } = useApp();

  return (
    <footer id="global-footer" className="relative bg-gradient-to-b from-[#187b2e] via-[#146626] to-[#0e481b] text-white text-xs pb-16 md:pb-0">
      {/* Strategic Multi-Color Brand Accent Top Bar */}
      <div className="h-[4px] w-full bg-gradient-to-r from-[#009FE3] via-[#E6007E] via-[#F37021] via-[#FFD100] to-[#229938]" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm">
                <img
                  src="/assets/aistudio/Binpack-emblem.png"
                  alt="Binpack Emblem"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      'https://binpack.co.za/wp-content/uploads/2026/01/Binpack-Logo-For-Dev-300-x-300-without.png';
                  }}
                />
              </div>
              <div>
                <span className="text-lg font-black text-white flex items-center gap-1 tracking-tight">
                  BINPACK
                </span>
                <span className="text-[10px] font-bold text-[#a5f8a0] block tracking-wider uppercase">
                  Waste is a resource, not a burden.
                </span>
              </div>
            </div>

            <p className="text-xs text-white/90 max-w-sm leading-relaxed">
              At Binpack, we envision a world where waste is a resource, not a burden. Our goal is to create a sustainable future by revolutionizing waste management practices and promoting a circular economy.
            </p>

            <div className="space-y-2 pt-1 text-[11px] text-white/85">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#a5f8a0] shrink-0" />
                <span>Emdeni Ext, Soweto, Gauteng, 1868, South Africa</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#a5f8a0] shrink-0" />
                <a href="tel:+27718657661" className="hover:text-white transition font-medium">
                  +27 71 865 7661
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#a5f8a0] shrink-0" />
                <a href="mailto:info@binpack.co.za" className="hover:text-white transition font-medium">
                  info@binpack.co.za
                </a>
              </div>
            </div>
          </div>

          {/* Useful Navigation Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a5f8a0]" />
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => setActiveView('home')}
                  className="text-emerald-100 hover:text-white transition text-left cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('about')}
                  className="text-emerald-100 hover:text-white transition text-left cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('sustainability')}
                  className="text-emerald-100 hover:text-white transition text-left cursor-pointer"
                >
                  Sustainability & SDGs
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('driver-hub')}
                  className="text-emerald-100 hover:text-white transition text-left cursor-pointer"
                >
                  Driver / Hauler Hub
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('contact')}
                  className="text-emerald-100 hover:text-white transition text-left cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Core Solutions & Products */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a5f8a0]" />
              Solutions
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => setActiveView('binpackr')}
                  className="text-emerald-100 hover:text-white transition text-left flex items-center gap-1.5 cursor-pointer"
                >
                  <Smartphone className="h-3.5 w-3.5 text-[#a5f8a0]" />
                  <span>BinpackR (Residents)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('binpackm')}
                  className="text-emerald-100 hover:text-white transition text-left flex items-center gap-1.5 cursor-pointer"
                >
                  <Building2 className="h-3.5 w-3.5 text-[#a5f8a0]" />
                  <span>BinpackM (Municipalities)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('binpacke')}
                  className="text-emerald-100 hover:text-white transition text-left flex items-center gap-1.5 cursor-pointer"
                >
                  <Briefcase className="h-3.5 w-3.5 text-[#a5f8a0]" />
                  <span>BinpackE (Enterprises & ESG)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('driver-hub')}
                  className="text-emerald-100 hover:text-white transition text-left flex items-center gap-1.5 cursor-pointer"
                >
                  <Truck className="h-3.5 w-3.5 text-[#a5f8a0]" />
                  <span>Hauler Registration Desk</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Binpack Academy Pillar */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-[#a5f8a0]" />
              Binpack Academy
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => setActiveView('academy')}
                  className="text-emerald-100 hover:text-white transition text-left font-medium cursor-pointer"
                >
                  Academy Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('courses')}
                  className="text-emerald-100 hover:text-white transition text-left cursor-pointer"
                >
                  Courses
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('events')}
                  className="text-emerald-100 hover:text-white transition text-left cursor-pointer"
                >
                  Workshops & Events
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('dashboard')}
                  className="text-emerald-100 hover:text-white transition text-left cursor-pointer"
                >
                  Learner Dashboard
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('my-events')}
                  className="text-emerald-100 hover:text-white transition text-left cursor-pointer"
                >
                  Verified Digital Passes
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-emerald-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-emerald-300/80">
          <p>© {new Date().getFullYear()} Binpack. All rights reserved. Emdeni Ext, Soweto, Gauteng. Waste is a resource, not a burden.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setActiveView('about')} className="hover:text-white cursor-pointer transition">
              About Binpack
            </button>
            <button onClick={() => setActiveView('sustainability')} className="hover:text-white cursor-pointer transition">
              SDG Impact
            </button>
            <button onClick={() => setActiveView('contact')} className="hover:text-white cursor-pointer transition">
              Contact Desk
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
