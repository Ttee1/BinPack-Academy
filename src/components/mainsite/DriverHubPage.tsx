import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Truck,
  CheckCircle2,
  TrendingUp,
  MapPin,
  ShieldCheck,
  FileText,
  CreditCard,
  Phone,
  Send,
  UserCheck,
  Clock,
  Sparkles
} from 'lucide-react';
import { SupabaseImageUploader } from '../common/SupabaseImageUploader';

export const DriverHubPage: React.FC = () => {
  const { addToast } = useApp();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    idOrPassport: '',
    vehicleType: 'Bakkie / 1-Ton Van',
    collectionZone: 'Soweto (Central / West / Meadowlands / Dobsonville)',
    driverLicenseNumber: '',
    hasSmartPhone: 'Yes',
    notes: '',
    photoUrl: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.idOrPassport) {
      addToast('Missing Required Fields', 'Please fill in your full name, phone number, and ID/Passport number.', 'error');
      return;
    }
    setSubmitted(true);
    addToast('Application Received', 'Welcome to Binpack! Our hauler onboarding officer will verify your details within 24 hours.', 'success');
  };

  return (
    <div className="bg-[#edf1ed] text-slate-900 min-h-screen">
      {/* Header Banner with Provided Driver & Bakkie Hero Image */}
      <section className="relative py-20 sm:py-28 bg-slate-950 overflow-hidden border-b border-emerald-950/20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://hvtijepfqdowhvignrum.supabase.co/storage/v1/object/public/Binpack%20images/1788802843922-01a07cf4-b94b-771d-800a-8f1b2d1f776d.png"
            alt="Binpack Driver and Hauler Fleet Bakkie"
            className="h-full w-full object-cover object-[center_30%]"
            referrerPolicy="no-referrer"
          />
          {/* Multi-layer gradient overlays with opacity reduced by 30% for high background visibility */}
          <div className="absolute inset-0 opacity-70">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/30 lg:to-slate-950/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300 backdrop-blur-md">
              <Truck className="h-3.5 w-3.5" />
              <span>Driver & Hauler Registration Desk</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight drop-shadow-md">
              Your professional waste collection dashboard — <span className="text-[#229938] drop-shadow-sm">on the road, in your hands</span>.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed drop-shadow-sm max-w-2xl">
              Earn reliable income by collecting and transporting verified waste and recyclables across Gauteng. No delays, transparent pay-per-kilogram rates, and direct weekly bank transfers.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-md px-4 py-2 border border-white/10 text-xs sm:text-sm font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Hub Weighing in Soweto & Gauteng
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-md px-4 py-2 border border-white/10 text-xs sm:text-sm font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Instant Weight-Based Payouts
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Driver Benefits & Form */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Perks */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-xl font-bold text-slate-900">
                Why Drive & Haul with Binpack?
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5 rounded-none bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] p-4 border border-blue-900/30 text-white shadow-sm">
                  <CreditCard className="h-5 w-5 shrink-0 text-white mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Immediate Weight-Based Payouts</h4>
                    <p className="text-xs text-slate-200/90 mt-0.5 leading-relaxed">
                      Weigh in at official Binpack Soweto & Gauteng hub scales. Payouts are credited directly to your bank account with zero monthly waiting.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-none bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] p-4 border border-blue-900/30 text-white shadow-sm">
                  <Clock className="h-5 w-5 shrink-0 text-white mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Total Route Flexibility</h4>
                    <p className="text-xs text-slate-200/90 mt-0.5 leading-relaxed">
                      Accept pickup requests in your own schedule. Work full-time or pick up extra loads during mornings and weekends.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-none bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] p-4 border border-blue-900/30 text-white shadow-sm">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-white mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Safety Gear & Academy Training</h4>
                    <p className="text-xs text-slate-200/90 mt-0.5 leading-relaxed">
                      Every verified driver receives high-vis reflective safety gear and complimentary safety certification through Binpack Academy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Physical Depot Info */}
              <div className="rounded-none bg-[#006735] border border-emerald-700/60 p-5 text-white shadow-md">
                <p className="text-xs font-bold text-emerald-200 uppercase tracking-wide">
                  Physical Onboarding Desk
                </p>
                <p className="text-sm font-bold text-white mt-1">
                  Emdeni Ext, Soweto, Gauteng, 1868
                </p>
                <p className="text-xs text-emerald-200 mt-0.5">
                  Walk-ins welcome Monday to Friday: 08:00 – 16:30
                </p>
                <p className="text-xs text-emerald-400 mt-2 font-mono">
                  Dispatch Line: +27 81 466 4922
                </p>
              </div>
            </div>

            {/* Right Registration Form */}
            <div className="lg:col-span-7">
              <div className="rounded-none border border-slate-200 bg-[#f9faf9] p-6 sm:p-8 shadow-md">
                {submitted ? (
                  <div className="rounded-none bg-white border border-emerald-200 p-8 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#229938] text-white">
                      <UserCheck className="h-7 w-7" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900">Registration Received!</h4>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                      Thank you, <span className="font-bold text-slate-900">{formData.fullName}</span>! Your driver application has been filed in the Gauteng fleet directory. A coordinator will call you on <span className="font-bold text-slate-900">{formData.phone}</span> with your vehicle inspection appointment.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="inline-block text-xs font-bold text-[#229938] underline"
                    >
                      Submit another application
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Driver / Hauler Onboarding Form
                      </h3>
                      <p className="text-xs text-slate-500">
                        Complete your details below to register your vehicle or collection cart.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Full Legal Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sipho Mokoena"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          South African ID or Passport No. *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="13-digit SA ID or passport"
                          value={formData.idOrPassport}
                          onChange={(e) => setFormData({ ...formData, idOrPassport: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Mobile Phone (WhatsApp Enabled) *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+27 82 123 4567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="sipho@example.co.za"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Vehicle / Haulage Equipment
                        </label>
                        <select
                          value={formData.vehicleType}
                          onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        >
                          <option>Bakkie / 1-Ton Van</option>
                          <option>Trailer / Flatbed</option>
                          <option>Light Commercial Truck (3-8 Ton)</option>
                          <option>Heavy Compactor Truck</option>
                          <option>Collector Trolley / Cart</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Primary Collection Zone
                        </label>
                        <select
                          value={formData.collectionZone}
                          onChange={(e) => setFormData({ ...formData, collectionZone: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        >
                          <option>Soweto (Emdeni / Zola / Jabulani / Naledi)</option>
                          <option>Soweto (Meadowlands / Orlando / Diepkloof)</option>
                          <option>Johannesburg South / Roodepoort</option>
                          <option>Johannesburg Central / CBD</option>
                          <option>Ekurhuleni / East Rand</option>
                          <option>West Rand / Krugersdorp</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Driver's License (Code 8, 10 or 14)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Code 10 / C1"
                          value={formData.driverLicenseNumber}
                          onChange={(e) => setFormData({ ...formData, driverLicenseNumber: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Do you have a smartphone for the Driver App?
                        </label>
                        <select
                          value={formData.hasSmartPhone}
                          onChange={(e) => setFormData({ ...formData, hasSmartPhone: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        >
                          <option>Yes (Android)</option>
                          <option>Yes (iPhone / iOS)</option>
                          <option>No (Need assistance with device)</option>
                        </select>
                      </div>
                    </div>

                    {/* Image Upload for Vehicle or License via Supabase Storage */}
                    <div>
                      <SupabaseImageUploader
                        bucket="images"
                        folder="drivers"
                        label="Vehicle or Driver License Photo (Optional)"
                        description="Upload your bakkie/truck or license for faster verification"
                        onImageUploaded={(url) => setFormData((prev) => ({ ...prev, photoUrl: url }))}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#229938] py-3.5 text-xs font-bold text-white shadow-sm hover:bg-[#1b7f2e] transition"
                    >
                      <Send className="h-4 w-4" />
                      Submit Driver Application
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
