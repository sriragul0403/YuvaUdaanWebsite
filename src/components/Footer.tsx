import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, FileDown, ArrowRight, Sparkles } from 'lucide-react';
import { EVENT_CONFIG } from '../data/contests';
import { SrmTrpLogo, YuvaUdaanLogo } from './BrandLogos';

const RULE_BOOK_PDF_URL = '/yuva-udaan-2027-official-rule-book.pdf?v=3';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#E4E2DC] bg-white pt-16 pb-10">
      {/* Final CTA Banner */}
      <div className="mx-auto mb-14 max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-[#E4E2DC] bg-[#F8F7F4] p-8 text-center sm:p-12"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#059669] to-[#D97706]" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1 text-[11px] font-bold tracking-[0.18em] text-slate-700 uppercase shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" /> Ready for 8 January 2027?
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
              Lock Your Team Spot <span className="text-gold-gradient">Before 31 Dec</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
              Takes under 2 minutes. Zero fees, no account needed, instant QR Digital Talent Passport!
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/register"
                className="btn-gold inline-flex items-center gap-2 rounded-2xl px-8 py-3.5 text-base"
              >
                Register Your Team (Free) <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href={RULE_BOOK_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm"
              >
                <FileDown className="h-4 w-4 text-emerald-600" />
                Official Rule Book PDF
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Info Columns */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-start">
        <div>
          <YuvaUdaanLogo size="lg" />
          <div className="mt-4 flex items-center gap-3">
            <SrmTrpLogo />
            <span className="text-xs font-semibold text-slate-600">SDG Cell &amp; NCC Unit</span>
          </div>
          <p className="mt-4 flex items-start gap-2 text-sm text-slate-600">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              <strong className="text-[#0F172A]">{EVENT_CONFIG.collegeName}</strong>
              <br />
              {EVENT_CONFIG.collegeAddress}
            </span>
          </p>
        </div>

        <div className="flex flex-col justify-between gap-6 md:ml-auto md:w-full md:max-w-sm">
          <div>
            <h4 className="font-display text-sm font-bold tracking-wider text-[#0F172A] uppercase">
              Quick Access
            </h4>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-600">
              <a href="#home" className="hover:text-[#0F172A]">Home</a>
              <Link to="/register" className="hover:text-[#0F172A]">Register Team</Link>
              <Link to="/passport" className="hover:text-[#0F172A]">Find My Passport</Link>
              <a href="#contests" className="hover:text-[#0F172A]">11 Contests</a>
              <a href="#schedule" className="hover:text-[#0F172A]">8 Jan Schedule</a>
              <a href="#rule-book" className="hover:text-[#0F172A]">Official Rule Book</a>
              <a href="#contact" className="hover:text-[#0F172A]">Contact Us</a>
            </div>
          </div>

          <a
            href={RULE_BOOK_PDF_URL}
            download="Yuva-Udaan-2027-Official-Rule-Book.pdf"
            className="btn-glass inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm"
          >
            <FileDown className="h-4 w-4 text-emerald-600" />
            Download Official Rule Book (PDF)
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-slate-100 px-4 pt-6 text-center text-xs text-slate-500 sm:flex sm:items-center sm:justify-between sm:px-6">
        <span>© 2027 SRM TRP Engineering College • SDG Cell &amp; NCC Unit</span>
        <span className="mt-1 block sm:mt-0">Yuva Udaan 2027 • Create • Serve • Express</span>
      </div>
    </footer>
  );
}
