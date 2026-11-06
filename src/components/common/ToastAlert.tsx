import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const ToastAlert: React.FC = () => {
  const { activeToast } = useApp();

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />,
    error: <AlertCircle className="h-5 w-5 text-rose-400 shrink-0" />,
    info: <Info className="h-5 w-5 text-sky-400 shrink-0" />
  };

  const borderColors = {
    success: 'border-emerald-500/40 bg-slate-900/95 text-slate-100',
    error: 'border-rose-500/40 bg-slate-900/95 text-slate-100',
    info: 'border-sky-500/40 bg-slate-900/95 text-slate-100'
  };

  const currentType = (activeToast?.type as 'success' | 'error' | 'info') || 'info';

  return (
    <AnimatePresence>
      {activeToast && (
        <motion.div
          id="global-toast-alert"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-50 max-w-md"
        >
          <div className={`flex items-start gap-3 rounded-xl border p-4 shadow-2xl backdrop-blur-md ${borderColors[currentType]}`}>
            {icons[currentType]}
            <div className="flex-1 pr-2">
              <p className="font-semibold text-sm text-slate-100">{activeToast.title}</p>
              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{activeToast.message}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
