import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as XLSX from 'xlsx';
import {
  Users,
  Trophy,
  Sparkles,
  Flame,
  Search,
  Plus,
  Download,
  Eye,
  Pencil,
  Trash2,
  LogOut,
  Power,
  RotateCcw,
  FileSpreadsheet,
  Award,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CONTESTS, getContestByNumber } from '../data/contests';
import { CertificateType, DEPARTMENTS, Registration, RegistrationStatus, YEARS } from '../types';
import {
  createRegistration,
  deleteRegistration,
  resetDemoData,
  signOutAdmin,
  updateRegistration,
  updateSettings,
} from '../services/dataService';
import { TeamViewModal } from '../components/admin/TeamViewModal';
import { TeamEditModal } from '../components/admin/TeamEditModal';
import { DeleteConfirmModal } from '../components/admin/DeleteConfirmModal';

const STATUS_BADGE: Record<RegistrationStatus, string> = {
  Confirmed: 'border-[#1F3FB0]/45 bg-[#1F3FB0]/10 text-[#1F3FB0]',
  'Checked-In': 'border-[#1F3FB0]/60 bg-[#1F3FB0]/10 text-[#1F3FB0]',
  Waitlist: 'border-[#141414]/35 bg-[#141414]/10 text-[#141414]',
  Disqualified: 'border-[#B83A26]/70 bg-[#FAF4F2] text-[#7A1E12]',
};

