import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { FormatBadge, formatCurrency } from '../common/FormatBadge';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    clearCart,
    cartTotal,
    cartItemCount,
    setActiveView,
    requireAuthForAction
  } = useApp();

  const handleProceedToCheckout = () => {
    requireAuthForAction(() => {
      setIsCartOpen(false);
      setActiveView('checkout');
    }, 'Create a profile or log in to purchase tickets and complete your order.');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          id="cart-drawer-backdrop"
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/30 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCartOpen(false);
          }}
        >
          <motion.div
            id="cart-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#229938]" />
                <h2 className="text-base font-bold text-slate-900">Order Cart</h2>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                  {cartItemCount}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-400 mb-4">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="text-base font-semibold text-slate-800">Your cart is empty</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-xs">
                Explore our certified courses or live in-person training events to start building real-world skills.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setActiveView('courses');
                }}
                className="mt-5 rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 transition shadow-sm"
              >
                Explore Courses
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition hover:border-slate-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-16 w-16 rounded-lg object-cover shrink-0 border border-slate-200"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <FormatBadge format={item.format} size="sm" />
                    {item.type === 'event' && item.ticketTypeName && (
                      <span className="rounded bg-sky-50 border border-sky-200 px-1.5 py-0.5 text-[10px] font-bold text-sky-800">
                        {item.ticketTypeName} TICKET
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs font-semibold text-slate-900 line-clamp-1 leading-snug">{item.title}</h4>
                  {item.type === 'event' && item.eventDate && (
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      📅 {item.eventDate} • {item.eventLocation}
                    </p>
                  )}
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{formatCurrency(item.price)}</span>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 transition"
                      title="Remove from cart"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout */}
        {cart.length > 0 && (
          <div className="border-t border-slate-200 bg-white p-6 space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span className="text-slate-800 font-medium">{formatCurrency(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Immediate Access & Digital Tickets</span>
                <span className="text-emerald-700 font-semibold">Included</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2 text-sm font-bold text-slate-900">
                <span>Total Due</span>
                <span className="text-base text-emerald-800 font-extrabold">{formatCurrency(cartTotal)}</span>
              </div>
            </div>

            <button
              onClick={handleProceedToCheckout}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 text-sm font-bold text-white hover:bg-emerald-800 transition shadow-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
              <span>Instant course unlock & official digital QR tickets</span>
            </div>
          </div>
        )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
