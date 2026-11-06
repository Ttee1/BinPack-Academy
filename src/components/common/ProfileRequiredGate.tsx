import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Lock,
  UserPlus,
  LogIn,
  ArrowRight,
  BookOpen,
  Ticket,
  Award,
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface ProfileRequiredGateProps {
  targetView?: string;
}

export const ProfileRequiredGate: React.FC<ProfileRequiredGateProps> = ({ targetView }) => {
  const { setActiveView, openAuthModal } = useApp();

  const getContextTitle = () => {
    switch (targetView) {
      case 'courses':
      case 'course-detail':
      case 'player':
      case 'course-player':
        return 'Create a Profile to Access Courses';
      case 'events':
      case 'event-detail':
      case 'checkout':
      case 'my-events':
        return 'Create a Profile to Purchase Tickets';
      case 'dashboard':
        return 'Create a Profile to Track Your Learning';
      default:
        return 'Profile Required to Access Courses & Purchase Tickets';
    }
  };

  const getContextDescription = () => {
    switch (targetView) {
      case 'courses':
      case 'course-detail':
      case 'player':
      case 'course-player':
        return 'Full course modules, facilitator video lectures, applied Excel workbooks, and quizzes require an authenticated learner profile. The public programme overview remains accessible at all times.';
      case 'events':
      case 'event-detail':
      case 'checkout':
      case 'my-events':
        return 'Purchasing summit passes, reserving workshop tickets, and generating verifiable digital QR passes requires an active learner profile so your admission can be registered.';
      default:
        return 'Only the programme overview is accessible to guests without a profile. Set up your profile in 30 seconds to unlock complete course materials, LMS tools, and event tickets.';
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#edf1ed]">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-xl ring-1 ring-black/5 text-center">
        
        {/* Lock Icon Badge */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 border border-emerald-200 text-[#229938] shadow-sm mb-6">
          <Lock className="h-8 w-8 text-[#1a7b2e]" />
        </div>

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 border border-emerald-300 px-3 py-1 text-[11px] font-bold text-emerald-950 uppercase tracking-wider mb-3">
          <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
          <span>Profile Required • Public Overview Available</span>
        </div>

        {/* Headline */}
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 leading-tight">
          {getContextTitle()}
        </h1>

        {/* Description */}
        <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
          {getContextDescription()}
        </p>

        {/* Feature unlocks card */}
        <div className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-5 text-left space-y-3">
          <span className="text-[11px] font-bold text-emerald-950 uppercase tracking-wider block">
            What creating a profile gives you:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#229938] shrink-0 mt-0.5" />
              <span>Full 5-module accredited course curriculum & lesson guides</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#229938] shrink-0 mt-0.5" />
              <span>Purchase live summit & masterclass tickets</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#229938] shrink-0 mt-0.5" />
              <span>Download Excel toolkits & facilitator slides</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#229938] shrink-0 mt-0.5" />
              <span>Track progress & earn verifiable digital credentials</span>
            </div>
          </div>
        </div>

        {/* Call to Actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            id="gate-create-profile-btn"
            onClick={() =>
              openAuthModal(
                'signup',
                'Create your free profile to immediately unlock courses and purchase event tickets.'
              )
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#229938] hover:bg-[#1a7b2e] px-6 py-3.5 text-xs sm:text-sm font-bold text-white transition shadow-md shadow-emerald-700/20"
          >
            <UserPlus className="h-4 w-4" />
            <span>Create Profile (Free Access)</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            id="gate-return-overview-btn"
            onClick={() => setActiveView('home')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-5 py-3.5 text-xs sm:text-sm font-semibold text-slate-700 transition"
          >
            <ArrowLeft className="h-4 w-4 text-slate-500" />
            <span>Return to Overview</span>
          </button>
        </div>

        {/* Sign In Alternative */}
        <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
          <span>Already registered? </span>
          <button
            onClick={() =>
              openAuthModal(
                'signin',
                'Log in to access your registered classes and tickets.'
              )
            }
            className="font-bold text-[#229938] hover:underline"
          >
            Log In to Your Profile
          </button>
        </div>
      </div>
    </div>
  );
};