export function AdminDashboardPage() {
  const {
    registrations,
    settings,
    user,
    isLiveFirebase,
    totalTeams,
    totalParticipants,
    getContestTeamCount,
    showToast,
  } = useApp();

  const [search, setSearch] = useState('');
  const [contestFilter, setContestFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [problemFilter, setProblemFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [bannerDraft, setBannerDraft] = useState(settings.announcementBanner || '');

  useEffect(() => {
    setBannerDraft(settings.announcementBanner || '');
  }, [settings.announcementBanner]);

  const [viewTeam, setViewTeam] = useState<Registration | null>(null);
  const [editModal, setEditModal] = useState<{ open: boolean; mode: 'add' | 'edit'; team: Registration | null }>({
    open: false,
    mode: 'add',
    team: null,
  });
  const [deleteTeam, setDeleteTeam] = useState<Registration | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Derived Analytics
  const fashionClaimed = getContestTeamCount(9);
  const fashionLeft = Math.max(0, 60 - fashionClaimed);

  const mostPopularContest = useMemo(() => {
    let top = CONTESTS[0];
    let topCount = -1;
    for (const c of CONTESTS) {
      const cnt = getContestTeamCount(c.number);
      if (cnt > topCount) {
        topCount = cnt;
        top = c;
      }
    }
    return { contest: top, count: Math.max(0, topCount) };
  }, [registrations, getContestTeamCount]);

  const allProblemIds = useMemo(() => {
    const ids = new Set<string>();
    CONTESTS.forEach((c) => c.problemStatements?.forEach((p) => ids.add(p.id)));
    return Array.from(ids);
  }, []);

  // Filtered Table Rows
  const filtered = useMemo(() => {
    return registrations.filter((r) => {
      if (contestFilter !== 'all') {
        const num = Number(contestFilter);
        if (r.primaryContest !== num && !(r.addOnContests || []).includes(num)) return false;
      }
      if (deptFilter !== 'all') {
        const hasDept =
          r.leader.department === deptFilter ||
          (r.members || []).some((m) => m.department === deptFilter);
        if (!hasDept) return false;
      }
      if (yearFilter !== 'all') {
        const hasYear =
          r.leader.year === yearFilter ||
          (r.members || []).some((m) => m.year === yearFilter);
        if (!hasYear) return false;
      }
      if (problemFilter !== 'all' && r.problemStatementId !== problemFilter) return false;
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const hit =
          r.teamId?.toLowerCase().includes(q) ||
          r.teamName?.toLowerCase().includes(q) ||
          r.leader.fullName.toLowerCase().includes(q) ||
          r.leader.registerNumber.toLowerCase().includes(q) ||
          r.leader.phone.toLowerCase().includes(q) ||
          (r.problemStatementId || '').toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [registrations, contestFilter, deptFilter, yearFilter, problemFilter, statusFilter, search]);

  const buildExportRows = () =>
    filtered.map((r) => {
      const c = getContestByNumber(r.primaryContest);
      const memberList = (r.members || [])
        .map((m) => `${m.fullName} (${m.registerNumber}, ${m.department}, ${m.year})`)
        .join(' | ');
      return {
        'Team ID': r.teamId,
        Status: r.status,
        'Primary Contest': `#${r.primaryContest} ${c?.title || r.contestCode}`,
        'Add-Ons': (r.addOnContests || []).map((n) => getContestByNumber(n)?.shortTitle).join(', '),
        'Problem ID / Theme':
          r.problemStatementId ||
          r.contestSpecificData?.fashionTheme ||
          r.contestSpecificData?.communityName ||
          '',
        'Team Name': r.teamName,
        'Leader Name': r.leader.fullName,
        'Leader Reg No': r.leader.registerNumber,
        'Leader Dept': r.leader.department,
        'Leader Year': r.leader.year,
        'Leader Email': r.leader.email,
        'Leader Phone': r.leader.phone,
        'Total Members': 1 + (r.members?.length || 0),
        Branches: (r.branches || []).join(', '),
        'Additional Members': memberList,
        'Registered At': new Date(r.createdAt).toLocaleString(),
      };
    });

  const handleExportCSV = () => {
    const rows = buildExportRows();
    if (!rows.length) {
      showToast('No filtered records to export.', 'info');
      return;
    }
    const ws = XLSX.utils.json_to_sheet(rows);
    const csv = XLSX.utils.sheet_to_csv(ws);
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `YuvaUdaan2027-Registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${rows.length} teams to CSV!`, 'success');
  };

  const handleExportExcel = () => {
    const rows = buildExportRows();
    if (!rows.length) {
      showToast('No filtered records to export.', 'info');
      return;
    }
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Registrations');
    XLSX.writeFile(wb, `YuvaUdaan2027-Registrations-${new Date().toISOString().slice(0, 10)}.xlsx`);
    showToast(`Exported ${rows.length} teams to Excel (.xlsx)!`, 'success');
  };

  const handleToggleRegistrations = async () => {
    try {
      await updateSettings({ registrationOpen: !settings.registrationOpen });
      showToast(
        !settings.registrationOpen ? 'Registrations are now OPEN.' : 'Registrations are now CLOSED.',
        'success'
      );
    } catch {
      showToast('Failed to update registration status.', 'error');
    }
  };

  const handleSaveBanner = async () => {
    try {
      await updateSettings({ announcementBanner: bannerDraft.trim() });
      showToast(
        bannerDraft.trim() ? 'Announcement banner updated!' : 'Announcement banner removed!',
        'success'
      );
    } catch {
      showToast('Could not update announcement banner.', 'error');
    }
  };

  const handleRemoveBanner = async () => {
    try {
      await updateSettings({ announcementBanner: '' });
      setBannerDraft('');
      showToast('Announcement banner removed!', 'success');
    } catch {
      showToast('Could not remove announcement banner.', 'error');
    }
  };

  const handleSaveTeam = async (
    data: Omit<Registration, 'id' | 'teamId' | 'createdAt' | 'branches'>,
    editId?: string
  ) => {
    if (editId) {
      await updateRegistration(editId, data);
      showToast('Team record updated!', 'success');
    } else {
      const created = await createRegistration(data, registrations);
      showToast(`Spot entry added: ${created.teamId}`, 'success');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTeam?.id) return;
    setDeleting(true);
    try {
      await deleteRegistration(deleteTeam.id);
      showToast(`Deleted ${deleteTeam.teamId}. Slot freed.`, 'success');
      setDeleteTeam(null);
    } catch {
      showToast('Delete failed.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const handleQuickStatus = async (team: Registration, newStatus: RegistrationStatus) => {
    if (!team.id) return;
    try {
      await updateRegistration(team.id, { status: newStatus });
      showToast(`${team.teamId} marked as ${newStatus}`, 'success');
    } catch {
      showToast('Could not update status.', 'error');
    }
  };

  const handleQuickCertType = async (team: Registration, certType: CertificateType) => {
    if (!team.id) return;
    try {
      await updateRegistration(team.id, { certificateType: certType });
      showToast(`${team.teamId} certificate set to ${certType}`, 'success');
    } catch {
      showToast('Could not update certificate tier.', 'error');
    }
  };

  const handleToggleCertificates = async () => {
    const next = !settings.certificatesOpen;
    try {
      await updateSettings({ certificatesOpen: next });
      showToast(
        next ? 'Certificates are now OPEN for Checked-In teams.' : 'Certificates are now CLOSED.',
        'success'
      );
    } catch {
      showToast('Failed to update certificate release status.', 'error');
    }
  };

  return (
    <main className="relative z-10 mx-auto min-h-screen max-w-[1400px] px-4 pt-28 pb-16 sm:px-6">
      {/* Header Bar */}
      <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#1F3FB0]/50 bg-[#1F3FB0]/10 px-3 py-0.5 text-[10px] font-bold tracking-widest text-[#141414] uppercase">
              Organiser Dashboard • {isLiveFirebase ? 'Firebase Live' : 'Local Preview'}
            </span>
            <span className="text-xs text-[#6D6A63]">Signed in as {user?.email}</span>
          </div>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold text-[#141414]">
            Yuva Udaan 2027 <span className="text-gold-gradient">Control Center</span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Open/Close Toggle Switch */}
          <button
            onClick={handleToggleRegistrations}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
              settings.registrationOpen
                ? 'border-[#1F3FB0] bg-[#1F3FB0]/10 text-[#1F3FB0] hover:bg-[#1F3FB0]/25'
                : 'border-[#B83A26] bg-[#FAF4F2] text-[#7A1E12] hover:bg-[#B83A26]/25'
            }`}
          >
            <Power className="h-4 w-4" />
            Registrations: {settings.registrationOpen ? 'OPEN' : 'CLOSED'}
          </button>

          <button
            onClick={handleToggleCertificates}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
              settings.certificatesOpen
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Award className="h-4 w-4" />
            Certificates: {settings.certificatesOpen ? 'OPEN' : 'CLOSED'}
          </button>

          <button
            onClick={() => setEditModal({ open: true, mode: 'add', team: null })}
            className="btn-gold inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs"
          >
            <Plus className="h-4 w-4" /> Add Team
          </button>

          {!isLiveFirebase && (
            <button
              onClick={() => {
                resetDemoData();
                showToast('Demo sample teams restored.', 'info');
              }}
              className="btn-glass inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs"
              title="Reset preview data"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Demo
            </button>
          )}

          <button
            onClick={() => signOutAdmin()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#141414]/20 bg-[#EDEBE6] px-3.5 py-2.5 text-xs font-medium text-[#141414] transition hover:bg-[#141414]/10 hover:text-[#1F3FB0]"
          >
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Registered Teams', value: totalTeams, sub: `${registrations.length} total records`, icon: Trophy, color: 'text-[#1F3FB0]' },
          { label: 'Total Student Participants', value: totalParticipants, sub: 'Leaders + Team Members', icon: Users, color: 'text-[#1F3FB0]' },
          { label: 'Sustainable Fashion Slots', value: `${fashionLeft} / 60`, sub: `${fashionClaimed} teams booked`, icon: Sparkles, color: 'text-[#6D6A63]' },
          { label: 'Most Popular Contest', value: mostPopularContest.contest.shortTitle, sub: `${mostPopularContest.count} registered teams`, icon: Flame, color: 'text-[#141414]' },
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className="glass-card rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#6D6A63]">{kpi.label}</span>
                <Icon className={`h-5 w-5 ${kpi.color}`} />
              </div>
              <div className="mt-2 font-display text-2xl font-extrabold text-[#141414] sm:text-3xl">
                {kpi.value}
              </div>
              <div className="mt-0.5 text-xs text-[#6D6A63]">{kpi.sub}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Announcement Banner Control */}
      <div className="glass-card mb-6 flex flex-col gap-2.5 rounded-2xl p-4 sm:flex-row sm:items-center">
        <input
          type="text"
          value={bannerDraft}
          onChange={(e) => setBannerDraft(e.target.value)}
          placeholder="Optional announcement banner shown across the top navbar..."
          className="glass-input flex-1 rounded-xl px-4 py-2.5 text-xs sm:text-sm"
        />
        <div className="flex shrink-0 gap-2">
          <button onClick={handleSaveBanner} className="btn-glass rounded-xl px-4 py-2.5 text-xs">
            Update Banner
          </button>
          {(settings.announcementBanner || bannerDraft.trim()) && (
            <button
              onClick={handleRemoveBanner}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#B83A26]/70 bg-[#FAF4F2] px-3.5 py-2.5 text-xs font-semibold text-[#7A1E12] transition hover:bg-[#B83A26]/25"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove Announcement
            </button>
          )}
        </div>
      </div>

      {/* Search, Filters & Export Toolbar */}
      <div className="glass-card mb-5 space-y-3 rounded-3xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6D6A63]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Team ID, Team Name, Leader Name, Reg No, Phone..."
              className="glass-input w-full rounded-xl py-2.5 pr-4 pl-10 text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleExportExcel}
              className="btn-gold inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs"
            >
              <FileSpreadsheet className="h-4 w-4" /> Export Excel
            </button>
            <button
              onClick={handleExportCSV}
              className="btn-glass inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs"
            >
              <Download className="h-4 w-4 text-[#1F3FB0]" /> Export CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          <select value={contestFilter} onChange={(e) => setContestFilter(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-xs">
            <option value="all">All Contests (1–11)</option>
            {CONTESTS.map((c) => (
              <option key={c.number} value={c.number}>
                #{c.number} {c.shortTitle}
              </option>
            ))}
          </select>

          <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-xs">
            <option value="all">All Branches</option>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>

          <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-xs">
            <option value="all">All Years</option>
            {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>

          <select value={problemFilter} onChange={(e) => setProblemFilter(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-xs">
            <option value="all">All Problem IDs</option>
            {allProblemIds.map((id) => <option key={id} value={id}>{id}</option>)}
          </select>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-xs">
            <option value="all">All Statuses</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Checked-In">Checked-In</option>
            <option value="Waitlist">Waitlist</option>
            <option value="Disqualified">Disqualified</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#6D6A63]">
          <span>
            Showing <strong className="text-[#1F3FB0]">{filtered.length}</strong> of {registrations.length} registrations
          </span>
          {(contestFilter !== 'all' || deptFilter !== 'all' || yearFilter !== 'all' || problemFilter !== 'all' || statusFilter !== 'all' || search) && (
            <button
              onClick={() => {
                setSearch('');
                setContestFilter('all');
                setDeptFilter('all');
                setYearFilter('all');
                setProblemFilter('all');
                setStatusFilter('all');
              }}
              className="font-semibold text-[#1F3FB0] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Registrations Table */}
      <div className="glass-card overflow-hidden rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1040px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#141414]/20 bg-[#EDEBE6] font-display text-[11px] tracking-wider text-[#141414] uppercase">
                <th className="px-4 py-3.5">Team ID</th>
                <th className="px-4 py-3.5">Contest</th>
                <th className="px-4 py-3.5">Problem / Theme</th>
                <th className="px-4 py-3.5">Team Name</th>
                <th className="px-4 py-3.5">Leader &amp; Phone</th>
                <th className="px-4 py-3.5">Members</th>
                <th className="px-4 py-3.5">Branches</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Certificate</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141414]/12">
              {filtered.map((team) => {
                const c = getContestByNumber(team.primaryContest);
                const detail =
                  team.problemStatementId ||
                  team.contestSpecificData?.fashionTheme ||
                  team.contestSpecificData?.communityName ||
                  '—';
                return (
                  <tr key={team.id || team.teamId} className="transition hover:bg-[#EDEBE6]/60">
                    <td className="px-4 py-3 font-mono font-bold text-[#1F3FB0]">{team.teamId}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#141414]">
                        #{team.primaryContest} {c?.shortTitle}
                      </div>
                      {team.addOnContests?.length > 0 && (
                        <div className="text-[10px] text-[#1F3FB0]">
                          +{team.addOnContests.map((n) => `#${n}`).join(', ')}
                        </div>
                      )}
                    </td>
                    <td className="max-w-[160px] truncate px-4 py-3 text-[#141414]" title={detail}>
                      {detail}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#141414]">{team.teamName}</td>
                    <td className="px-4 py-3">
                      <div className="text-[#141414]">{team.leader.fullName}</div>
                      <div className="text-[11px] text-[#6D6A63]">
                        {team.leader.registerNumber} • {team.leader.phone}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center font-bold text-[#141414]">
                      {1 + (team.members?.length || 0)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex max-w-[150px] flex-wrap gap-1">
                        {(team.branches || [team.leader.department]).map((b) => (
                          <span
                            key={b}
                            className="rounded bg-[#EDEBE6] px-1.5 py-0.5 text-[10px] text-[#141414]"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={team.status}
                        onChange={(e) => handleQuickStatus(team, e.target.value as RegistrationStatus)}
                        className={`rounded-full border px-2.5 py-1 text-[10px] font-bold focus:outline-none ${STATUS_BADGE[team.status]}`}
                      >
                        <option value="Confirmed" className="bg-[#F4F2ED] text-[#141414]">Confirmed</option>
                        <option value="Checked-In" className="bg-[#F4F2ED] text-[#141414]">Checked-In</option>
                        <option value="Waitlist" className="bg-[#F4F2ED] text-[#141414]">Waitlist</option>
                        <option value="Disqualified" className="bg-[#F4F2ED] text-[#141414]">Disqualified</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={team.certificateType || 'Participation'}
                        onChange={(e) => handleQuickCertType(team, e.target.value as CertificateType)}
                        className={`rounded-full border px-2.5 py-1 text-[10px] font-bold focus:outline-none ${
                          team.certificateType === 'Winner'
                            ? 'border-amber-400 bg-amber-50 text-amber-800'
                            : team.certificateType === 'Merit'
                            ? 'border-blue-300 bg-blue-50 text-blue-800'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <option value="Participation">Participation</option>
                        <option value="Merit">Merit</option>
                        <option value="Winner">Winner</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/certificate/${team.teamId}`}
                          className="rounded-lg border border-amber-300 bg-amber-50 p-1.5 text-amber-700 transition hover:bg-amber-100"
                          title="View / Download Team Certificates"
                        >
                          <Award className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          onClick={() => setViewTeam(team)}
                          className="rounded-lg border border-[#1F3FB0]/30 bg-[#1F3FB0]/8 p-1.5 text-[#1F3FB0] transition hover:bg-[#1F3FB0]/18"
                          title="View Details"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => setEditModal({ open: true, mode: 'edit', team })}
                          className="rounded-lg border border-[#141414]/25 bg-[#1F3FB0]/8 p-1.5 text-[#141414] transition hover:bg-[#1F3FB0]/25"
                          title="Edit Team"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteTeam(team)}
                          className="rounded-lg border border-[#B83A26]/40 bg-[#FAF4F2] p-1.5 text-[#B83A26] transition hover:bg-[#B83A26]/25"
                          title="Delete Team"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-4 py-12 text-center text-sm text-[#6D6A63]">
                    No team registrations match your current search/filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <TeamViewModal team={viewTeam} onClose={() => setViewTeam(null)} />
      <TeamEditModal
        open={editModal.open}
        mode={editModal.mode}
        initialTeam={editModal.team}
        onClose={() => setEditModal({ open: false, mode: 'add', team: null })}
        onSave={handleSaveTeam}
      />
      <DeleteConfirmModal
        team={deleteTeam}
        deleting={deleting}
        onCancel={() => setDeleteTeam(null)}
        onConfirm={handleConfirmDelete}
      />
    </main>
  );
}
