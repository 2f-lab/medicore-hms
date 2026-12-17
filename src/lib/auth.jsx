import React, { createContext, useContext, useState } from 'react';
import { ROLES } from '../data/mock';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [roleOverride, setRoleOverride] = useState(null);

  const activeRole = roleOverride || user?.role || null;
  const roleObj = ROLES.find((r) => r.id === activeRole);

  const signIn = (demoUser) => setUser(demoUser);
  const signOut = () => { setUser(null); setRoleOverride(null); };

  const can = (perm) => {
    if (!activeRole) return false;
    if (activeRole === 'admin') return true;
    return (roleObj?.perms || []).some((p) => p === perm || p === 'all');
  };

  return (
    <AuthContext.Provider value={{ user, activeRole, roleObj, signIn, signOut, roleOverride, setRoleOverride, can }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

export const DEMO_ACCOUNTS = [
  { id: 1, name: 'Dr. Amina Otieno', email: 'amina.otieno@medicore-demo.example', role: 'doctor', initials: 'AO', department: 'Internal Medicine' },
  { id: 2, name: 'Grace Wanjiku', email: 'grace.wanjiku@medicore-demo.example', role: 'receptionist', initials: 'GW', department: 'Front Desk' },
  { id: 3, name: 'James Mwangi', email: 'james.mwangi@medicore-demo.example', role: 'admin', initials: 'JM', department: 'Administration' },
  { id: 4, name: 'Faith Njeri', email: 'faith.njeri@medicore-demo.example', role: 'nurse', initials: 'FN', department: 'Ward 3' },
  { id: 5, name: 'Peter Kamau', email: 'peter.kamau@medicore-demo.example', role: 'pharmacist', initials: 'PK', department: 'Pharmacy' },
  { id: 6, name: 'Linda Achieng', email: 'linda.achieng@medicore-demo.example', role: 'labtech', initials: 'LA', department: 'Laboratory' },
  { id: 7, name: 'Robert Kiptoo', email: 'robert.kiptoo@medicore-demo.example', role: 'accountant', initials: 'RK', department: 'Finance' },
];