import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEPARTMENTS } from '../types';

const BAR_COLORS = [
  '#2563EB', // Blue (Create)
  '#059669', // Emerald (Serve)
  '#D97706', // Amber (Express)
  '#0F172A', // Ink
];

export function DepartmentStatsSection() {
  const { registrations, isLiveFirebase } = useApp();
  const [metric, setMetric] = useState<'students' | 'teams'>('students');

  const stats = useMemo(() => {
    const active = registrations.filter((r) => r.status !== 'Disqualified');
    const studentMap = new Map<string, number>();
    const teamMap = new Map<string, number>();

    // Ensure every official department appears even at 0
    for (const dept of DEPARTMENTS) {
      studentMap.set(dept, 0);
      teamMap.set(dept, 0);
    }

    for (const reg of active) {
      const seenDeptsInTeam = new Set<string>();

      const lDept = reg.leader?.department?.trim();
      if (lDept) {
        studentMap.set(lDept, (studentMap.get(lDept) || 0) + 1);
        seenDeptsInTeam.add(lDept);
      }

      for (const m of reg.members || []) {
        const mDept = m?.department?.trim();
        if (mDept) {
          studentMap.set(mDept, (studentMap.get(mDept) || 0) + 1);
          seenDeptsInTeam.add(mDept);
        }
      }

      for (const dept of seenDeptsInTeam) {
        teamMap.set(dept, (teamMap.get(dept) || 0) + 1);
      }
    }

    const allDepts = Array.from(new Set([...DEPARTMENTS, ...studentMap.keys()]));
    return allDepts
      .map((dept) => ({
        department: dept,
        students: studentMap.get(dept) || 0,
        teams: teamMap.get(dept) || 0,
      }))
      .sort((a, b) => {
        const diff = metric === 'students' ? b.students - a.students : b.teams - a.teams;
        if (diff !== 0) return diff;
        return a.department.localeCompare(b.department);
      });
  }, [registrations, metric]);

  const maxCount = Math.max(
    1,
    ...stats.map((s) => (metric === 'students' ? s.students : s.teams))
  );
  const totalStudents = stats.reduce((acc, s) => acc + s.students, 0);

  return (
    <section
      id="department-stats"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card overflow-hidden rounded-3xl p-5 sm:p-7"
      >
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-emerald-700 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live • {isLiveFirebase ? 'Firestore' : 'Preview'}
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                {totalStudents} students across {stats.filter((s) => s.students > 0).length} active departments
              </span>
            </div>
            <h2 className="mt-2 flex items-center gap-2 font-display text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">
              <Building2 className="h-5 w-5 text-blue-600" />
              Department-Wise Registrations
            </h2>
          </div>

          {/* Toggle Students / Teams */}
          <div className="inline-flex w-fit items-center rounded-xl border border-slate-200 bg-slate-50 p-1">
            {([
              { id: 'students', label: 'Students', icon: Users },
              { id: 'teams', label: 'Teams', icon: Trophy },
            ] as const).map((item) => {
              const Icon = item.icon;
              const active = metric === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMetric(item.id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                    active ? 'text-white' : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="deptMetricPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-[#0F172A]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bars Grid */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, idx) => {
            const count = metric === 'students' ? item.students : item.teams;
            const pct = count > 0 ? Math.max(6, (count / maxCount) * 100) : 0;
            const color = BAR_COLORS[idx % BAR_COLORS.length];

            return (
              <motion.div
                key={item.department}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-slate-300 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-slate-400">
                      #{idx + 1}
                    </span>
                    <span className="truncate font-display text-sm font-extrabold text-[#0F172A]">
                      {item.department}
                    </span>
                  </div>
                  <span
                    className="font-display text-lg font-extrabold tabular-nums"
                    style={{ color: count > 0 ? color : '#94A3B8' }}
                  >
                    {count}
                  </span>
                </div>

                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </div>

                <div className="mt-1.5 flex items-center justify-between text-[10px] font-medium text-slate-500">
                  <span>{item.students} {item.students === 1 ? 'student' : 'students'}</span>
                  <span>{item.teams} {item.teams === 1 ? 'team' : 'teams'}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
