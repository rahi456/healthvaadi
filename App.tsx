import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Philosophy } from './pages/Philosophy';
import { System } from './pages/System';
import { Programs } from './pages/Programs';
import { Join } from './pages/Join';
import { Centre } from './pages/Centre';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminAuthProvider, useAdminAuth } from './contexts/AdminAuthContext';
import { LanguageProvider } from './contexts/LanguageContext';

// Scroll to top wrapper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Protected route — redirects to /admin/login if not authenticated
const AdminProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token } = useAdminAuth();
  return token ? <>{children}</> : <Navigate to="/admin/login" replace />;
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <HashRouter>
        <AdminAuthProvider>
          <ScrollToTop />
          <Routes>
            {/* Admin Login — public */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Admin Panel — protected */}
            <Route
              path="/admin/*"
              element={
                <AdminProtectedRoute>
                  <AdminLayout />
                </AdminProtectedRoute>
              }
            />

            {/* Main Site — with Navbar/Footer */}
            <Route
              path="/*"
              element={
                <div className="flex flex-col min-h-screen bg-hv-cream font-sans text-hv-forest">
                  <Navbar />
                  <main className="flex-grow">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/philosophy" element={<Philosophy />} />
                      <Route path="/system" element={<System />} />
                      <Route path="/programs" element={<Programs />} />
                      <Route path="/join" element={<Join />} />
                      <Route path="/centre" element={<Centre />} />
                      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                      <Route path="/privacy_policy" element={<Navigate to="/privacy-policy" replace />} />
                    </Routes>
                  </main>
                  <Footer />
                </div>
              }
            />
          </Routes>
        </AdminAuthProvider>
      </HashRouter>
    </LanguageProvider>
  );
};

export default App;