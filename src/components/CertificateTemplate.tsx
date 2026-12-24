import { forwardRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CertificateType, Registration, TeamMember } from '../types';
import { EVENT_CONFIG, getContestByNumber } from '../data/contests';

interface CertificateTheme {
  label: string;
  headline: string;
  verb: string;
  outerBg: string;
  borderOuter: string;
  borderInner: string;
  cornerColor: string;
  accentPrimary: string;
  accentSecondary: string;
  badgeBg: string;
  badgeText: string;
  nameColor: string;
  ribbonTop: string;
  sealBg: string;
  sealRing: string;
  watermarkColor: string;
}

const THEMES: Record<CertificateType, CertificateTheme> = {
  Winner: {
    label: 'WINNER',
    headline: 'Certificate of Excellence',
    verb: 'has been awarded the distinction of WINNER in',
    outerBg: 'linear-gradient(145deg, #FFFCF2 0%, #FFF7E0 52%, #FDF2D0 100%)',
    borderOuter: '#8B6508',
    borderInner: '#D4A017',
    cornerColor: '#B8860B',
    accentPrimary: '#7C5306',
    accentSecondary: '#B8860B',
    badgeBg: 'linear-gradient(135deg, #9A6B06 0%, #D4A017 50%, #9A6B06 100%)',
    badgeText: '#FFFFFF',
    nameColor: '#1E1603',
    ribbonTop: 'linear-gradient(90deg, #7C5306 0%, #D4A017 30%, #F5CE5E 50%, #D4A017 70%, #7C5306 100%)',
    sealBg: 'linear-gradient(135deg, #B8860B 0%, #EAB308 55%, #926305 100%)',
    sealRing: '#FEF08A',
    watermarkColor: 'rgba(180, 130, 11, 0.06)',
  },
  Merit: {
    label: 'MERIT',
    headline: 'Certificate of Merit',
    verb: 'has earned SPECIAL MERIT RECOGNITION in',
    outerBg: 'linear-gradient(145deg, #F8FAFC 0%, #EFF6FF 52%, #E2E8F0 100%)',
    borderOuter: '#1E3A8A',
    borderInner: '#64748B',
    cornerColor: '#1D4ED8',
    accentPrimary: '#1E3A8A',
    accentSecondary: '#475569',
    badgeBg: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #1E40AF 100%)',
    badgeText: '#FFFFFF',
    nameColor: '#0F172A',
    ribbonTop: 'linear-gradient(90deg, #1E3A8A 0%, #3B82F6 35%, #CBD5E1 50%, #3B82F6 65%, #1E3A8A 100%)',
    sealBg: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 55%, #0F172A 100%)',
    sealRing: '#BFDBFE',
    watermarkColor: 'rgba(30, 58, 138, 0.055)',
  },
  Participation: {
    label: 'PARTICIPATION',
    headline: 'Certificate of Participation',
    verb: 'has actively participated in',
    outerBg: 'linear-gradient(145deg, #FFFFFF 0%, #FBF9F4 52%, #F3EFE6 100%)',
    borderOuter: '#0F172A',
    borderInner: '#059669',
    cornerColor: '#D97706',
    accentPrimary: '#0F172A',
    accentSecondary: '#059669',
    badgeBg: 'linear-gradient(135deg, #0F172A 0%, #1E293B 60%, #059669 100%)',
    badgeText: '#FFFFFF',
    nameColor: '#0F172A',
    ribbonTop: 'linear-gradient(90deg, #2563EB 0%, #059669 50%, #D97706 100%)',
    sealBg: 'linear-gradient(135deg, #059669 0%, #10B981 55%, #047857 100%)',
    sealRing: '#A7F3D0',
    watermarkColor: 'rgba(15, 23, 42, 0.045)',
  },
};

function CornerFlourish({ color, className }: { color: string; className: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`pointer-events-none absolute h-16 w-16 ${className}`}
      fill="none"
    >
      <path d="M4 4 H46 M4 4 V46" stroke={color} strokeWidth="2.5" />
      <path d="M12 12 H34 M12 12 V34" stroke={color} strokeWidth="1.2" opacity="0.7" />
      <circle cx="12" cy="12" r="2.8" fill={color} />
      <path d="M4 22 C16 22, 22 16, 22 4" stroke={color} strokeWidth="1.2" opacity="0.8" />
    </svg>
  );
}

export interface CertificateTemplateProps {
  registration: Registration;
  member: TeamMember;
  isLeader: boolean;
  typeOverride?: CertificateType;
  awardLabelOverride?: string;
}

