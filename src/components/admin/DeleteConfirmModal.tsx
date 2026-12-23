import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Trash2, AlertTriangle } from 'lucide-react';
import { Registration } from '../../types';

export function DeleteConfirmModal({
  team,
  deleting,
  onCancel,
  onConfirm,
}: {
  team: Registration | null;
  deleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return createPortal(
    <AnimatePresence>
      {team && (
        <div className="fixed inset-0 z-[220] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="absolute inset-0 bg-[#09090B]/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            className="glass-card-strong relative z-10 w-full max-w-md rounded-3xl border-rose-400/40 p-6 text-center"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/18 text-rose-400">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-white">Delete Registration?</h3>
            <p className="mt-2 text-sm text-[#F4F4F5]">
              Are you sure you want to permanently remove{' '}
              <strong className="text-white">{team.teamName}</strong> ({team.teamId})?
            </p>
            <p className="mt-2 text-xs text-emerald-300">
              Any reserved slot cap (Fashion Show or Thathamangalam statement) will be freed
              automatically.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button onClick={onCancel} className="btn-glass rounded-xl px-5 py-2.5 text-sm">
                Cancel
              </button>
              <button
                onClick={onConfirm}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-5 py-2.5 font-display text-sm font-bold text-white transition hover:bg-rose-400 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />
                {deleting ? 'Removing...' : 'Delete Team'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
