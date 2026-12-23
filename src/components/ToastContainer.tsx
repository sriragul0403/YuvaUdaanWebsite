import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="fixed right-4 bottom-4 z-[120] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {toasts.map((t) => {
          const border =
            t.type === 'success'
              ? 'border-emerald-400/50 text-emerald-100'
              : t.type === 'error'
              ? 'border-rose-400/50 text-rose-100'
              : 'border-[#FFFFFF]/45 text-[#F4F4F5]';
          const Icon =
            t.type === 'success' ? CheckCircle2 : t.type === 'error' ? AlertTriangle : Info;
          const iconColor =
            t.type === 'success'
              ? 'text-emerald-400'
              : t.type === 'error'
              ? 'text-rose-400'
              : 'text-[#FFFFFF]';

          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className={`glass-card-strong flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm ${border}`}
            >
              <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
              <p className="flex-1 leading-snug">{t.text}</p>
              <button
                onClick={() => dismissToast(t.id)}
                className="rounded-lg p-0.5 text-[#F4F4F5]/75 transition hover:bg-white/10 hover:text-white"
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