export const CertificateTemplate = forwardRef<HTMLDivElement, CertificateTemplateProps>(
  function CertificateTemplate(
    { registration, member, isLeader, typeOverride, awardLabelOverride },
    ref
  ) {
    const certType: CertificateType = typeOverride || registration.certificateType || 'Participation';
    const theme = THEMES[certType];
    const contest = getContestByNumber(registration.primaryContest);
    const awardLabel = awardLabelOverride || registration.certificateAwardLabel;
    const verifyUrl = `https://yuva-udaan-2027-srm.web.app/certificate/${registration.teamId}`;

    return (
      <div
        ref={ref}
        style={{
          width: '1120px',
          height: '792px',
          background: theme.outerBg,
          fontFamily: '"Inter", system-ui, sans-serif',
        }}
        className="relative flex flex-col justify-between overflow-hidden p-8 text-[#0F172A] shadow-2xl"
      >
        {/* Top & Bottom Metallic Accent Bars */}
        <div
          style={{ background: theme.ribbonTop }}
          className="absolute inset-x-0 top-0 h-2.5"
        />
        <div
          style={{ background: theme.ribbonTop }}
          className="absolute inset-x-0 bottom-0 h-2.5"
        />

        {/* Subtle Watermark Sunburst Crest */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-90"
        >
          <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
            <circle cx="200" cy="200" r="175" stroke={theme.watermarkColor} strokeWidth="18" />
            <circle cx="200" cy="200" r="132" stroke={theme.watermarkColor} strokeWidth="2" strokeDasharray="6 8" />
            <circle cx="200" cy="200" r="88" stroke={theme.watermarkColor} strokeWidth="1.5" />
          </svg>
        </div>

        {/* Double Ornate Frame */}
        <div
          style={{ borderColor: theme.borderOuter }}
          className="relative flex h-full w-full flex-col justify-between border-[3px] px-12 py-9"
        >
          <div
            style={{ borderColor: theme.borderInner }}
            className="pointer-events-none absolute inset-[8px] border-[1.2px]"
          />

          <CornerFlourish color={theme.cornerColor} className="top-1.5 left-1.5" />
          <CornerFlourish color={theme.cornerColor} className="top-1.5 right-1.5 rotate-90" />
          <CornerFlourish color={theme.cornerColor} className="bottom-1.5 left-1.5 -rotate-90" />
          <CornerFlourish color={theme.cornerColor} className="right-1.5 bottom-1.5 rotate-180" />

          {/* HEADER: Matches Official Event Poster Format */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="w-[155px] shrink-0">
              <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 bg-white px-2 py-1.5 shadow-sm">
                <img
                  src="/srm-trp-logo.jpg"
                  alt="SRM TRP Engineering College"
                  className="block h-14 w-auto object-contain"
                />
              </div>
            </div>

            <div className="flex-1 text-center">
              <div
                style={{ fontFamily: '"Cinzel", serif', color: theme.accentPrimary }}
                className="text-[22px] font-extrabold tracking-[0.05em] uppercase leading-tight"
              >
                SRM TRP ENGINEERING COLLEGE
              </div>
              <div
                style={{ fontFamily: '"Cinzel", serif', color: theme.accentPrimary }}
                className="text-[14px] font-bold tracking-[0.12em] uppercase leading-tight"
              >
                TIRUCHIRAPPALLI
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-700">
                (An Autonomous Institution)
              </div>
              <div className="text-[10px] font-medium text-slate-600">
                (Approved by AICTE, New Delhi and Affiliated to Anna University, Chennai)
              </div>
              <div className="text-[10px] font-medium text-slate-500">
                SRM Nagar, Near Samayapuram, Trichy – 621 105.
              </div>
              <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-slate-900/6 px-3.5 py-0.5 text-[10.5px] font-bold tracking-[0.06em] text-slate-800">
                Jointly Organised by <span style={{ color: theme.accentPrimary }}>SDG Cell &amp; NCC Cell</span>
              </div>
            </div>

            <div className="w-[155px] shrink-0 text-right">
              <div
                style={{ background: theme.badgeBg, color: theme.badgeText }}
                className="inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-[11px] font-extrabold tracking-[0.22em] uppercase shadow-md"
              >
                <span>{theme.label}</span>
              </div>
            </div>
          </div>

          {/* CENTER BODY */}
          <div className="relative z-10 my-auto flex flex-col items-center text-center">
            <div
              style={{ color: theme.accentSecondary }}
              className="text-[12px] font-bold tracking-[0.28em] uppercase"
            >
              National Youth Day Celebration • {EVENT_CONFIG.eventName}
            </div>

            <h1
              style={{ fontFamily: '"Playfair Display", serif', color: theme.accentPrimary }}
              className="mt-2 text-[50px] font-extrabold leading-none tracking-tight"
            >
              {theme.headline}
            </h1>

            <div
              style={{ backgroundColor: theme.borderInner }}
              className="mt-3.5 h-[2px] w-40 opacity-80"
            />

            <p className="mt-4 text-[14px] font-medium tracking-[0.1em] text-slate-500 uppercase">
              This is proudly presented to
            </p>

            {/* Recipient Name */}
            <div
              style={{
                fontFamily: '"Playfair Display", serif',
                color: theme.nameColor,
                borderColor: theme.borderInner,
              }}
              className="mt-2 min-w-[520px] border-b-[1.8px] px-8 pb-1.5 text-[42px] font-bold italic leading-tight"
            >
              {member.fullName}
            </div>

            {/* Academic Credentials */}
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-[13px] font-semibold text-slate-700">
              <span>Reg. No: <strong className="font-mono text-[#0F172A]">{member.registerNumber}</strong></span>
              <span className="text-slate-300">•</span>
              <span>Department: <strong className="text-[#0F172A]">{member.department}</strong></span>
              <span className="text-slate-300">•</span>
              <span>{member.year}</span>
              {isLeader && (
                <>
                  <span className="text-slate-300">•</span>
                  <span style={{ color: theme.accentPrimary }} className="font-bold">Team Leader</span>
                </>
              )}
            </div>

            {/* Achievement / Event Citation */}
            <p className="mt-4 max-w-[820px] text-[15px] leading-relaxed text-slate-700">
              {theme.verb}{' '}
              <strong style={{ color: theme.accentPrimary }} className="font-bold">
                {contest?.title || `Contest ${registration.primaryContest}`} ({contest?.code || registration.contestCode})
              </strong>
              {awardLabel ? (
                <>
                  {' '}
                  — <strong style={{ color: theme.accentPrimary }}>{awardLabel}</strong>
                </>
              ) : null}{' '}
              representing team <strong className="text-[#0F172A]">“{registration.teamName}”</strong> during{' '}
              <strong className="text-[#0F172A]">{EVENT_CONFIG.eventName}</strong> held on{' '}
              <strong className="text-[#0F172A]">{EVENT_CONFIG.eventDayFullLabel}</strong> at{' '}
              {EVENT_CONFIG.collegeName}, Tiruchirappalli.
            </p>
          </div>

          {/* FOOTER: Signatures + Official Seal + Verification QR */}
          <div className="relative z-10 flex items-end justify-between gap-6 pt-2">
            {/* Convenor Signature */}
            <div className="flex w-[240px] flex-col items-center text-center">
              <div className="mb-1.5 h-12 w-full border-b-[1.5px] border-slate-500" />
              <div className="text-[13px] font-extrabold tracking-wide text-[#0F172A] uppercase">
                Convenor
              </div>
              <div className="text-[10.5px] font-medium text-slate-500">
                Yuva Udaan 2027
              </div>
            </div>

            {/* Center Seal */}
            <div className="flex flex-col items-center">
              <div
                style={{ background: theme.sealBg }}
                className="flex h-20 w-20 items-center justify-center rounded-full shadow-lg"
              >
                <div
                  style={{ borderColor: theme.sealRing }}
                  className="flex h-[68px] w-[68px] flex-col items-center justify-center rounded-full border-2 border-dashed text-center text-white"
                >
                  <span className="text-[8px] font-bold tracking-[0.16em] uppercase opacity-90">
                    Official
                  </span>
                  <span
                    style={{ fontFamily: '"Cinzel", serif' }}
                    className="text-[15px] font-extrabold leading-none"
                  >
                    2027
                  </span>
                  <span className="text-[7px] font-bold tracking-[0.12em] uppercase opacity-90">
                    Verified
                  </span>
                </div>
              </div>
              <div className="mt-1.5 font-mono text-[9.5px] font-bold tracking-wider text-slate-500">
                ID: {registration.teamId}
              </div>
            </div>

            {/* Principal Signature */}
            <div className="flex w-[240px] flex-col items-center text-center">
              <div className="mb-1.5 h-12 w-full border-b-[1.5px] border-slate-500" />
              <div className="text-[13px] font-extrabold tracking-wide text-[#0F172A] uppercase">
                Principal
              </div>
              <div className="text-[10.5px] font-medium text-slate-500">
                {EVENT_CONFIG.collegeName}
              </div>
            </div>

            {/* Compact Verification QR */}
            <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
              <QRCodeSVG
                value={verifyUrl}
                size={64}
                level="M"
                bgColor="#FFFFFF"
                fgColor="#0F172A"
              />
              <span className="mt-1 font-mono text-[7.5px] font-bold tracking-wider text-slate-600 uppercase">
                Scan to Verify
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
