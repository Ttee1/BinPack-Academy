import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Lock,
  Mail,
  User,
  Building,
  Phone,
  Briefcase,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalMode,
    setAuthModalMode,
    authModalPrompt,
    firebaseUser,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    sendPasswordReset,
    logout,
    showToast
  } = useApp();

  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>(authModalMode || 'signin');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Sync mode with context
  useEffect(() => {
    if (authModalMode) {
      setMode(authModalMode);
    }
  }, [authModalMode]);

  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: '',
    role: 'Circular Economy Practitioner',
    company: '',
    phone: ''
  });

  // Quick fill helper for testing/evaluators
  const handleFillDemo = (type: 'learner' | 'practitioner') => {
    if (type === 'learner') {
      setFormData({
        displayName: 'Lerato Khumalo',
        email: 'learner@binpack.co.za',
        password: 'Password123!',
        role: 'Circular Economy Practitioner',
        company: 'Binpack Academy SA',
        phone: '+27 71 865 7661'
      });
    } else {
      setFormData({
        displayName: 'Nompumelelo Khumalo',
        email: 'nompumelelo@ecowaste.org',
        password: 'Password123!',
        role: 'Sustainability & ESG Manager',
        company: 'EcoWaste Solutions',
        phone: '+27 71 892 4431'
      });
    }
  };

  if (!isAuthModalOpen) return null;

  const getFriendlyError = (err: any): string => {
    const code = err?.code || '';
    if (code.includes('user-not-found') || code.includes('wrong-password') || code.includes('invalid-credential')) {
      return 'Invalid email or password. Please verify your credentials or create a new profile.';
    }
    if (code.includes('email-already-in-use')) {
      return 'An account with this email already exists. Please switch to Sign In.';
    }
    if (code.includes('weak-password')) {
      return 'Password should be at least 6 characters long.';
    }
    if (code.includes('invalid-email')) {
      return 'Please enter a valid email address.';
    }
    if (code.includes('popup-closed-by-user')) {
      return 'Google sign-in popup was closed before completing. Please try again.';
    }
    if (code.includes('unauthorized-domain')) {
      return 'Domain not authorized: Please add your app domain to Firebase Console > Authentication > Settings > Authorized Domains.';
    }
    if (code.includes('popup-blocked')) {
      return 'Sign-in popup was blocked by your browser. Please allow popups for this site or try again.';
    }
    if (code.includes('operation-not-allowed')) {
      return 'Sign-in method disabled: Please enable Google or Email/Password in Firebase Console > Authentication > Sign-in method.';
    }
    return err?.message || 'Authentication error. Please check your credentials and try again.';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      if (mode === 'forgot') {
        if (!formData.email) {
          setErrorMessage('Please provide your registered email address.');
          setLoading(false);
          return;
        }
        await sendPasswordReset(formData.email);
        setResetSent(true);
      } else if (mode === 'signup') {
        if (!formData.email || !formData.password) {
          setErrorMessage('Email and password are required.');
          setLoading(false);
          return;
        }
        await signUpWithEmail(
          formData.email,
          formData.password,
          formData.displayName,
          formData.role,
          formData.company,
          formData.phone
        );
        closeAuthModal();
      } else {
        if (!formData.email || !formData.password) {
          setErrorMessage('Please enter both your email and password.');
          setLoading(false);
          return;
        }
        await signInWithEmail(formData.email, formData.password);
        closeAuthModal();
      }
    } catch (err: any) {
      setErrorMessage(getFriendlyError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage(null);
    setLoading(true);
    try {
      await signInWithGoogle();
      closeAuthModal();
    } catch (err: any) {
      setErrorMessage(getFriendlyError(err));
    } finally {
      setLoading(false);
    }
  };

  const quickRoles = [
    'Circular Economy Practitioner',
    'Waste Management Officer',
    'Sustainability Manager / ESG Lead',
    'Recycling Entrepreneur',
    'Environmental Researcher'
  ];

  return (
    <div
      id="auth-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuthModal();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-150 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#229938] text-white font-bold shadow-md shadow-emerald-700/20">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {mode === 'forgot'
                  ? 'Reset Password'
                  : mode === 'signup'
                  ? 'Create Your Learner Profile'
                  : 'Log In to Binpack Academy'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {mode === 'forgot'
                  ? 'We will send a reset link to your registered email address.'
                  : mode === 'signup'
                  ? 'Set up your verified profile to enroll in courses, save quizzes, and claim certificates.'
                  : 'Access your enrolled classes, live quiz scorecards, and admission passes.'}
              </p>
            </div>
          </div>
          <button
            onClick={() => closeAuthModal()}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
            title="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Contextual Action Prompt Banner */}
        {authModalPrompt && (
          <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900 flex items-start gap-2.5">
            <Sparkles className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="font-medium leading-relaxed">{authModalPrompt}</p>
          </div>
        )}

        {/* Current Firebase User Status Banner if already authenticated */}
        {firebaseUser && (
          <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 flex items-center justify-between">
            <div>
              <p className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Signed in as {firebaseUser.email}
              </p>
              <p className="text-[11px] text-emerald-700 mt-0.5 font-mono">UID: {firebaseUser.uid.slice(0, 14)}...</p>
            </div>
            <button
              onClick={() => logout()}
              className="rounded-lg bg-white border border-emerald-300 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition"
            >
              Sign Out
            </button>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
            <p>{errorMessage}</p>
          </div>
        )}

        {/* Password Reset Sent Confirmation */}
        {mode === 'forgot' && resetSent ? (
          <div className="mt-5 text-center py-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mb-3">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Check Your Email Inbox</h3>
            <p className="text-xs text-slate-600 mt-1 max-w-xs mx-auto">
              We sent password reset instructions to <span className="font-semibold text-slate-800">{formData.email}</span>.
            </p>
            <button
              onClick={() => {
                setResetSent(false);
                setMode('signin');
              }}
              className="mt-4 rounded-xl bg-[#229938] px-5 py-2 text-xs font-bold text-white hover:bg-[#1a7b2e] transition shadow-xs"
            >
              Back to Sign In
            </button>
          </div>
        ) : (
          <>
            {/* Quick Google Sign In */}
            {mode !== 'forgot' && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition shadow-xs disabled:opacity-60"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.94H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.26c-.25-.72-.38-1.49-.38-2.26s.13-1.54.38-2.26V6.59H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.41l4.03-3.15z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.59l4.03 3.15c.95-2.84 3.6-4.99 6.72-4.99z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center text-[10px] uppercase">
                    <span className="bg-white px-2.5 text-slate-400 font-semibold tracking-wider">
                      or use email credentials
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Main Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Profile fields for Sign Up */}
              {mode === 'signup' && (
                <>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                    <div className="relative mt-1">
                      <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={formData.displayName}
                        onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder-slate-400 focus:border-[#229938] focus:bg-white focus:outline-none"
                        placeholder="e.g. Lerato Khumalo"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">Role / Profession</label>
                    <div className="relative mt-1">
                      <Briefcase className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder-slate-400 focus:border-[#229938] focus:bg-white focus:outline-none"
                        placeholder="e.g. Circular Economy Practitioner"
                      />
                    </div>
                    {/* Quick role suggestions */}
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {quickRoles.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setFormData({ ...formData, role: r })}
                          className={`rounded-md px-1.5 py-0.5 text-[10px] transition ${
                            formData.role === r
                              ? 'bg-emerald-100 text-emerald-800 font-bold border border-emerald-300'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700">Company / Organization</label>
                      <div className="relative mt-1">
                        <Building className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder-slate-400 focus:border-[#229938] focus:bg-white focus:outline-none"
                          placeholder="e.g. Binpack / EcoTech"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700">Mobile Phone</label>
                      <div className="relative mt-1">
                        <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder-slate-400 focus:border-[#229938] focus:bg-white focus:outline-none"
                          placeholder="+27 82 123 4567"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Email Address */}
              <div>
                <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder-slate-400 focus:border-[#229938] focus:bg-white focus:outline-none"
                    placeholder="learner@company.co.za"
                  />
                </div>
              </div>

              {/* Password */}
              {mode !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-700">
                      Password * {mode === 'signup' && <span className="text-[10px] text-slate-400">(min 6 chars)</span>}
                    </label>
                    {mode === 'signin' && (
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMessage(null);
                          setMode('forgot');
                        }}
                        className="text-[11px] font-semibold text-[#229938] hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-10 text-xs text-slate-900 placeholder-slate-400 focus:border-[#229938] focus:bg-white focus:outline-none"
                      placeholder="••••••••"
                      minLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Demo Account Quick-Fill for instant testing */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-slate-400">Testing credentials:</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleFillDemo('learner')}
                    className="rounded bg-slate-100 hover:bg-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700 transition"
                  >
                    Fill Demo Profile
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#229938] py-2.5 text-xs font-bold text-white hover:bg-[#1a7b2e] transition shadow-md shadow-emerald-700/20 mt-3 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <span className="inline-block h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  <>
                    <span>
                      {mode === 'forgot'
                        ? 'Send Password Reset Email'
                        : mode === 'signup'
                        ? 'Create Profile & Access Classes'
                        : 'Log In to Profile'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </form>

            {/* Mode Switcher Footer */}
            <div className="mt-4 border-t border-slate-100 pt-3 text-center text-xs text-slate-500">
              {mode === 'signup' ? (
                <span>
                  Already registered?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMessage(null);
                      setMode('signin');
                      setAuthModalMode('signin');
                    }}
                    className="font-bold text-[#229938] hover:underline"
                  >
                    Log In Here
                  </button>
                </span>
              ) : mode === 'forgot' ? (
                <span>
                  Remember your login?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMessage(null);
                      setMode('signin');
                      setAuthModalMode('signin');
                    }}
                    className="font-bold text-[#229938] hover:underline"
                  >
                    Back to Log In
                  </button>
                </span>
              ) : (
                <span>
                  Don't have a profile yet?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMessage(null);
                      setMode('signup');
                      setAuthModalMode('signup');
                    }}
                    className="font-bold text-[#229938] hover:underline"
                  >
                    Create a Profile
                  </button>
                </span>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
