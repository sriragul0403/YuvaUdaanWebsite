import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Mail, ArrowRight, ArrowLeft, AlertTriangle } from 'lucide-react';
import { signInAdmin } from '../services/dataService';
import { useApp } from '../context/AppContext';

export function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { user, isLiveFirebase, showToast } = useApp();

  useEffect(() => {
    if (user) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInAdmin(email, password);
      showToast('Signed in to Yuva Udaan Admin Dashboard', 'success');
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center px-4 pt-24 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card-strong w-full max-w-md rounded-3xl p-7 sm:p-8"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4F4F5]/75 transition hover:text-[#FFFFFF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </Link>

        <div className="mt-5 flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FFFFFF]/40 bg-gradient-to-br from-[#FFFFFF]/20 to-[#71717A]/20 shadow-[0_0_28px_rgba(255,255,255,0.28)]">
            <ShieldCheck className="h-7 w-7 text-[#FFFFFF]" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-extrabold text-white">
            Organizer Admin Portal
          </h1>
          <p className="mt-1 text-xs text-[#F4F4F5]">
            Restricted to authorized SDG Cell &amp; NCC coordinators •{' '}
            {isLiveFirebase ? 'Firebase Authentication' : 'Local Preview Mode'}
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#F4F4F5]">Admin Email</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F4F4F5]/75" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@srmtrp.edu"
                className="glass-input w-full rounded-xl py-3 pr-4 pl-10 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#F4F4F5]">Password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F4F4F5]/75" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="glass-input w-full rounded-xl py-3 pr-4 pl-10 text-sm"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-400/35 bg-rose-500/14 px-3.5 py-2.5 text-xs text-rose-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-gold flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm"
          >
            {loading ? 'Signing in...' : 'Sign In to Dashboard'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {!isLiveFirebase && (
          <div className="mt-5 rounded-2xl border border-blue-400/25 bg-blue-950/40 p-3.5 text-[11px] leading-relaxed text-blue-200">
            <strong className="text-[#FFFFFF]">Preview Credentials:</strong>{' '}
            <code className="text-white">admin@srmtrp.edu</code> /{' '}
            <code className="text-white">Yuva2027!</code>
            <br />
            Once you add Firebase keys to <code className="text-white">.env</code>, this portal
            switches strictly to Firebase Auth.
          </div>
        )}
      </motion.div>
    </main>
  );
}
