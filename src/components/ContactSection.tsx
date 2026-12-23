import { motion } from 'framer-motion';
import { Phone, MailCheck, Users, Award, ShieldCheck } from 'lucide-react';
import { CONTACT_GROUPS, EVENT_CONFIG } from '../data/contests';

const GROUP_ICONS = [Award, ShieldCheck, Users];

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
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-zinc-100 uppercase">
          <MailCheck className="h-3.5 w-3.5 text-white" />
          Contact Us
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Reach the <span className="text-gold-gradient">Organising Team</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
          Have questions about registration, rules, or contest logistics? Connect directly with our
          Event Convenors, Co-Convenors, or Chief Coordinators.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {CONTACT_GROUPS.map((group, gIdx) => {
          const Icon = GROUP_ICONS[gIdx] || Users;
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.58, delay: gIdx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card flex flex-col rounded-3xl p-6"
            >
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/15 bg-white/6">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-display text-lg font-extrabold text-white">{group.title}</h3>
              </div>

              <div className="mt-4 flex flex-1 flex-col gap-3">
                {group.members.map((person) => (
                  <div
                    key={person.phone}
                    className="rounded-2xl border border-white/10 bg-black/45 p-4 transition hover:border-white/25"
                  >
                    <div className="font-display text-sm font-bold text-white sm:text-base">
                      {person.name}
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-400">{person.detail}</div>
                    <a
                      href={`tel:${person.phone.replace(/\s+/g, '')}`}
                      className="mt-3 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/6 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition hover:border-white/40 hover:bg-white hover:text-black"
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

      <p className="mt-6 text-center text-xs text-zinc-500">
        {EVENT_CONFIG.collegeName} • {EVENT_CONFIG.collegeAddress}
      </p>
    </section>
  );
}
