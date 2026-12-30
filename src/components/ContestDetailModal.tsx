import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Users,
  MapPin,
  Clock,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Award,
  ArrowRight,
  GitBranch,
  AlertCircle,
  UserCheck,
  Phone,
} from 'lucide-react';
import { Contest } from '../types';
import { getContestPoster, getPillarForContest, isRegistrationOpenNow } from '../data/contests';
import { DynamicIcon } from './ContestIcon';
import { useApp } from '../context/AppContext';

interface Props {
  contest: Contest | null;
  onClose: () => void;
}

export function ContestDetailModal({ contest, onClose }: Props) {
  const navigate = useNavigate();
  const { getContestTeamCount, settings } = useApp();

  useEffect(() => {
    if (!contest) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [contest, onClose]);

  const registeredCount = contest ? getContestTeamCount(contest.number) : 0;
  const slotsLeft = contest?.slotCap ? Math.max(0, contest.slotCap - registeredCount) : null;
  const isFull = contest?.slotCap ? slotsLeft === 0 : false;
  const pillar = contest ? getPillarForContest(contest.number) : null;

  const handleRegister = () => {
    if (!contest) return;
    onClose();
    navigate(`/register?contest=${contest.number}`);
  };

  return createPortal(
    <AnimatePresence>
      {contest && pillar && (
        <div className="fixed inset-0 z-[200] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
          />

          {/* Slide-Over Contest Sheet */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            initial={{ x: '100%', opacity: 0.8 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.8 }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            className="relative z-10 flex h-dvh w-full max-w-2xl flex-col overflow-hidden border-l border-[#E4E2DC] bg-[#F8F7F4] shadow-[-20px_0_60px_rgba(15,23,42,0.18)]"
          >
            {/* Top Pillar Strip */}
            <div className="h-1 w-full shrink-0" style={{ backgroundColor: pillar.color }} />

            {/* Pinned Header */}
            <div className="relative shrink-0 border-b border-[#E4E2DC] bg-white px-4 py-4 sm:px-8 sm:py-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${pillar.border} ${pillar.softBg}`}
                  >
                    <DynamicIcon name={contest.icon} className="h-5 w-5 sm:h-6 sm:w-6" style={{ color: pillar.color }} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-slate-700 uppercase">
                        Contest {contest.number} of 11 • {contest.code}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${pillar.border} ${pillar.softBg}`}
                      >
                        {pillar.name}
                      </span>
                      {contest.crossBranchRequired && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-emerald-700 uppercase">
                          <GitBranch className="h-3 w-3" /> ≥2 Branches
                        </span>
                      )}
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-extrabold leading-tight text-[#0F172A] sm:text-2xl">
                      {contest.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">{contest.tagline}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-900 hover:text-white sm:h-10 sm:w-10"
                  aria-label="Close contest details"
                >
                  <X className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-5 sm:space-y-6 sm:px-8">
              {/* Full Uncropped Contest Poster */}
              <a
                href={getContestPoster(contest.number)}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto block max-w-[380px] overflow-hidden rounded-2xl border border-[#E4E2DC] bg-white shadow-sm transition hover:shadow-md"
                title="Open full-size poster"
              >
                <img
                  src={getContestPoster(contest.number)}
                  alt={`${contest.title} official poster`}
                  className="block h-auto w-full object-contain"
                />
              </a>

              {/* Quick Meta */}
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <div className="rounded-2xl border border-[#E4E2DC] bg-white px-3 py-2.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                      <Users className="h-3 w-3" style={{ color: pillar.color }} /> Team Size
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[#0F172A]">
                      {contest.minTeamSize === contest.maxTeamSize
                        ? `${contest.minTeamSize} Members`
                        : `${contest.minTeamSize}–${contest.maxTeamSize} Members`}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#E4E2DC] bg-white px-3 py-2.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                      <CalendarCheck className="h-3 w-3" style={{ color: pillar.color }} /> Submit By
                    </div>
                    <div className="mt-0.5 text-xs font-bold leading-tight text-[#0F172A]">
                      {contest.submissionDeadline}
                    </div>
                  </div>
                  <div className="col-span-2 rounded-2xl border border-[#E4E2DC] bg-white px-3 py-2.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                      <Clock className="h-3 w-3" style={{ color: pillar.color }} /> Timing on 8 Jan
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-[#0F172A] sm:text-sm">
                      {contest.timing}
                    </div>
                  </div>
                </div>

                {/* Venue & Live Slots */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E4E2DC] bg-white px-4 py-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-700">
                    <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: pillar.color }} />
                    <span>
                      <strong className="text-[#0F172A]">Venue:</strong> {contest.venue}
                    </span>
                  </span>
                  {contest.slotCap ? (
                    <span className={`font-bold ${isFull ? 'text-rose-600' : 'text-emerald-700'}`}>
                      {isFull ? 'SLOTS FULL (60/60)' : `${slotsLeft} / ${contest.slotCap} Slots Left`}
                    </span>
                  ) : (
                    <span className="font-semibold text-emerald-700">
                      {registeredCount} {registeredCount === 1 ? 'team' : 'teams'} registered
                    </span>
                  )}
                </div>

                {/* Coordinators */}
                <div className="space-y-2 rounded-2xl border border-[#E4E2DC] bg-white px-4 py-3 text-xs text-slate-700">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <UserCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                      <span>
                        <strong className="text-[#0F172A]">Faculty Coordinator:</strong>{' '}
                        {contest.facultyCoordinator}
                      </span>
                    </div>
                    {contest.facultyPhone && (
                      <a
                        href={`tel:${contest.facultyPhone.replace(/\s+/g, '')}`}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-800 transition hover:bg-[#0F172A] hover:text-white"
                      >
                        <Phone className="h-3 w-3" />
                        {contest.facultyPhone}
                      </a>
                    )}
                  </div>
                  <div className="flex items-start gap-2 border-t border-slate-100 pt-2">
                    <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <div className="flex flex-1 flex-col gap-1">
                      <strong className="text-[#0F172A]">Student Coordinator(s):</strong>
                      {contest.studentCoordinatorList?.length ? (
                        <div className="flex flex-wrap gap-2">
                          {contest.studentCoordinatorList.map((sc) => (
                            <div
                              key={sc.name}
                              className="inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px]"
                            >
                              <span className="text-slate-800">{sc.name}</span>
                              {sc.phone && (
                                <a
                                  href={`tel:${sc.phone.replace(/\s+/g, '')}`}
                                  className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                                >
                                  <Phone className="h-2.5 w-2.5" />
                                  {sc.phone}
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-slate-700">{contest.studentCoordinators}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Aim & Procedure */}
              <section className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
                <h3 className="font-display text-xs font-bold tracking-wider uppercase" style={{ color: pillar.color }}>
                  Aim &amp; Procedure
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{contest.aim}</p>
                <ul className="mt-3 space-y-2">
                  {contest.whatYouDo.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Key Rules */}
              <section className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
                <h3 className="flex items-center gap-2 font-display text-xs font-bold tracking-wider text-slate-800 uppercase">
                  <AlertCircle className="h-4 w-4 text-amber-600" />
                  Team Size &amp; Key Rules
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {contest.rules.map((r, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: pillar.color }} />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Bring List */}
              <section className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
                <h3 className="flex items-center gap-2 font-display text-xs font-bold tracking-wider text-blue-700 uppercase">
                  <ClipboardList className="h-4 w-4" />
                  Submission &amp; Bring List
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-blue-800">
                    <strong>Submit:</strong> {contest.submissionRequired}
                  </span>
                  {contest.budgetLimit && (
                    <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-800">
                      <strong>Budget:</strong> {contest.budgetLimit}
                    </span>
                  )}
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {contest.bringList.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700"
                    >
                      <span className="font-bold" style={{ color: pillar.color }}>
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Judging Criteria */}
              <section className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-display text-xs font-bold tracking-wider text-[#0F172A] uppercase">
                    <Award className="h-4 w-4" style={{ color: pillar.color }} />
                    Marks Out of 100
                  </h3>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                    100 Marks
                  </span>
                </div>
                <div className="mt-3 space-y-3">
                  {contest.judgingCriteria.map((crit, idx) => (
                    <div key={idx}>
                      <div className="mb-1 flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-medium text-slate-700">{crit.label}</span>
                        <span className="font-display font-bold text-[#0F172A]">{crit.marks} pts</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${crit.marks}%` }}
                          transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: pillar.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {contest.themes && (
                <section className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
                  <h3 className="font-display text-xs font-bold tracking-wider text-amber-700 uppercase">
                    7 Runway Themes
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {contest.themes.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {contest.categories && (
                <section className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
                  <h3 className="font-display text-xs font-bold tracking-wider text-emerald-700 uppercase">
                    Categories
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {contest.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {contest.specialAwards && (
                <section className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
                  <h3 className="font-display text-xs font-bold tracking-wider text-slate-700 uppercase">
                    Special Awards
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {contest.specialAwards.map((aw) => (
                      <span
                        key={aw}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {aw}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {contest.subEvents && (
                <section className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
                  <h3 className="font-display text-xs font-bold tracking-wider text-amber-700 uppercase">
                    Included Sub-Events
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {contest.subEvents.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {contest.problemStatements && (
                <section className="rounded-2xl border border-[#E4E2DC] bg-white p-5">
                  <h3 className="font-display text-xs font-bold tracking-wider text-[#0F172A] uppercase">
                    Problem Statements ({contest.problemStatements.length})
                  </h3>
                  <div className="mt-3 space-y-2">
                    {contest.problemStatements.map((ps) => (
                      <div
                        key={ps.id}
                        className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-display text-xs font-bold" style={{ color: pillar.color }}>
                              {ps.id}
                            </span>
                            {ps.sdg && (
                              <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                                {ps.sdg}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] font-semibold text-slate-500 uppercase">
                            {ps.domain}
                          </span>
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-[#0F172A]">{ps.title}</div>
                        <div className="mt-0.5 text-xs text-slate-600">{ps.description}</div>
                        {ps.surveyData && (
                          <div className="mt-1 text-[11px] text-slate-500">
                            <strong>Survey:</strong> {ps.surveyData}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sticky Footer */}
            <div className="shrink-0 border-t border-[#E4E2DC] bg-white px-4 py-3.5 sm:px-8 sm:py-4">
              <button
                onClick={handleRegister}
                disabled={isFull || !isRegistrationOpenNow(settings.registrationOpen)}
                className="btn-gold flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm sm:text-base"
              >
                {!isRegistrationOpenNow(settings.registrationOpen)
                  ? 'Registrations Closed'
                  : isFull
                    ? 'All 60 Slots Filled'
                    : `Register for Contest ${contest.number}`}
                {!isFull && isRegistrationOpenNow(settings.registrationOpen) && <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />}
              </button>
              <p className="mt-1.5 text-center text-[11px] text-slate-500">
                Opens the 5-step form with {contest.shortTitle} auto-selected in Step 1.
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
