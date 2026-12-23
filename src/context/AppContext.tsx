import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AppSettings, Registration } from '../types';
import {
  AuthUserLite,
  DEFAULT_SETTINGS,
  subscribeAuth,
  subscribeRegistrations,
  subscribeSettings,
} from '../services/dataService';
import { isFirebaseConfigured } from '../config/firebase';

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextValue {
  registrations: Registration[];
  settings: AppSettings;
  user: AuthUserLite | null;
  authLoading: boolean;
  dataLoading: boolean;
  isLiveFirebase: boolean;
  totalTeams: number;
  totalParticipants: number;
  getContestTeamCount: (contestNumber: number) => number;
  getProblemStatementCount: (problemId: string) => number;
  getCommunityCount: (communityName: string) => number;
  toasts: ToastMessage[];
  showToast: (text: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [user, setUser] = useState<AuthUserLite | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [dataLoading, setDataLoading] = useState(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const unsubReg = subscribeRegistrations((items) => {
      setRegistrations(items);
      setDataLoading(false);
    });
    const unsubSettings = subscribeSettings((s) => {
      setSettings(s);
    });
    const unsubAuth = subscribeAuth((u) => {
      setUser(u);
      setAuthLoading(false);
    });
    return () => {
      unsubReg();
      unsubSettings();
      unsubAuth();
    };
  }, []);

  const showToast = (text: string, type: ToastMessage['type'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, text, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const activeRegistrations = useMemo(
    () => registrations.filter((r) => r.status !== 'Disqualified'),
    [registrations]
  );

  const totalTeams = activeRegistrations.length;

  const totalParticipants = useMemo(
    () => activeRegistrations.reduce((sum, r) => sum + 1 + (r.members?.length || 0), 0),
    [activeRegistrations]
  );

  const getContestTeamCount = (contestNumber: number) =>
    activeRegistrations.filter(
      (r) => r.primaryContest === contestNumber || (r.addOnContests || []).includes(contestNumber)
    ).length;

  const getProblemStatementCount = (problemId: string) =>
    activeRegistrations.filter((r) => r.problemStatementId === problemId).length;

  const getCommunityCount = (communityName: string) => {
    const norm = communityName.trim().toLowerCase();
    if (!norm) return 0;
    return activeRegistrations.filter(
      (r) =>
        r.primaryContest === 1 &&
        (r.contestSpecificData?.communityName || '').trim().toLowerCase() === norm
    ).length;
  };

  const value: AppContextValue = {
    registrations,
    settings,
    user,
    authLoading,
    dataLoading,
    isLiveFirebase: isFirebaseConfigured,
    totalTeams,
    totalParticipants,
    getContestTeamCount,
    getProblemStatementCount,
    getCommunityCount,
    toasts,
    showToast,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
