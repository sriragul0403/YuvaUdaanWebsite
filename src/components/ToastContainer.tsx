import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="fixed right-4 bottom-4 z-[120] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {toasts.map((t) => {
          const style =
            t.type === 'success'
              ? 'border-emerald-200 bg-white text-slate-900'
              : t.type === 'error'
              ? 'border-rose-200 bg-white text-slate-900'
              : 'border-slate-200 bg-white text-slate-900';
          const Icon =
            t.type === 'success' ? CheckCircle2 : t.type === 'error' ? AlertTriangle : Info;
          const iconColor =
            t.type === 'success'
              ? 'text-emerald-600'
              : t.type === 'error'
              ? 'text-rose-600'
              : 'text-blue-600';

          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm shadow-lg ${style}`}
            >
              <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
              <p className="flex-1 leading-snug">{t.text}</p>
              <button
                onClick={() => dismissToast(t.id)}
                className="rounded-lg p-0.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
