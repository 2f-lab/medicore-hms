import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, Stethoscope, FileText, FlaskConical, Pill, Bed, UserCog, Building2, Receipt, BarChart3, Shield, Settings, LogOut, Menu, Bell, ChevronDown } from 'lucide-react';
import { useAuth, DEMO_ACCOUNTS } from '../lib/auth';
import { initials } from '../lib/format';
import { NOTIFICATIONS } from '../data/mock';

const NAV = [
  { group: 'Main', items: [
    { to: '/app', label: 'Overview', icon: LayoutDashboard, roles: null },
    { to: '/app/patients', label: 'Patients', icon: Users, roles: ['admin','doctor','nurse','receptionist'] },
    { to: '/app/appointments', label: 'Appointments', icon: Calendar, roles: ['admin','doctor','nurse','receptionist'] },
    { to: '/app/consultations', label: 'Consultations', icon: Stethoscope, roles: ['admin','doctor'] },
    { to: '/app/records', label: 'Medical Records', icon: FileText, roles: ['admin','doctor','nurse'] },
  ]},
  { group: 'Clinical', items: [
    { to: '/app/laboratory', label: 'Laboratory', icon: FlaskConical, roles: ['admin','doctor','labtech'] },
    { to: '/app/pharmacy', label: 'Pharmacy', icon: Pill, roles: ['admin','doctor','pharmacist'] },
    { to: '/app/admissions', label: 'Admissions & Beds', icon: Bed, roles: ['admin','doctor','nurse'] },
  ]},
  { group: 'Administration', items: [
    { to: '/app/staff', label: 'Staff', icon: UserCog, roles: ['admin'] },
    { to: '/app/departments', label: 'Departments', icon: Building2, roles: ['admin'] },
    { to: '/app/billing', label: 'Billing', icon: Receipt, roles: ['admin','accountant','receptionist'] },
    { to: '/app/reports', label: 'Reports', icon: BarChart3, roles: ['admin','accountant','doctor'] },
  ]},
  { group: 'Security', items: [
    { to: '/app/audit', label: 'Audit Logs', icon: Shield, roles: ['admin'] },
    { to: '/app/settings', label: 'Settings', icon: Settings, roles: ['admin'] },
  ]},
];

export function AppShell({ children }) {
  const { user, activeRole, signOut, setRoleOverride } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [roleMenu, setRoleMenu] = useState(false);

  const visibleNav = NAV.map((g) => ({
    ...g,
    items: g.items.filter((it) => !it.roles || it.roles.includes(activeRole)),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="app-shell">
      {sidebarOpen ? <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} /> : null}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-mark">M</div>
          MediCore
        </div>
        <nav className="sidebar-nav">
          {visibleNav.map((g) => (
            <div key={g.group}>
              <div className="nav-group-label">{g.group}</div>
              {g.items.map((it) => {
                const Icon = it.icon;
                const active = location.pathname === it.to || (it.to !== '/app' && location.pathname.startsWith(it.to));
                return (
                  <Link key={it.to} to={it.to} className={`nav-item ${active ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
                    <Icon /> {it.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="nav-item" onClick={signOut}><LogOut /> Sign out</div>
        </div>
      </aside>

      <div className="main-content">
        <header className="topbar">
          <button className="btn btn-ghost btn-sm menu-btn" onClick={() => setSidebarOpen((v) => !v)}>
            <Menu size={18} />
          </button>
          <div>
            <div className="topbar-title">{titleFor(location.pathname)}</div>
            <div className="topbar-sub">{HOSPITAL_NAME}</div>
          </div>
          <div className="topbar-right">
            <div style={{ position: 'relative' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => setNotifOpen((v) => !v)}><Bell size={18} /></button>
              {notifOpen && (
                <div style={{ position: 'absolute', right: 0, top: 36, width: 300, background: '#fff', border: '1px solid var(--border)', borderRadius: 10, boxShadow: 'var(--shadow-lg)', padding: 8, zIndex: 60 }}>
                  {NOTIFICATIONS.map((n) => (
                    <div key={n.id} style={{ padding: 10, fontSize: 13, borderBottom: '1px solid var(--border)' }}>{n.text}</div>
                  ))}
                </div>
              )}
            </div>
            <div style={{ position: 'relative' }}>
              <div className="avatar" onClick={() => setRoleMenu((v) => !v)} style={{ cursor: 'pointer' }}>{user?.initials || 'U'}</div>
              {roleMenu && (
                <div style={{ position: 'absolute', right: 0, top: 44, width: 240, background: '#fff', border: '1px solid var(--border)', borderRadius: 10, boxShadow: 'var(--shadow-lg)', padding: 8, zIndex: 60 }}>
                  <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--border)', marginBottom: 6 }}>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{user?.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{user?.email}</div>
                    <div className="role-chip" style={{ marginTop: 6 }}>{user?.role}</div>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', padding: '4px 10px' }}>Demo role switcher</div>
                  {DEMO_ACCOUNTS.map((a) => (
                    <div key={a.id} onClick={() => { setRoleOverride(a.role); setRoleMenu(false); }} style={{ padding: '6px 10px', fontSize: 13, cursor: 'pointer', borderRadius: 6, background: activeRole === a.role ? 'var(--bg)' : 'transparent' }}>
                      {a.name} — {a.role}
                    </div>
                  ))}
                  <div onClick={() => { setRoleOverride(null); setRoleMenu(false); }} style={{ padding: '6px 10px', fontSize: 12, color: 'var(--muted)', cursor: 'pointer' }}>Reset to signed-in role</div>
                  <div onClick={() => { signOut(); navigate('/login'); }} style={{ padding: '6px 10px', fontSize: 13, cursor: 'pointer', color: 'var(--danger)' }}>Sign out</div>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="page">
          <div className="demo-banner" style={{ marginBottom: 16 }}>
            <strong>DEMO ENVIRONMENT</strong> — All records and patient information displayed are fictional. This platform is a software demonstration and is not approved for real clinical use.
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}

const HOSPITAL_NAME = 'MediCore General Hospital';

function titleFor(path) {
  const map = {
    '/app': 'Overview', '/app/patients': 'Patients', '/app/appointments': 'Appointments',
    '/app/consultations': 'Consultations', '/app/records': 'Medical Records',
    '/app/laboratory': 'Laboratory', '/app/pharmacy': 'Pharmacy', '/app/admissions': 'Admissions & Beds',
    '/app/staff': 'Staff', '/app/departments': 'Departments', '/app/billing': 'Billing',
    '/app/reports': 'Reports', '/app/audit': 'Audit Logs', '/app/settings': 'Settings',
  };
  if (path.startsWith('/app/patients/')) return 'Patient Profile';
  if (path.startsWith('/app/consultations/')) return 'Consultation Workspace';
  if (path.startsWith('/app/billing/')) return 'Invoice';
  return map[path] || 'MediCore';
}