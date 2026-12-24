import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/ToastContainer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/RegisterPage';
import { FindPassportPage } from './pages/FindPassportPage';
import { CertificatePage } from './pages/CertificatePage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="relative min-h-screen bg-[#F8F7F4] text-[#0F172A]">
          <BackgroundCanvas />
          <ScrollProgressBar />
          <Navbar />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/passport" element={<FindPassportPage />} />
            <Route path="/certificate/:teamId" element={<CertificatePage />} />
            <Route path="/organiser" element={<AdminLoginPage />} />
            <Route
              path="/organiser/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <ToastContainer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
