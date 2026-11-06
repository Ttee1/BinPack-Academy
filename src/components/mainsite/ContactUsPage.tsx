import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building2,
  MessageSquare
} from 'lucide-react';

export const ContactUsPage: React.FC = () => {
  const { addToast } = useApp();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      addToast('Missing Details', 'Please fill in your name, email, and message.', 'error');
      return;
    }
    setSubmitted(true);
    addToast('Message Sent', 'Thank you! Your message has been sent to our Soweto operations team.', 'success');
  };

  return (
    <div className="bg-[#edf1ed] text-slate-900 min-h-screen">
      {/* Header Banner with Background Image */}
      <section className="relative py-20 sm:py-28 lg:py-32 overflow-hidden border-b border-emerald-950/10 bg-slate-950">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0 select-none">
          <img
            src="/contact_hero_banner.png"
            alt="Binpack Contact Us"
            className="w-full h-full object-cover object-center scale-105"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                'https://hvtijepfqdowhvignrum.supabase.co/storage/v1/object/public/Binpack%20images/1790271836628-01a0d482-7594-77c1-942e-0ded3c4b63cb.png';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40 sm:to-slate-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-white space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300 backdrop-blur-sm">
              Get in Touch
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
              Contact <span className="text-[#229938]">Binpack</span>.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              We're here to answer questions about our smart waste platforms, driver onboarding, municipal collaborations, enterprise audits, or the Binpack Academy.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-none border border-blue-900/30 bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] p-6 text-white shadow-sm">
                <MapPin className="h-6 w-6 text-white mb-3" />
                <h3 className="text-base font-bold text-white mb-1">Operational Headquarters</h3>
                <p className="text-xs text-slate-200/90 leading-relaxed">
                  Emdeni Ext, Soweto, Gauteng, 1868, South Africa
                </p>
                <p className="text-[11px] text-slate-300/80 mt-2">
                  Serving Soweto, Johannesburg South, West Rand & Greater Gauteng
                </p>
              </div>

              <div className="rounded-none border border-blue-900/30 bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] p-6 text-white shadow-sm">
                <Phone className="h-6 w-6 text-white mb-3" />
                <h3 className="text-base font-bold text-white mb-1">Direct Telephone & WhatsApp</h3>
                <p className="text-xs text-white font-bold">
                  +27 81 466 4922
                </p>
                <p className="text-[11px] text-slate-300/80 mt-2">
                  Operations & Dispatch desk open Mon – Fri, 08:00 – 17:00
                </p>
              </div>

              <div className="rounded-none border border-blue-900/30 bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] p-6 text-white shadow-sm">
                <Mail className="h-6 w-6 text-white mb-3" />
                <h3 className="text-base font-bold text-white mb-1">Email Inquiries</h3>
                <p className="text-xs text-white font-bold">
                  info@binpack.co.za
                </p>
                <p className="text-[11px] text-slate-300/80 mt-2">
                  For corporate, partnership, media, and academic relations
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <div className="rounded-none border border-slate-200 bg-[#f9faf9] p-8 shadow-sm">
                {submitted ? (
                  <div className="rounded-none bg-white border border-emerald-200 p-8 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#229938] text-white">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900">Message Delivered</h4>
                    <p className="text-xs text-slate-600 max-w-md mx-auto">
                      Thank you for contacting Binpack. Our support desk has received your inquiry and will follow up with you via email ({form.email}) or phone ({form.phone || 'not provided'}).
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="inline-block text-xs font-bold text-[#229938] underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Send Us a Message
                      </h3>
                      <p className="text-xs text-slate-500">
                        Fill in the form below and our team will get back to you within 24 business hours.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Lerato Khumalo"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="lerato@example.co.za"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+27 82 000 0000"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Topic
                        </label>
                        <select
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                        >
                          <option>General Inquiry</option>
                          <option>Driver / Hauler Fleet Partnership</option>
                          <option>BinpackR Resident Pickups</option>
                          <option>BinpackM Municipal IoT Deployment</option>
                          <option>BinpackE Corporate Waste Audit</option>
                          <option>Binpack Academy Training & LMS</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Write your inquiry here..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#229938] focus:outline-hidden"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#229938] py-3 text-xs font-bold text-white shadow-sm hover:bg-[#1b7f2e] transition"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Submit Message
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
