import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { toPng } from 'html-to-image';
import {
  ArrowLeft,
  Award,
  Download,
  Lock,
  Printer,
  CheckCircle2,
  AlertTriangle,
  Users,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CertificateType, TeamMember } from '../types';
import { getContestByNumber } from '../data/contests';
import { CertificateTemplate } from '../components/CertificateTemplate';

export function CertificatePage() {
  const { teamId } = useParams<{ teamId: string }>();
  const { registrations, settings, user, dataLoading, showToast } = useApp();

  const registration = useMemo(() => {
    const norm = (teamId || '').trim().toLowerCase();
    return registrations.find((r) => r.teamId?.trim().toLowerCase() === norm) || null;
  }, [registrations, teamId]);

  const allMembers = useMemo<{ member: TeamMember; isLeader: boolean }[]>(() => {
    if (!registration) return [];
    return [
      { member: registration.leader, isLeader: true },
      ...(registration.members || []).map((m) => ({ member: m, isLeader: false })),
    ];
  }, [registration]);

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [previewType, setPreviewType] = useState<CertificateType | null>(null);
  const [scale, setScale] = useState(1);

  const previewWrapRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScale = () => {
      const w = previewWrapRef.current?.clientWidth || window.innerWidth - 32;
      setScale(Math.min(1, w / 1120));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [registration]);

  const contest = registration ? getContestByNumber(registration.primaryContest) : undefined;
  const activeEntry = allMembers[selectedIdx] || allMembers[0];
  const isCheckedIn = registration?.status === 'Checked-In';
  const isGlobalOpen = Boolean(settings.certificatesOpen);
  const isOrganiserPreview = Boolean(user);
  const canDownload = isOrganiserPreview || (isGlobalOpen && isCheckedIn);

  const activeType: CertificateType =
    previewType || registration?.certificateType || 'Participation';

  const captureCurrentPng = async (filename: string) => {
    if (!exportRef.current) return;
    const dataUrl = await toPng(exportRef.current, {
      cacheBust: true,
      pixelRatio: 2,
      width: 1120,
      height: 792,
      backgroundColor: '#FFFFFF',
    });
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.click();
  };

  const handleDownloadOne = async () => {
    if (!registration || !activeEntry) return;
    setDownloading(true);
    try {
      const safeName = activeEntry.member.fullName.replace(/[^a-zA-Z0-9]+/g, '-');
      await captureCurrentPng(
        `YuvaUdaan2027-${activeType}-${registration.teamId}-${safeName}.png`
      );
      showToast(`Certificate downloaded for ${activeEntry.member.fullName}!`, 'success');
    } catch (err) {
      console.error(err);
      showToast('Could not generate PNG. Please try Print / Save as PDF.', 'error');
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadAll = async () => {
    if (!registration || allMembers.length === 0) return;
    setDownloadingAll(true);
    try {
      for (let i = 0; i < allMembers.length; i++) {
        setSelectedIdx(i);
        // Let React render the selected teammate into the offscreen export node
        await new Promise((res) => setTimeout(res, 220));
        const safeName = allMembers[i].member.fullName.replace(/[^a-zA-Z0-9]+/g, '-');
        await captureCurrentPng(
          `YuvaUdaan2027-${activeType}-${registration.teamId}-${safeName}.png`
        );
      }
      showToast(`Downloaded all ${allMembers.length} team certificates!`, 'success');
    } catch (err) {
      console.error(err);
      showToast('Some certificates could not be exported. Try downloading individually.', 'error');
    } finally {
      setDownloadingAll(false);
    }
  };

  if (dataLoading) {
    return (
      <main className="relative z-10 flex min-h-screen items-center justify-center pt-24">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[#0F172A]" />
      </main>
    );
  }

  if (!registration) {
    return (
      <main className="relative z-10 mx-auto flex min-h-screen max-w-xl items-center justify-center px-4 pt-28 pb-16">
        <div className="glass-card-strong w-full rounded-3xl p-8 text-center">
          <AlertTriangle className="mx-auto h-11 w-11 text-amber-600" />
          <h1 className="mt-4 font-display text-2xl font-extrabold text-[#0F172A]">
            Team Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            No registration matched Team ID <strong className="font-mono">{teamId}</strong>.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/passport" className="btn-glass rounded-xl px-5 py-2.5 text-sm">
              Find My Passport
            </Link>
            <Link to="/" className="btn-gold rounded-xl px-5 py-2.5 text-sm">
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!canDownload) {
    return (
      <main className="relative z-10 mx-auto flex min-h-screen max-w-2xl items-center justify-center px-4 pt-28 pb-16">
        <div className="glass-card-strong w-full rounded-3xl p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-200 bg-amber-50 text-amber-700">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#0F172A]">
            Certificates Not Unlocked Yet
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Team <strong className="text-[#0F172A]">{registration.teamName}</strong> ({registration.teamId}) —{' '}
            {contest?.title}
          </p>

          <div className="mx-auto mt-6 max-w-md space-y-2.5 text-left text-xs">
            <div
              className={`flex items-center justify-between rounded-xl border px-4 py-3 font-semibold ${
                isCheckedIn
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              <span>1. Event Check-In Verified</span>
              <span>{isCheckedIn ? '✓ Checked-In' : `Status: ${registration.status}`}</span>
            </div>
            <div
              className={`flex items-center justify-between rounded-xl border px-4 py-3 font-semibold ${
                isGlobalOpen
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              <span>2. Certificates Released by Organisers</span>
              <span>{isGlobalOpen ? '✓ Released' : 'Not yet open'}</span>
            </div>
          </div>

          <p className="mt-5 text-xs text-slate-500">
            Once your team checks in on <strong>8 January 2027</strong> and organisers release
            certificates, scan this same QR code again to download certificates for every teammate.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/passport" className="btn-glass rounded-xl px-5 py-2.5 text-sm">
              Back to Passport Finder
            </Link>
            <Link to="/" className="btn-gold rounded-xl px-5 py-2.5 text-sm">
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative z-10 mx-auto min-h-screen max-w-7xl px-4 pt-28 pb-20 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Link
            to="/passport"
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Passport Finder
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-[10px] font-bold tracking-wider text-emerald-700 uppercase">
              <CheckCircle2 className="h-3 w-3" /> Verified Team • {registration.teamId}
            </span>
            {isOrganiserPreview && !(isGlobalOpen && isCheckedIn) && (
              <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-[10px] font-bold tracking-wider text-blue-700 uppercase">
                <Sparkles className="h-3 w-3" /> Organiser Preview Mode
              </span>
            )}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {registration.teamName} <span className="text-gold-gradient">Certificates</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Contest #{registration.primaryContest} • {contest?.title} • {allMembers.length} team{' '}
            {allMembers.length === 1 ? 'member' : 'members'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadOne}
            disabled={downloading || downloadingAll}
            className="btn-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm"
          >
            <Download className="h-4 w-4" />
            {downloading ? 'Generating PNG...' : 'Download PNG'}
          </button>
          {allMembers.length > 1 && (
            <button
              type="button"
              onClick={handleDownloadAll}
              disabled={downloading || downloadingAll}
              className="btn-glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm"
            >
              <Users className="h-4 w-4 text-emerald-600" />
              {downloadingAll ? 'Downloading All...' : `Download All (${allMembers.length})`}
            </button>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm"
          >
            <Printer className="h-4 w-4 text-slate-600" />
            Print / PDF
          </button>
        </div>
      </div>

      {/* Organiser Tier Preview Switcher */}
      {isOrganiserPreview && (
        <div className="glass-card mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 text-xs">
          <span className="flex items-center gap-1.5 font-bold text-slate-700">
            <Award className="h-4 w-4 text-amber-600" />
            Preview Certificate Design Tier (assigned tier: <strong>{registration.certificateType || 'Participation'}</strong>):
          </span>
          <div className="flex gap-1.5">
            {(['Participation', 'Merit', 'Winner'] as CertificateType[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setPreviewType(t)}
                className={`rounded-lg px-3 py-1.5 font-bold transition ${
                  activeType === t
                    ? 'bg-[#0F172A] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Teammate Selector Cards */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {allMembers.map((entry, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={`${entry.member.registerNumber}-${idx}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`flex flex-col rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-[#0F172A] bg-white shadow-md ring-2 ring-[#0F172A]/10'
                  : 'border-slate-200 bg-white/80 hover:border-slate-400'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  {entry.isLeader ? 'Team Leader' : `Member ${idx + 1}`}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${
                    active ? 'bg-[#0F172A] text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {activeType}
                </span>
              </div>
              <div className="mt-1.5 truncate font-display text-sm font-bold text-[#0F172A]">
                {entry.member.fullName}
              </div>
              <div className="mt-0.5 truncate text-[11px] text-slate-500">
                {entry.member.registerNumber} • {entry.member.department} • {entry.member.year}
              </div>
            </button>
          );
        })}
      </div>

      {/* Responsive Live Scaled Certificate Preview */}
      {activeEntry && (
        <div ref={previewWrapRef} className="w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-100/70 p-3 shadow-inner sm:p-5">
          <div
            className="mx-auto origin-top-left"
            style={{
              width: `${1120 * scale}px`,
              height: `${792 * scale}px`,
            }}
          >
            <div
              style={{
                width: '1120px',
                height: '792px',
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
            >
              <CertificateTemplate
                registration={registration}
                member={activeEntry.member}
                isLeader={activeEntry.isLeader}
                typeOverride={activeType}
              />
            </div>
          </div>
        </div>
      )}

      {/* Offscreen Unscaled Node Used for Ultra-Crisp PNG Export */}
      {activeEntry && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 -left-[9999px]"
        >
          <CertificateTemplate
            ref={exportRef}
            registration={registration}
            member={activeEntry.member}
            isLeader={activeEntry.isLeader}
            typeOverride={activeType}
          />
        </div>
      )}
    </main>
  );
}
