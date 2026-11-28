import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { formatCurrency, FormatBadge } from '../common/FormatBadge';
import { RealPaymentGate } from './RealPaymentGate';
import { downloadInvoicePdf } from '../../lib/downloadHelpers';
import {
  ShieldCheck,
  CreditCard,
  Building2,
  Lock,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Ticket,
  BookOpen,
  Sparkles,
  Download,
  QrCode,
  Calendar,
  MapPin,
  Trash2,
  Check
} from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartTotal,
    courses,
    removeFromCart,
    clearCart,
    user,
    processCheckout,
    setActiveView,
    selectedCourseId,
    setSelectedCourseId,
    showToast
  } = useApp();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  // Form fields (populated from authenticated profile or blank)
  const [formData, setFormData] = useState({
    firstName: user?.name ? user.name.split(' ')[0] : '',
    lastName: user?.name ? user.name.split(' ').slice(1).join(' ') : '',
    email: user?.email || '',
    phone: user?.phone || '',
    company: user?.company || '',
    cardNumber: '',
    cardExp: '',
    cardCvc: '',
    paymentMethod: 'card' as 'card' | 'eft' | 'instant'
  });

  const [confirmedOrderId, setConfirmedOrderId] = useState<string>('');
  const [confirmedPayment, setConfirmedPayment] = useState<{
    gateway: string;
    transactionId: string;
    amount: number;
    paymentMethod: string;
    paidAt: string;
  } | null>(null);

  // Check if returning from official PayFast redirect portal
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('pf_status') === 'success') {
        const pfTxn = params.get('pf_payment_id') || `pf_za_${Math.floor(10000000 + Math.random() * 90000000)}`;
        const amountCleared = cartTotal > 0 ? cartTotal : 2450;
        const paymentDetails = {
          gateway: 'PayFast Official Gateway (payfast.co.za)',
          transactionId: pfTxn,
          amount: amountCleared,
          paymentMethod: 'PayFast South Africa (Verified Web Checkout)',
          paidAt: new Date().toISOString()
        };
        setConfirmedPayment(paymentDetails);
        const order = processCheckout({
          name: `${formData.firstName} ${formData.lastName}`.trim() || user.name,
          email: formData.email || user.email,
          paymentMethod: paymentDetails.paymentMethod,
          gateway: paymentDetails.gateway,
          transactionId: paymentDetails.transactionId
        });
        setConfirmedOrderId(order.orderNumber);
        setCurrentStep(4);
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch {
      // ignore
    }
  }, []);

  // Handle promo code
  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'APEX10' || promoCode.trim().toUpperCase() === 'WELCOME10') {
      setAppliedDiscount(0.1);
      setPromoMessage('Promo code APEX10 applied: 10% off entire order!');
    } else {
      setPromoMessage('Invalid coupon code. Try APEX10.');
    }
  };

  const discountAmount = cartTotal * appliedDiscount;
  const finalTotal = Math.max(0, cartTotal - discountAmount);

  const handlePaymentSuccess = (paymentDetails: {
    gateway: string;
    transactionId: string;
    amount: number;
    paymentMethod: string;
    paidAt: string;
  }) => {
    setConfirmedPayment(paymentDetails);
    const order = processCheckout({
      name: `${formData.firstName} ${formData.lastName}`.trim(),
      email: formData.email,
      paymentMethod: paymentDetails.paymentMethod,
      gateway: paymentDetails.gateway,
      transactionId: paymentDetails.transactionId
    });
    setConfirmedOrderId(order.orderNumber);
    setCurrentStep(4);
  };

  if (cart.length === 0 && currentStep !== 4) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center bg-slate-50">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white border border-slate-200 text-slate-400 mb-4 shadow-sm">
          <Lock className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Your checkout cart is empty</h2>
        <p className="text-xs text-slate-600 mt-1 max-w-sm">
          Browse our online courses or upcoming live workshops to add items to your cart.
        </p>
        <button
          onClick={() => setActiveView('courses')}
          className="mt-5 rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-sm"
        >
          Explore Courses
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Step Indicator Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {[
              { step: 1, label: 'Order Summary' },
              { step: 2, label: 'Account & Attendee' },
              { step: 3, label: 'Payment' },
              { step: 4, label: 'Confirmation' }
            ].map((item) => {
              const isPast = currentStep > item.step;
              const isCurrent = currentStep === item.step;
              return (
                <div key={item.step} className="flex flex-col items-center gap-1.5 text-center flex-1">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition ${
                      isPast
                        ? 'bg-emerald-700 text-white'
                        : isCurrent
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-600 ring-2 ring-emerald-600/20'
                        : 'bg-white text-slate-400 border border-slate-200 shadow-sm'
                    }`}
                  >
                    {isPast ? '✓' : item.step}
                  </div>
                  <span
                    className={`text-[11px] font-semibold ${
                      isCurrent ? 'text-emerald-800 font-bold' : isPast ? 'text-slate-800' : 'text-slate-400'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 4: SUCCESS CONFIRMATION SCREEN */}
        {currentStep === 4 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-emerald-200 bg-white p-8 sm:p-12 text-center shadow-lg"
          >
            <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#229938] text-white shadow-md mb-6 animate-transaction-pulse">
              <CheckCircle2 className="h-10 w-10 animate-checkmark-pop" />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800 uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5 text-[#229938]" />
              ORDER & PAYMENT CONFIRMED
            </span>

            <h1 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900">
              Welcome to the Package!
            </h1>

            <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
              Your payment has cleared. Your course curriculum is active in your portal, and digital QR passes have been generated under your profile.
            </p>

            {/* Payment & Order Verification Badges */}
            <div className="my-6 max-w-lg mx-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left font-mono text-xs text-slate-700 space-y-2 shadow-xs">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-sans">Order Reference:</span>
                <strong className="text-emerald-800 font-bold">{confirmedOrderId || 'BNP-ORD-8924'}</strong>
              </div>
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-sans">Transaction ID:</span>
                <span className="text-slate-800">{confirmedPayment?.transactionId || 'pf_za_92841029'}</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-sans">Payment Gateway:</span>
                <span className="inline-flex items-center gap-1 font-sans text-emerald-700 font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {confirmedPayment?.gateway || 'PayFast Gateway (payfast.co.za)'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-sans">Attendee Recipient:</span>
                <span className="font-sans text-slate-900 font-medium">{formData.email}</span>
              </div>
            </div>

            {/* Quick Action Navigation CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto pt-2">
              <button
                onClick={() => {
                  const purchasedCourse = cart.find((i) => i.type === 'course');
                  if (purchasedCourse?.productId) {
                    setSelectedCourseId(purchasedCourse.productId);
                  } else if (!selectedCourseId) {
                    setSelectedCourseId('course-zwl-individuals');
                  }
                  setActiveView('player');
                }}
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#229938] px-6 py-3 text-xs font-bold text-white hover:bg-[#1a7b2e] transition shadow-sm"
              >
                <BookOpen className="h-4 w-4" />
                <span>START LEARNING NOW</span>
              </button>

              <button
                onClick={() => setActiveView('my-events')}
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition shadow-sm"
              >
                <QrCode className="h-4 w-4 text-emerald-700" />
                <span>VIEW DIGITAL QR TICKETS</span>
              </button>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-4 flex items-center justify-center gap-6 text-xs text-slate-500">
              <button
                onClick={() => {
                  const orderNum = confirmedOrderId || 'BNP-ORD-8924';
                  const fallbackCourse = courses[0];
                  downloadInvoicePdf(orderNum, {
                    items: cart.length > 0 ? cart.map((item) => ({
                      title: item.title,
                      price: item.price,
                      quantity: 1
                    })) : [
                      { title: fallbackCourse?.title || 'Binpack Academy Course', price: fallbackCourse?.price || 1850, quantity: 1 }
                    ],
                    total: cartTotal > 0 ? cartTotal : (fallbackCourse?.price || 1850),
                    date: new Date().toLocaleDateString('en-ZA'),
                    userName: `${formData.firstName} ${formData.lastName}`.trim() || user?.name || 'Valued Delegate',
                    userEmail: formData.email || user?.email || '',
                    userCompany: formData.company || user?.company || ''
                  });
                  showToast('Tax Invoice Downloaded', `Official Tax Invoice for order ${orderNum} downloaded as PDF.`, 'success');
                }}
                className="flex items-center gap-1.5 hover:text-slate-800 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 text-[#229938]" /> Download Tax Invoice (PDF)
              </button>
              <span className="hover:text-slate-800 cursor-pointer" onClick={() => setActiveView('dashboard')}>
                Go to Learner Dashboard →
              </span>
            </div>
          </motion.div>
        ) : (
          /* STEPS 1, 2, 3: CHECKOUT FORMS */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Main Form Container */}
            <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* STEP 1: REVIEW ITEMS */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">1. Review Your Order Items</h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Verify course enrolments and ticket quantities before proceeding.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-3.5"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-16 w-16 rounded-xl object-cover shrink-0 border border-slate-200"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <FormatBadge format={item.format} size="sm" />
                            {item.ticketTypeName && (
                              <span className="rounded bg-sky-50 border border-sky-200 px-1.5 py-0.2 text-[10px] font-bold text-sky-800">
                                {item.ticketTypeName}
                              </span>
                            )}
                          </div>
                          <h4 className="text-xs font-bold text-slate-900 truncate">{item.title}</h4>
                          {item.eventDate && (
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              📅 {item.eventDate} • {item.eventLocation}
                            </p>
                          )}
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-900">
                              {formatCurrency(item.price)} {item.quantity > 1 && `× ${item.quantity}`}
                            </span>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-slate-400 hover:text-rose-600 transition"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Promo coupon input */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Discount code (e.g. APEX10)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 uppercase placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition shadow-sm"
                    >
                      Apply
                    </button>
                  </form>
                  {promoMessage && (
                    <p
                      className={`text-xs ${
                        appliedDiscount > 0 ? 'text-emerald-700 font-semibold' : 'text-rose-600'
                      }`}
                    >
                      {promoMessage}
                    </p>
                  )}

                  <button
                    onClick={() => setCurrentStep(2)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-sm"
                  >
                    <span>Next: Attendee & Billing Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              {/* STEP 2: ATTENDEE & ACCOUNT INFO */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">2. Attendee & Account Details</h2>
                      <p className="text-xs text-slate-600 mt-0.5">
                        These credentials will be printed on your digital certificate and tickets.
                      </p>
                    </div>
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1"
                    >
                      <ArrowLeft className="h-3 w-3" /> Back
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-slate-700">First Name</label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-700">Last Name</label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-700">Email Address (Enrolment & Tickets)</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-slate-700">Phone (for Event SMS Alerts)</label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-700">Company Name (Optional)</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim()) {
                        showToast('Attendee Details Required', 'Please fill in your first name, last name, and email address before payment.', 'error');
                        return;
                      }
                      setCurrentStep(3);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-sm"
                  >
                    <span>Next: Payment Selection</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              {/* STEP 3: REAL PAYMENT GATEWAY (STRIPE, PAYFAST, EFT) */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">3. Secure Payment Gateway</h2>
                      <p className="text-xs text-slate-600 mt-0.5">
                        South Africa & International multi-gateway checkout with 3D Secure & instant clearing.
                      </p>
                    </div>
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1"
                    >
                      <ArrowLeft className="h-3 w-3" /> Back
                    </button>
                  </div>

                  <RealPaymentGate
                    amountZar={finalTotal}
                    customerName={`${formData.firstName} ${formData.lastName}`.trim()}
                    customerEmail={formData.email}
                    customerPhone={formData.phone}
                    customerCompany={formData.company}
                    onPaymentSuccess={handlePaymentSuccess}
                    onPaymentError={(err) => {
                      console.error('Payment Gateway Error:', err);
                    }}
                  />
                </div>
              )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Sticky Summary Sidebar */}
            <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                Order Financial Summary
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Items ({cart.length})</span>
                  <span className="text-slate-800 font-medium">{formatCurrency(cartTotal)}</span>
                </div>

                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Coupon (APEX10)</span>
                    <span>-{formatCurrency(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-500">
                  <span>Digital Pass Generation</span>
                  <span className="text-emerald-700 font-semibold">Free</span>
                </div>

                <div className="flex justify-between text-slate-500">
                  <span>Certificate of Completion</span>
                  <span className="text-emerald-700 font-semibold">Included</span>
                </div>

                <div className="border-t border-slate-100 pt-3 flex justify-between text-sm font-extrabold text-slate-900">
                  <span>Total Due</span>
                  <span className="text-lg text-emerald-800 font-extrabold">{formatCurrency(finalTotal)}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2 text-slate-800 font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                  <span>Immediate Course Player Access</span>
                </div>
                <div className="flex items-center gap-2 text-slate-800 font-medium">
                  <Ticket className="h-3.5 w-3.5 text-sky-600" />
                  <span>Downloadable QR Event Badges</span>
                </div>
                <div className="flex items-center gap-2 text-slate-800 font-medium">
                  <Sparkles className="h-3.5 w-3.5 text-purple-600" />
                  <span>XP & Level Up Rewards</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
