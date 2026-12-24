import { motion } from 'framer-motion';
import { Phone, MailCheck, Users, Award, ShieldCheck } from 'lucide-react';
import { CONTACT_GROUPS, EVENT_CONFIG } from '../data/contests';

const GROUP_STYLES = [
  { icon: Award, accent: '#2563EB', soft: 'bg-blue-50 text-blue-600 border-blue-200' },
  { icon: ShieldCheck, accent: '#059669', soft: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
  { icon: Users, accent: '#D97706', soft: 'bg-amber-50 text-amber-600 border-amber-200' },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 overflow-x-clip px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-slate-600 uppercase shadow-sm">
          <MailCheck className="h-3.5 w-3.5 text-[#0F172A]" />
          Contact Us
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
          Reach the <span className="text-gold-gradient">Organising Team</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
          Questions about registration, rules, or contest logistics? Connect directly with our
          Event Convenors, Co-Convenors, or Student Coordinators.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {CONTACT_GROUPS.map((group, gIdx) => {
          const style = GROUP_STYLES[gIdx] || GROUP_STYLES[0];
          const Icon = style.icon;
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: gIdx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card relative flex flex-col overflow-hidden rounded-3xl p-6"
            >
              <div className="absolute inset-x-0 top-0 h-[3px]" style={{ backgroundColor: style.accent }} />
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${style.soft}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#0F172A]">{group.title}</h3>
              </div>

              <div className="mt-4 flex flex-1 flex-col gap-3">
                {group.members.map((person) => (
                  <div
                    key={person.phone}
                    className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 transition hover:border-slate-300"
                  >
                    <div className="font-display text-sm font-bold text-[#0F172A] sm:text-base">
                      {person.name}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">{person.detail}</div>
                    <a
                      href={`tel:${person.phone.replace(/\s+/g, '')}`}
                      className="mt-3 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {person.phone}
                    </a>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">
        {EVENT_CONFIG.collegeName} • {EVENT_CONFIG.collegeAddress}
      </p>
    </section>
  );
}
