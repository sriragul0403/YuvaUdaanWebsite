import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { toPng } from 'html-to-image';
import { Download, Share2, CheckCircle2, MapPin, Clock, Sparkles, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Registration } from '../types';
import { EVENT_CONFIG, getContestByNumber, getPillarForContest } from '../data/contests';
import { useApp } from '../context/AppContext';

export function TalentPassportCard({ registration }: { registration: Registration }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const { showToast } = useApp();

  const contest = getContestByNumber(registration.primaryContest);
  const pillar = getPillarForContest(registration.primaryContest);
  const addOns = (registration.addOnContests || [])
    .map((n) => getContestByNumber(n)?.shortTitle)
    .filter(Boolean);

  const certificateUrl = `https://yuva-udaan-2027-srm.web.app/certificate/${registration.teamId}`;
  const qrPayload = certificateUrl;

  const handleDownloadPng = async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2.5,
        backgroundColor: '#FFFFFF',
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
      {/* Crisp Editorial Digital Talent Passport */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, rotateY: -12, scale: 0.94 }}
        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.015 }}
        className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border-2 border-[#0F172A] bg-white p-6 text-left shadow-[0_24px_60px_-20px_rgba(15,23,42,0.22)] sm:p-7"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2563EB] via-[#059669] to-[#D97706]" />

        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase">
              <Sparkles className="h-3 w-3 text-[#D97706]" /> Official Digital Talent Passport
            </div>
            <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0F172A]">
              YUVA UDAAN <span className="text-gold-gradient">2027</span>
            </h3>
            <p className="text-[11px] text-slate-500">
              {EVENT_CONFIG.collegeName} • SDG Cell &amp; NCC
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 uppercase">
            <CheckCircle2 className="h-3 w-3" /> {registration.status}
          </span>
        </div>

        {/* Team ID + Scannable QR */}
        <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full flex-1 space-y-3 text-left">
            <div>
              <div className="text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase">
                Unique Team ID
              </div>
              <div
                className="mt-0.5 font-display text-3xl font-extrabold tracking-wider"
                style={{ color: pillar.color }}
              >
                {registration.teamId}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                Team Name
              </div>
              <div className="font-display text-lg font-bold text-[#0F172A]">{registration.teamName}</div>
            </div>

            <div>
              <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                Primary Contest
              </div>
              <div className="text-sm font-semibold text-slate-800">
                #{registration.primaryContest} • {contest?.title || registration.contestCode}
              </div>
              {registration.problemStatementId && (
                <div className={`mt-1 inline-block rounded-md border px-2 py-0.5 text-xs font-bold ${pillar.border} ${pillar.softBg}`}>
                  Problem ID: {registration.problemStatementId}
                </div>
              )}
              {registration.contestSpecificData?.fashionTheme && (
                <div className="mt-1 inline-block rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-800">
                  Theme: {registration.contestSpecificData.fashionTheme}
                </div>
              )}
              {addOns.length > 0 && (
                <div className="mt-1 text-[11px] font-medium text-emerald-700">
                  + Add-On: {addOns.join(', ')}
                </div>
              )}
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center rounded-2xl border border-slate-200 bg-[#F8F7F4] p-3">
            <QRCodeSVG
              value={qrPayload}
              size={112}
              level="M"
              bgColor="#FFFFFF"
              fgColor="#0F172A"
            />
            <span className="mt-1.5 font-mono text-[9px] font-bold tracking-wider text-[#0F172A]">
              SCAN FOR CERTIFICATE
            </span>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 rounded-2xl border border-slate-200 bg-[#F8F7F4] p-3.5 text-xs sm:grid-cols-2">
          <div>
            <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Team Leader
            </div>
            <div className="mt-0.5 font-semibold text-[#0F172A]">{registration.leader.fullName}</div>
            <div className="text-[11px] text-slate-600">
              {registration.leader.registerNumber} • {registration.leader.department}
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-start gap-1.5 text-slate-700">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: pillar.color }} />
              <span>{contest?.venue || 'Main Auditorium'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-700">
              <Clock className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              <span>
                Reporting: <strong>{EVENT_CONFIG.reportingTimeLabel}</strong> • 8 Jan 2027
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-[10px] font-medium text-slate-500">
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
          className="btn-glass flex flex-1 items-center justify-center gap-2 rounded-2xl border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm text-emerald-800 hover:bg-emerald-100"
        >
          <Share2 className="h-4 w-4" />
          Share via WhatsApp
        </button>
      </div>
      <Link
        to={`/certificate/${registration.teamId}`}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline"
      >
        <Award className="h-3.5 w-3.5" />
        Open Team Certificates Page
      </Link>
    </div>
  );
}
