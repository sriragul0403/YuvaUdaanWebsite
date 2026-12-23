import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, FileDown, ArrowRight, Sparkles } from 'lucide-react';
import {
  CONTESTS,
  EVENT_CONFIG,
  EVENT_SCHEDULE,
  GENERAL_REGULATIONS,
  KEY_DATES,
  SANCTIONS,
  SPIRIT_QUOTE,
  THATHAMANGALAM_PROFILE,
  VENUE_MAP,
} from '../data/contests';
import { NccLogo, SdgCellLogo, SrmTrpLogo, YuvaUdaanLogo } from './BrandLogos';
import { useApp } from '../context/AppContext';

export function Footer() {
  const { showToast } = useApp();

  // Generates a crisp printable Complete Contest Book PDF view in a new tab (zero broken 404 link!)
  const handleDownloadContestBook = () => {
    const win = window.open('', '_blank', 'width=960,height=780');
    if (!win) {
      showToast('Please allow pop-ups to download the Contest Book PDF.', 'info');
      return;
    }
    const contestRows = CONTESTS.map(
      (c) => `
      <div style="border:1px solid #F4F4F5;border-radius:10px;padding:14px;margin-bottom:14px;page-break-inside:avoid;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="margin:0;color:#000000;font-size:16px;">Contest ${c.number}: ${c.title} (${c.code})</h3>
          <span style="font-size:11px;font-weight:700;padding:3px 8px;border-radius:20px;background:#F4F4F5;color:#71717A;">${c.type === 'primary' ? 'PRIMARY' : 'ADD-ON'} • ${c.minTeamSize}–${c.maxTeamSize} Members</span>
        </div>
        <p style="margin:6px 0;font-size:12px;color:#334155;"><strong>Venue:</strong> ${c.venue} | <strong>Timing:</strong> ${c.timing} | <strong>Deadline:</strong> ${c.submissionDeadline}</p>
        <p style="margin:4px 0;font-size:12px;color:#0f172a;"><strong>Faculty Coordinator:</strong> ${c.facultyCoordinator}</p>
        <p style="margin:6px 0;font-size:12px;color:#0f172a;">${c.aim}</p>
        <p style="margin:6px 0 2px;font-size:11px;font-weight:700;color:#334155;">KEY RULES:</p>
        <ul style="margin:0;padding-left:18px;font-size:11px;color:#334155;">${c.rules.map((r) => `<li>${r}</li>`).join('')}</ul>
        <p style="margin:6px 0 2px;font-size:11px;font-weight:700;color:#334155;">JUDGING (100 MARKS): ${c.judgingCriteria.map((j) => `${j.label} (${j.marks})`).join(' • ')}</p>
      </div>`
    ).join('');

    const contactRows = EVENT_CONFIG.coordinators.map(
      (c) => `<tr><td style="padding:5px 9px;border:1px solid #cbd5e1;font-weight:700;white-space:nowrap;">${c.role}</td><td style="padding:5px 9px;border:1px solid #cbd5e1;">${c.name}</td><td style="padding:5px 9px;border:1px solid #cbd5e1;white-space:nowrap;">${c.phone}</td></tr>`
    ).join('');

    const keyDateRows = KEY_DATES.map(
      (k) => `<tr><td style="padding:5px 9px;border:1px solid #cbd5e1;font-weight:700;white-space:nowrap;">${k.date}</td><td style="padding:5px 9px;border:1px solid #cbd5e1;">${k.description}</td><td style="padding:5px 9px;border:1px solid #cbd5e1;white-space:nowrap;">${k.who}</td></tr>`
    ).join('');

    const schedRows = EVENT_SCHEDULE.map(
      (s) => `<tr><td style="padding:6px 10px;border:1px solid #cbd5e1;font-weight:600;white-space:nowrap;">${s.time}</td><td style="padding:6px 10px;border:1px solid #cbd5e1;"><strong>${s.title}</strong> — ${s.venue}</td></tr>`
    ).join('');

    const thRows = (CONTESTS.find((c) => c.number === 11)?.problemStatements || []).map(
      (p) => `<tr><td style="padding:5px 8px;border:1px solid #cbd5e1;font-weight:700;white-space:nowrap;">${p.id}</td><td style="padding:5px 8px;border:1px solid #cbd5e1;">${p.description}</td><td style="padding:5px 8px;border:1px solid #cbd5e1;font-size:10px;">${p.surveyData || ''}</td><td style="padding:5px 8px;border:1px solid #cbd5e1;white-space:nowrap;font-size:10px;">${p.sdg || ''}</td></tr>`
    ).join('');

    const regRows = GENERAL_REGULATIONS.map(
      (r) => `<tr><td style="padding:5px 8px;border:1px solid #cbd5e1;font-weight:700;white-space:nowrap;">${r.article}: ${r.title}</td><td style="padding:5px 8px;border:1px solid #cbd5e1;">${r.text}</td></tr>`
    ).join('');

    const venueRows = VENUE_MAP.map(
      (v) => `<tr><td style="padding:5px 8px;border:1px solid #cbd5e1;font-weight:700;white-space:nowrap;">${v.floor}</td><td style="padding:5px 8px;border:1px solid #cbd5e1;">${v.zones.join(' • ')}</td></tr>`
    ).join('');

    win.document.write(`
      <!doctype html><html><head><title>Yuva Udaan 2027 — Complete Contest Book</title>
      <style>body{font-family:Inter,Arial,sans-serif;padding:28px;color:#0f172a;max-width:900px;margin:auto;}h1{color:#000000;margin-bottom:4px;}@media print{.noprint{display:none;}}</style></head>
      <body>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #71717A;padding-bottom:14px;margin-bottom:20px;">
          <div>
            <div style="font-size:11px;font-weight:700;color:#71717A;letter-spacing:2px;">NATIONAL YOUTH DAY CELEBRATION • ${EVENT_CONFIG.eventDateLabel.toUpperCase()}</div>
            <h1 style="margin:4px 0;">${EVENT_CONFIG.eventName} — Contest Book</h1>
            <div style="font-size:13px;color:#475569;">${EVENT_CONFIG.collegeName}, Tiruchirappalli • ${EVENT_CONFIG.organizers}</div>
          </div>
          <button class="noprint" onclick="window.print()" style="background:#000000;color:#FFFFFF;border:none;padding:10px 18px;border-radius:8px;font-weight:700;cursor:pointer;">Save / Print PDF</button>
        </div>
        <p style="font-size:12px;font-style:italic;background:#F4F4F5;padding:8px 12px;border-radius:8px;border-left:4px solid #71717A;margin:0 0 16px;">“${SPIRIT_QUOTE.text}” — <strong>${SPIRIT_QUOTE.author}</strong> (${SPIRIT_QUOTE.occasion})</p>
        <h2 style="font-size:15px;color:#000000;">General Regulations (Articles 2–9)</h2>
        <table style="width:100%;border-collapse:collapse;font-size:11px;margin-bottom:16px;">${regRows}</table>
        <h2 style="font-size:15px;color:#000000;">Venue Map (Friday, 8 January 2027)</h2>
        <table style="width:100%;border-collapse:collapse;font-size:11px;margin-bottom:16px;">${venueRows}</table>
        <h2 style="font-size:15px;color:#000000;">Contact Us — Event Leadership</h2>
        <table style="width:100%;border-collapse:collapse;font-size:11px;margin-bottom:16px;">${contactRows}</table>
        <h2 style="font-size:15px;color:#000000;">Key Dates</h2>
        <table style="width:100%;border-collapse:collapse;font-size:11px;margin-bottom:18px;">${keyDateRows}</table>
        <h2 style="font-size:15px;color:#000000;">Event Day Schedule (${EVENT_CONFIG.eventDayFullLabel})</h2>
        <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:22px;">${schedRows}</table>
        <h2 style="font-size:15px;color:#000000;">All 11 Contests — Guidelines & Judging Criteria</h2>
        ${contestRows}
        <h2 style="font-size:15px;color:#000000;page-break-before:always;">Thathamangalam Problem Statements (TH-01 to TH-10)</h2>
        <p style="font-size:11px;color:#334155;">${THATHAMANGALAM_PROFILE.village} • Pop: ${THATHAMANGALAM_PROFILE.population} • ${THATHAMANGALAM_PROFILE.source}</p>
        <table style="width:100%;border-collapse:collapse;font-size:11px;margin-bottom:18px;">${thRows}</table>
        <h2 style="font-size:15px;color:#000000;">Article 14: Grounds for Disqualification &amp; Annex Team Declaration</h2>
        <ul style="font-size:11px;color:#334155;margin:4px 0 14px;padding-left:18px;">${SANCTIONS.map((s) => `<li>${s}</li>`).join('')}</ul>
        <div style="border:1px solid #94a3b8;border-radius:8px;padding:12px;font-size:11px;">
          <strong>Official Score Sheet &amp; Team Declaration (Annex — Edition 1.0):</strong><br/>
          Contest: __________________ &nbsp; Zone: ____________ &nbsp; Team ID: ______________ &nbsp; Date: 8 Jan 2027<br/>
          <em>“We have read and accept the rules of Yuva Udaan 2027 and confirm that our work is our own.”</em><br/><br/>
          Leader Sign: ____________________ &nbsp; Faculty Mentor Sign: ____________________ &nbsp; Judge Total: ____ / 100
        </div>
        <p style="font-size:11px;color:#64748b;text-align:center;margin-top:20px;">Registrations close ${EVENT_CONFIG.registrationCloseLabel} • Submissions close ${EVENT_CONFIG.submissionDeadlineLabel} • Free Entry (₹0)</p>
      </body></html>
    `);
    win.document.close();
    showToast('Contest Book opened — click "Save / Print PDF" to download.', 'success');
  };

  return (
    <footer className="relative z-10 border-t border-[#FFFFFF]/20 bg-[#09090B]/90 pt-16 pb-10 backdrop-blur-xl">
      {/* Final CTA Banner */}
      <div className="mx-auto mb-14 max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card-strong shimmer-overlay relative overflow-hidden rounded-[2rem] p-8 text-center sm:p-12"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-gradient-to-r from-white/15 to-zinc-500/25 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFFFFF]/35 bg-[#FFFFFF]/12 px-4 py-1 text-[11px] font-bold tracking-[0.2em] text-[#F4F4F5] uppercase">
              <Sparkles className="h-3.5 w-3.5" /> Ready to Ignite 2027?
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
              Lock Your Team Spot <span className="text-gold-gradient">Before 28 Dec</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#F4F4F5] sm:text-base">
              Takes under 2 minutes. Zero fees, no account needed, instant QR Digital Talent Passport!
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/register"
                className="btn-gold inline-flex items-center gap-2 rounded-2xl px-8 py-3.5 text-base"
              >
                Register Your Team (Free) <ArrowRight className="h-5 w-5" />
              </Link>
              <button
                onClick={handleDownloadContestBook}
                className="btn-glass inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm"
              >
                <FileDown className="h-4 w-4 text-[#FFFFFF]" />
                Complete Contest Book PDF
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer Info Columns */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <YuvaUdaanLogo size="lg" />
          <div className="mt-4 flex items-center gap-2.5">
            <SrmTrpLogo compact />
            <SdgCellLogo />
            <NccLogo />
            <span className="text-xs font-medium text-[#F4F4F5]">SDG Cell &amp; NCC Unit</span>
          </div>
          <p className="mt-4 flex items-start gap-2 text-sm text-[#F4F4F5]/75">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFFFFF]" />
            <span>
              <strong className="text-[#F4F4F5]">{EVENT_CONFIG.collegeName}</strong>
              <br />
              {EVENT_CONFIG.collegeAddress}
            </span>
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold tracking-wider text-[#FFFFFF] uppercase">
            Faculty Coordinators (All 11 Contests)
          </h4>
          <ul className="mt-4 max-h-[260px] space-y-2 overflow-y-auto pr-1 text-xs">
            {CONTESTS.map((c) => (
              <li
                key={c.number}
                className="rounded-xl border border-white/10 bg-white/4 px-3 py-2"
              >
                <div className="text-[10px] font-bold tracking-wide text-zinc-400 uppercase">
                  #{c.number} • {c.shortTitle}
                </div>
                <div className="mt-0.5 font-medium text-zinc-100">
                  {c.facultyCoordinator}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-6">
          <div>
            <h4 className="font-display text-sm font-bold tracking-wider text-[#FFFFFF] uppercase">
              Quick Access
            </h4>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-[#F4F4F5]">
              <a href="#home" className="hover:text-[#FFFFFF]">Home</a>
              <Link to="/register" className="hover:text-[#FFFFFF]">Register Team</Link>
              <a href="#contests" className="hover:text-[#FFFFFF]">11 Contests</a>
              <a href="#problem-bank" className="hover:text-[#FFFFFF]">Problem Bank</a>
              <a href="#schedule" className="hover:text-[#FFFFFF]">8 Jan Schedule</a>
              <a href="#rule-book" className="hover:text-[#FFFFFF]">Official Rule Book</a>
              <a href="#contact" className="hover:text-[#FFFFFF]">Contact Us</a>
            </div>
          </div>

          <button
            onClick={handleDownloadContestBook}
            className="btn-glass inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm"
          >
            <FileDown className="h-4 w-4 text-[#FFFFFF]" />
            Download Complete Contest Book (PDF)
          </button>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/8 px-4 pt-6 text-center text-xs text-zinc-500 sm:flex sm:items-center sm:justify-between sm:px-6">
        <span>© 2027 SRM TRP Engineering College • SDG Cell &amp; NCC Unit</span>
        <span className="mt-1 block sm:mt-0">Yuva Udaan 2027 • Dream • Innovate • Lead</span>
      </div>
    </footer>
  );
}
