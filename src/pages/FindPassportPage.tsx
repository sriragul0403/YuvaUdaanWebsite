import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, TicketCheck, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Registration } from '../types';
import { TalentPassportCard } from '../components/TalentPassportCard';

export function FindPassportPage() {
  const { registrations, dataLoading } = useApp();
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [found, setFound] = useState<Registration | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = query.trim().toLowerCase();
    const digits = raw.replace(/\D/g, '');
    if (!raw) return;

    const match = registrations.find((r) => {
      if (r.status === 'Disqualified') return false;
      if (r.teamId?.trim().toLowerCase() === raw) return true;
      if (digits.length === 10 && (r.leader?.phone || '').replace(/\D/g, '') === digits) return true;
      if (digits.length === 12) {
        if ((r.leader?.registerNumber || '').replace(/\D/g, '') === digits) return true;
        if ((r.members || []).some((m) => (m.registerNumber || '').replace(/\D/g, '') === digits)) return true;
      }
      if (r.leader?.email?.trim().toLowerCase() === raw) return true;
      return false;
    });

    setFound(match || null);
    setSearched(true);
  };

  return (
    <main className="relative z-10 mx-auto min-h-screen max-w-4xl px-4 pt-28 pb-20 sm:px-6">
      <div className="mb-8 text-center">
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-[#0F172A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </Link>
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-700">
          <TicketCheck className="h-6 w-6" />
        </div>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
          Find My <span className="text-gold-gradient">Talent Passport</span>
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Enter your Team ID, Leader Email, 10-digit Phone, or 12-digit Register Number to recover your QR pass.
        </p>
      </div>

      <motion.form
        onSubmit={handleSearch}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card mx-auto flex max-w-xl flex-col gap-3 rounded-3xl p-4 sm:flex-row sm:p-5"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., YU27-FM-001 or 9876543210"
            className="glass-input w-full rounded-xl py-3 pr-4 pl-10 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={dataLoading || !query.trim()}
          className="btn-gold rounded-xl px-6 py-3 text-sm"
        >
          {dataLoading ? 'Loading...' : 'Find Passport'}
        </button>
      </motion.form>

      <div className="mt-8">
        {found && <TalentPassportCard registration={found} />}

        {searched && !found && (
          <div className="glass-card mx-auto flex max-w-xl items-start gap-3 rounded-2xl border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <strong className="block">No registration found</strong>
              <span className="text-xs text-amber-800">
                Double-check your Team ID, phone number, email, or register number. If you haven&apos;t registered yet,{' '}
                <Link to="/register" className="font-bold underline">
                  register your team here
                </Link>
                .
              </span>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
