import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { toPng } from 'html-to-image';
import { Download, Share2, CheckCircle2, MapPin, Clock, Sparkles } from 'lucide-react';
import { Registration } from '../types';
import { EVENT_CONFIG, getContestByNumber } from '../data/contests';
import { useApp } from '../context/AppContext';

export function TalentPassportCard({ registration }: { registration: Registration }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const { showToast } = useApp();

  const contest = getContestByNumber(registration.primaryContest);
  const addOns = (registration.addOnContests || [])
    .map((n) => getContestByNumber(n)?.shortTitle)
    .filter(Boolean);

  const qrPayload = JSON.stringify({
    teamId: registration.teamId,
    team: registration.teamName,
    contest: contest?.code || registration.contestCode,
    problem: registration.problemStatementId || registration.contestSpecificData?.fashionTheme || '',
    leader: registration.leader.fullName,
    regNo: registration.leader.registerNumber,
    event: 'Yuva Udaan 2027',
  });

  const handleDownloadPng = async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2.5,
        backgroundColor: '#09090B',
      });
      const link = document.createElement('a');
      link.download = `${registration.teamId}-Talent-Passport.png`;
      link.href = dataUrl;
      link.click();
      showToast('Digital Talent Passport saved as PNG!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Could not export PNG. Try taking a screenshot on mobile.', 'error');
    } finally {
      setDownloading(false);
    }
  };

  const handleShareWhatsApp = () => {
    const lines = [
      `*YUVA UDAAN 2027 — Digital Talent Passport*`,
      `SRM TRP Engineering College (8 Jan 2027)`,
      ``,
      `Team ID: *${registration.teamId}*`,
      `Team Name: *${registration.teamName}*`,
      `Contest: *Contest ${registration.primaryContest} — ${contest?.title || ''}*`,
      registration.problemStatementId ? `Problem ID: *${registration.problemStatementId}*` : '',
      registration.contestSpecificData?.fashionTheme
        ? `Theme: *${registration.contestSpecificData.fashionTheme}*`
        : '',
      addOns.length ? `Add-Ons: ${addOns.join(', ')}` : '',
      `Leader: ${registration.leader.fullName} (${registration.leader.registerNumber})`,
      `Venue: ${contest?.venue || 'Main Campus'}`,
      `Reporting Time: ${EVENT_CONFIG.reportingTimeLabel} (8 January 2027)`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(`https://wa.me/?text=${encodeURIComponent(lines)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Downloadable Dark-Gold Passport Card */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, rotateY: -18, scale: 0.92 }}
        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.015 }}
        className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border-2 border-[#FFFFFF]/70 bg-gradient-to-br from-[#121215] via-[#000000] to-[#121215] p-6 shadow-[0_24px_70px_-10px_rgba(255,255,255,0.35)] sm:p-7"
      >
        {/* Subtle holographic gold corners */}
        <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#FFFFFF]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-[#71717A]/18 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#71717A] via-[#F4F4F5] to-[#FFFFFF]" />

        {/* Card Header */}
        <div className="relative flex items-start justify-between gap-3 border-b border-[#FFFFFF]/25 pb-4">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.22em] text-[#FFFFFF] uppercase">
              <Sparkles className="h-3 w-3" /> Official Digital Talent Passport
            </div>
            <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white">
              YUVA UDAAN <span className="text-gold-gradient">2027</span>
            </h3>
            <p className="text-[11px] text-[#F4F4F5]">
              {EVENT_CONFIG.collegeName} • SDG Cell &amp; NCC
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/45 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-300 uppercase">
            <CheckCircle2 className="h-3 w-3" /> {registration.status}
          </span>
        </div>

        {/* Team ID + QR */}
        <div className="relative mt-5 flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full flex-1 space-y-3 text-left">
            <div>
              <div className="text-[10px] font-semibold tracking-[0.18em] text-[#F4F4F5]/75 uppercase">
                Unique Team ID
              </div>
              <div className="mt-0.5 font-display text-3xl font-extrabold tracking-wider text-gold-gradient">
                {registration.teamId}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-semibold tracking-wider text-[#F4F4F5]/75 uppercase">
                Team Name
              </div>
              <div className="font-display text-lg font-bold text-white">{registration.teamName}</div>
            </div>

            <div>
              <div className="text-[10px] font-semibold tracking-wider text-[#F4F4F5]/75 uppercase">
                Primary Contest
              </div>
              <div className="text-sm font-semibold text-[#F4F4F5]">
                #{registration.primaryContest} • {contest?.title || registration.contestCode}
              </div>
              {registration.problemStatementId && (
                <div className="mt-0.5 inline-block rounded-md bg-[#FFFFFF]/15 px-2 py-0.5 text-xs font-bold text-[#FFFFFF]">
                  Problem ID: {registration.problemStatementId}
                </div>
              )}
              {registration.contestSpecificData?.fashionTheme && (
                <div className="mt-0.5 inline-block rounded-md bg-white/15 px-2 py-0.5 text-xs font-bold text-zinc-200">
                  Theme: {registration.contestSpecificData.fashionTheme}
                </div>
              )}
              {addOns.length > 0 && (
                <div className="mt-1 text-[11px] text-emerald-300">
                  + Add-On: {addOns.join(', ')}
                </div>
              )}
            </div>
          </div>

          {/* Scannable QR Box */}
          <div className="flex shrink-0 flex-col items-center rounded-2xl border-2 border-[#FFFFFF]/60 bg-white p-3 shadow-[0_0_24px_rgba(255,255,255,0.28)]">
            <QRCodeSVG
              value={qrPayload}
              size={112}
              level="M"
              bgColor="#FFFFFF"
              fgColor="#09090B"
            />
            <span className="mt-1.5 font-mono text-[9px] font-bold tracking-wider text-white">
              SCAN AT CHECK-IN
            </span>
          </div>
        </div>

        {/* Bottom Info Strip */}
        <div className="relative mt-5 grid grid-cols-1 gap-2.5 rounded-2xl border border-[#FFFFFF]/20 bg-[#09090B]/75 p-3.5 text-xs sm:grid-cols-2">
          <div>
            <div className="text-[10px] font-semibold tracking-wider text-[#F4F4F5]/75 uppercase">
              Team Leader
            </div>
            <div className="mt-0.5 font-semibold text-white">{registration.leader.fullName}</div>
            <div className="text-[11px] text-[#F4F4F5]">
              {registration.leader.registerNumber} • {registration.leader.department}
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-start gap-1.5 text-[#F4F4F5]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFFFFF]" />
              <span>{contest?.venue || 'Main Auditorium'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#F4F4F5]">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#F4F4F5]" />
              <span>
                Reporting: <strong>{EVENT_CONFIG.reportingTimeLabel}</strong> • 8 Jan 2027
              </span>
            </div>
          </div>
        </div>

        <div className="relative mt-3 flex items-center justify-between text-[10px] text-[#F4F4F5]/75">
          <span>Members: {1 + (registration.members?.length || 0)}</span>
          <span>Free Entry (₹0) • Bring College ID</span>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={downloading}
          className="btn-gold flex flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm"
        >
          <Download className="h-4 w-4" />
          {downloading ? 'Rendering PNG...' : 'Download Passport (PNG)'}
        </button>
        <button
          type="button"
          onClick={handleShareWhatsApp}
          className="btn-glass flex flex-1 items-center justify-center gap-2 rounded-2xl border-emerald-400/40 px-5 py-3.5 text-sm text-emerald-200 hover:bg-emerald-500/15"
        >
          <Share2 className="h-4 w-4" />
          Share via WhatsApp
        </button>
      </div>
    </div>
  );
}
