import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './lib/auth';
import { AppShell } from './components/layout';
import { Login, ForgotPassword, ResetPassword, Mfa, SessionExpired, AccessDenied } from './pages/Auth';
import { PublicHome, Platform, Features, Security, About, Contact } from './pages/Public';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Appointments from './pages/Appointments';
import Clinical from './pages/Clinical';
import LabPharmacy from './pages/LabPharmacy';
import AdmissionsStaff from './pages/AdmissionsStaff';
import BillingReports from './pages/BillingReports';
import SecuritySettings from './pages/SecuritySettings';

function Protected({ children, roles }) {
  const { user, activeRole } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && roles.length && !roles.includes(activeRole) && activeRole !== 'admin') {
    return <Navigate to="/access-denied" replace />;
  }
  return children;
}

function AppRoutes() {
  const { user } = useAuth();
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<PublicHome />} />
      <Route path="/platform" element={<Platform />} />
      <Route path="/features" element={<Features />} />
      <Route path="/security" element={<Security />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/mfa" element={<Mfa />} />
      <Route path="/session-expired" element={<SessionExpired />} />
      <Route path="/access-denied" element={<AccessDenied />} />

      {/* App */}
      <Route path="/app/*" element={
        <Protected>
          <AppShell>
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="patients" element={<Patients />} />
              <Route path="patients/:id" element={<Patients />} />
              <Route path="appointments" element={<Appointments />} />
              <Route path="consultations" element={<Clinical />} />
              <Route path="consultations/:id" element={<Clinical />} />
              <Route path="records" element={<Clinical />} />
              <Route path="laboratory" element={<LabPharmacy />} />
              <Route path="pharmacy" element={<LabPharmacy />} />
              <Route path="admissions" element={<AdmissionsStaff />} />
              <Route path="staff" element={<AdmissionsStaff />} />
              <Route path="departments" element={<AdmissionsStaff />} />
              <Route path="billing" element={<BillingReports />} />
              <Route path="billing/:id" element={<BillingReports />} />
              <Route path="reports" element={<BillingReports />} />
              <Route path="audit" element={<SecuritySettings />} />
              <Route path="settings" element={<SecuritySettings />} />
            </Routes>
          </AppShell>
        </Protected>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}