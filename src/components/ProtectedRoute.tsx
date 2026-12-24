import { Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, authLoading } = useApp();

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F7F4]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[#0F172A]" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/organiser" replace />;
  }

  return <>{children}</>;
}
