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

  const handleRegister = () => {
    if (!contest) return;
    onClose();
    navigate(`/register?contest=${contest.number}`);
  };

  return createPortal(
    <AnimatePresence>
      {contest && (
        <div className="fixed inset-0 z-[200] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#09090B]/75 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            initial={{ x: '100%', opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.6 }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            className="relative z-10 flex h-dvh w-full max-w-2xl flex-col overflow-hidden border-l border-[#FFFFFF]/30 bg-[#121215]/95 shadow-[-20px_0_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            {/* Compact Pinned Header */}
            <div className="relative shrink-0 border-b border-[#FFFFFF]/20 px-4 py-3 sm:px-8 sm:py-4">
              <div
                className="pointer-events-none absolute -top-20 -right-12 h-48 w-48 rounded-full blur-3xl opacity-35"
                style={{ backgroundColor: contest.accentColor }}
              />
              <div className="relative flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-[#121215]/90 shadow-lg sm:h-13 sm:w-13"
                    style={{ boxShadow: `0 0 28px ${contest.accentColor}40` }}
                  >
                    <DynamicIcon name={contest.icon} className="h-5 w-5 sm:h-6 sm:w-6" style={{ color: contest.accentColor }} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="rounded-full border border-[#FFFFFF]/35 bg-[#FFFFFF]/12 px-2 py-0.5 text-[9.5px] font-bold tracking-wider text-[#F4F4F5] uppercase sm:px-2.5 sm:text-[10px]">
                        Contest {contest.number} • {contest.code}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold tracking-wider uppercase sm:px-2.5 sm:text-[10px] ${
                          contest.type === 'primary'
                            ? 'border border-sky-400/35 bg-sky-400/12 text-sky-300'
                            : 'border border-emerald-400/35 bg-emerald-400/12 text-emerald-300'
                        }`}
                      >
                        {contest.type === 'primary' ? 'Primary' : 'Add-On'}
                      </span>
                      {contest.crossBranchRequired && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#71717A]/40 bg-[#71717A]/15 px-2 py-0.5 text-[9.5px] font-bold tracking-wider text-[#F4F4F5] uppercase sm:px-2.5 sm:text-[10px]">
                          <GitBranch className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> ≥2 Branches
                        </span>
                      )}
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-extrabold leading-tight text-white sm:mt-2 sm:text-2xl">
                      {contest.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#F4F4F5]/85 sm:mt-1 sm:text-sm">{contest.tagline}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="relative z-20 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white transition hover:bg-white hover:text-black sm:h-10 sm:w-10"
                  aria-label="Close contest details"
                >
                  <X className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-4 sm:space-y-6 sm:px-8 sm:py-5">
              {/* Quick Meta + Venue + Coordinators (scrolls cleanly with content) */}
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <div className="rounded-xl border border-white/8 bg-white/4 px-3 py-2">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#F4F4F5]/75 uppercase">
                      <Users className="h-3 w-3 text-[#FFFFFF]" /> Team Size
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-white">
                      {contest.minTeamSize === contest.maxTeamSize
                        ? `${contest.minTeamSize} Members`
                        : `${contest.minTeamSize}–${contest.maxTeamSize} Members`}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-white/4 px-3 py-2">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#F4F4F5]/75 uppercase">
                      <CalendarCheck className="h-3 w-3 text-[#FFFFFF]" /> Submit By
                    </div>
                    <div className="mt-0.5 text-xs font-bold leading-tight text-white">{contest.submissionDeadline}</div>
                  </div>
                  <div className="col-span-2 rounded-xl border border-white/8 bg-white/4 px-3 py-2">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#F4F4F5]/75 uppercase">
                      <Clock className="h-3 w-3 text-[#F4F4F5]" /> Timing on 8 Jan
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-white sm:text-sm">{contest.timing}</div>
                  </div>
                </div>

                {/* Venue & Live Slot Status */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/6 px-3.5 py-2 text-xs text-[#F4F4F5]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FFFFFF]" />
                    <span>
                      <strong className="text-white">Venue:</strong> {contest.venue}
                    </span>
                  </span>
                  {contest.slotCap ? (
                    <span className={`font-bold ${isFull ? 'text-rose-300' : 'text-emerald-300'}`}>
                      {isFull ? 'SLOTS FULL (60/60)' : `${slotsLeft} / ${contest.slotCap} Slots Left`}
                    </span>
                  ) : (
                    <span className="font-semibold text-emerald-300">
                      {registeredCount} {registeredCount === 1 ? 'team' : 'teams'} registered
                    </span>
                  )}
                </div>

                {/* Faculty & Student Coordinators */}
                <div className="space-y-2 rounded-xl border border-white/10 bg-white/4 px-3.5 py-2.5 text-xs text-zinc-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <UserCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white" />
                      <span>
                        <strong className="text-white">Faculty Coordinator:</strong>{' '}
                        {contest.facultyCoordinator}
                      </span>
                    </div>
                    {contest.facultyPhone && (
                      <a
                        href={`tel:${contest.facultyPhone.replace(/\s+/g, '')}`}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/20 bg-white/8 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-white hover:text-black"
                      >
                        <Phone className="h-3 w-3" />
                        {contest.facultyPhone}
                      </a>
                    )}
                  </div>
                  <div className="flex items-start gap-2 border-t border-white/8 pt-2">
                    <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-300" />
                    <div className="flex flex-1 flex-col gap-1.5">
                      <strong className="text-white">Student Coordinator(s):</strong>
                      {contest.studentCoordinatorList?.length ? (
                        <div className="flex flex-wrap gap-2">
                          {contest.studentCoordinatorList.map((sc) => (
                            <div
                              key={sc.name}
                              className="inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-white/12 bg-black/40 px-2.5 py-1 text-[11px]"
                            >
                              <span className="text-zinc-100">{sc.name}</span>
                              {sc.phone && (
                                <a
                                  href={`tel:${sc.phone.replace(/\s+/g, '')}`}
                                  className="inline-flex items-center gap-1 font-semibold text-white hover:underline"
                                >
                                  <Phone className="h-2.5 w-2.5" />
                                  {sc.phone}
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-zinc-200">{contest.studentCoordinators}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              {/* Aim & What You Do */}
              <section>
                <h3 className="font-display text-sm font-bold tracking-wider text-[#FFFFFF] uppercase">
                  Aim &amp; What You Do
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F4F4F5]">{contest.aim}</p>
                <ul className="mt-3 space-y-2">
                  {contest.whatYouDo.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F4F4F5]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Team Size & Rules */}
              <section className="rounded-2xl border border-white/10 bg-white/4 p-4 sm:p-5">
                <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-[#F4F4F5] uppercase">
                  <AlertCircle className="h-4 w-4 text-[#71717A]" />
                  Team Size &amp; Rules
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#F4F4F5]">
                  {contest.rules.map((r, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFFFFF]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Bring List */}
              <section>
                <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-sky-300 uppercase">
                  <ClipboardList className="h-4 w-4" />
                  Submission &amp; Bring List
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 text-sky-100">
                    <strong>Submit:</strong> {contest.submissionRequired}
                  </span>
                  {contest.budgetLimit && (
                    <span className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-emerald-200">
                      <strong>Budget:</strong> {contest.budgetLimit}
                    </span>
                  )}
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {contest.bringList.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 rounded-xl border border-white/8 bg-[#121215]/60 px-3 py-2.5 text-xs text-[#F4F4F5]"
                    >
                      <span className="font-bold text-[#FFFFFF]">0{idx + 1}</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Judging Criteria (100 Marks Breakdown) */}
              <section>
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-[#FFFFFF] uppercase">
                    <Award className="h-4 w-4" />
                    Judging Criteria
                  </h3>
                  <span className="rounded-full bg-[#FFFFFF]/15 px-2.5 py-0.5 text-xs font-bold text-[#F4F4F5]">
                    100 Marks Total
                  </span>
                </div>
                <div className="mt-3 space-y-3">
                  {contest.judgingCriteria.map((crit, idx) => (
                    <div key={idx}>
                      <div className="mb-1 flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-medium text-[#F4F4F5]">{crit.label}</span>
                        <span className="font-display font-bold text-[#FFFFFF]">{crit.marks} pts</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#121215]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${crit.marks}%` }}
                          transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-white to-zinc-300"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Themes / Sub-Events / Problem Statements preview */}
              {contest.themes && (
                <section>
                  <h3 className="font-display text-sm font-bold tracking-wider text-zinc-300 uppercase">
                    7 Runway Themes
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {contest.themes.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-zinc-100"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {contest.categories && (
                <section>
                  <h3 className="font-display text-sm font-bold tracking-wider text-emerald-300 uppercase">
                    Categories
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {contest.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-100"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {contest.specialAwards && (
                <section>
                  <h3 className="font-display text-sm font-bold tracking-wider text-[#FFFFFF] uppercase">
                    Special Awards
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {contest.specialAwards.map((aw) => (
                      <span
                        key={aw}
                        className="rounded-full border border-[#FFFFFF]/35 bg-[#FFFFFF]/10 px-3 py-1 text-xs font-medium text-[#F4F4F5]"
                      >
                        {aw}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {contest.subEvents && (
                <section>
                  <h3 className="font-display text-sm font-bold tracking-wider text-[#F4F4F5] uppercase">
                    Included Sub-Events
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {contest.subEvents.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-[#FFFFFF]/30 bg-[#FFFFFF]/10 px-3 py-1 text-xs font-medium text-[#F4F4F5]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {contest.problemStatements && (
                <section>
                  <h3 className="font-display text-sm font-bold tracking-wider text-[#F4F4F5] uppercase">
                    Problem Statements ({contest.problemStatements.length})
                  </h3>
                  <div className="mt-2.5 space-y-2">
                    {contest.problemStatements.map((ps) => (
                      <div
                        key={ps.id}
                        className="rounded-xl border border-white/8 bg-[#121215]/65 px-3.5 py-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-display text-xs font-bold text-[#FFFFFF]">{ps.id}</span>
                            {ps.sdg && (
                              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                                {ps.sdg}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] font-semibold text-[#F4F4F5]/75 uppercase">{ps.domain}</span>
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-white">{ps.title}</div>
                        <div className="mt-0.5 text-xs text-[#F4F4F5]/75">{ps.description}</div>
                        {ps.surveyData && (
                          <div className="mt-1.5 text-[11px] text-[#F4F4F5]/85">
                            <strong>Survey:</strong> {ps.surveyData}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sticky Footer CTA */}
            <div className="shrink-0 border-t border-[#FFFFFF]/20 bg-[#09090B]/95 px-4 py-3 backdrop-blur-xl sm:px-8 sm:py-4">
              <button
                onClick={handleRegister}
                disabled={isFull || !settings.registrationOpen}
                className="btn-gold flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base"
              >
                {!settings.registrationOpen
                  ? 'Registrations Closed'
                  : isFull
                  ? 'All 60 Slots Filled'
                  : `Register for Contest ${contest.number}`}
                {!isFull && settings.registrationOpen && <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />}
              </button>
              <p className="mt-1.5 text-center text-[10.5px] text-[#F4F4F5]/75 sm:mt-2 sm:text-[11px]">
                Clicking opens the 5-step form with {contest.shortTitle} auto-selected in Step 1.
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
