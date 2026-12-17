// Fictional demonstration data only. Not real patient information.

export const HOSPITAL = {
  name: 'MediCore General Hospital',
  tagline: 'Better Care. Smarter Operations. Stronger Security.',
  address: 'Demo Avenue, Nairobi, Kenya (fictional)',
  phone: '+254 700 000 000 (demo)',
  email: 'contact@medicore-demo.example (demo)',
};

export const ROLES = [
  { id: 'admin', label: 'Hospital Administrator', perms: ['all'] },
  { id: 'doctor', label: 'Doctor', perms: ['patients.read', 'consultations', 'records.read', 'lab.request', 'prescriptions'] },
  { id: 'nurse', label: 'Nurse', perms: ['patients.read', 'vitals', 'admissions'] },
  { id: 'receptionist', label: 'Receptionist', perms: ['patients.register', 'appointments', 'billing.view'] },
  { id: 'pharmacist', label: 'Pharmacist', perms: ['pharmacy', 'prescriptions.dispense'] },
  { id: 'labtech', label: 'Laboratory Technician', perms: ['lab.process', 'lab.results'] },
  { id: 'accountant', label: 'Accountant', perms: ['billing', 'reports.finance'] },
];

export const DEMO_USERS = [
  { id: 1, name: 'Dr. Amina Otieno', email: 'amina.otieno@medicore-demo.example', role: 'doctor', department: 'Internal Medicine', initials: 'AO' },
  { id: 2, name: 'Grace Wanjiku', email: 'grace.wanjiku@medicore-demo.example', role: 'receptionist', department: 'Front Desk', initials: 'GW' },
  { id: 3, name: 'James Mwangi', email: 'james.mwangi@medicore-demo.example', role: 'admin', department: 'Administration', initials: 'JM' },
  { id: 4, name: 'Faith Njeri', email: 'faith.njeri@medicore-demo.example', role: 'nurse', department: 'Ward 3', initials: 'FN' },
  { id: 5, name: 'Peter Kamau', email: 'peter.kamau@medicore-demo.example', role: 'pharmacist', department: 'Pharmacy', initials: 'PK' },
  { id: 6, name: 'Linda Achieng', email: 'linda.achieng@medicore-demo.example', role: 'labtech', department: 'Laboratory', initials: 'LA' },
  { id: 7, name: 'Robert Kiptoo', email: 'robert.kiptoo@medicore-demo.example', role: 'accountant', department: 'Finance', initials: 'RK' },
];

export const DEPARTMENTS = [
  { id: 1, name: 'Internal Medicine', head: 'Dr. Amina Otieno', staff: 14, status: 'Active' },
  { id: 2, name: 'Pediatrics', head: 'Dr. Brian Omondi', staff: 9, status: 'Active' },
  { id: 3, name: 'Maternity', head: 'Dr. Sarah Muthoni', staff: 11, status: 'Active' },
  { id: 4, name: 'Laboratory', head: 'Linda Achieng', staff: 6, status: 'Active' },
  { id: 5, name: 'Pharmacy', head: 'Peter Kamau', staff: 5, status: 'Active' },
  { id: 6, name: 'Radiology', head: 'Dr. David Kariuki', staff: 4, status: 'Active' },
  { id: 7, name: 'Emergency', head: 'Dr. Grace Akinyi', staff: 8, status: 'Active' },
  { id: 8, name: 'Finance', head: 'Robert Kiptoo', staff: 3, status: 'Active' },
];

export const STAFF = [
  { id: 'STF-001', name: 'Dr. Amina Otieno', department: 'Internal Medicine', position: 'Consultant Physician', phone: '+254 700 100 001', status: 'Active' },
  { id: 'STF-002', name: 'Dr. Brian Omondi', department: 'Pediatrics', position: 'Paediatrician', phone: '+254 700 100 002', status: 'Active' },
  { id: 'STF-003', name: 'Dr. Sarah Muthoni', department: 'Maternity', position: 'Obstetrician', phone: '+254 700 100 003', status: 'Active' },
  { id: 'STF-004', name: 'Grace Wanjiku', department: 'Front Desk', position: 'Receptionist', phone: '+254 700 100 004', status: 'Active' },
  { id: 'STF-005', name: 'Peter Kamau', department: 'Pharmacy', position: 'Chief Pharmacist', phone: '+254 700 100 005', status: 'Active' },
  { id: 'STF-006', name: 'Linda Achieng', department: 'Laboratory', position: 'Lab Supervisor', phone: '+254 700 100 006', status: 'Active' },
  { id: 'STF-007', name: 'Faith Njeri', department: 'Ward 3', position: 'Registered Nurse', phone: '+254 700 100 007', status: 'Active' },
  { id: 'STF-008', name: 'Robert Kiptoo', department: 'Finance', position: 'Accountant', phone: '+254 700 100 008', status: 'Active' },
];

const PATIENT_NAMES = [
  'John Mwangi', 'Mary Akinyi', 'Peter Ochieng', 'Sarah Wambui', 'David Kipchoge',
  'Grace Chebet', 'Daniel Otieno', 'Lucy Njeri', 'Michael Kariuki', 'Esther Wanjiru',
  'Samuel Kiprotich', 'Ruth Auma', 'Joseph Mutua', 'Catherine Muthoni', 'Brian Omondi',
];
export const PATIENTS = PATIENT_NAMES.map((name, i) => ({
  id: `PT-${1001 + i}`,
  name,
  dob: `19${70 + (i % 25)}-${String((i % 12) + 1).padStart(2, '0')}-${String((i * 3 % 27) + 1).padStart(2, '0')}`,
  gender: i % 2 === 0 ? 'Male' : 'Female',
  phone: `+254 7${String(10 + i).padStart(2,'0')} ${String(100000 + i * 1234).slice(0,6)}`,
  email: `${name.toLowerCase().replace(/ /g, '.')}@example-demo.test`,
  address: `Demo Street ${i + 1}, Nairobi (fictional)`,
  emergency: `Next of Kin ${i + 1} (+254 700 200 ${String(i).padStart(3,'0')})`,
  bloodGroup: ['A+', 'B+', 'O+', 'AB+', 'O-'][i % 5],
  allergies: i % 3 === 0 ? 'Penicillin' : (i % 4 === 0 ? 'Dust' : 'None recorded'),
  status: i % 7 === 0 ? 'Inactive' : 'Active',
  registered: `2025-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 27) + 1).padStart(2, '0')}`,
}));

export const APPOINTMENTS = [
  { id: 'APT-2001', patient: 'John Mwangi', patientId: 'PT-1001', doctor: 'Dr. Amina Otieno', department: 'Internal Medicine', date: '2026-01-15', time: '09:00', status: 'Scheduled', type: 'Consultation' },
  { id: 'APT-2002', patient: 'Mary Akinyi', patientId: 'PT-1002', doctor: 'Dr. Brian Omondi', department: 'Pediatrics', date: '2026-01-15', time: '09:30', status: 'Confirmed', type: 'Follow-up' },
  { id: 'APT-2003', patient: 'Peter Ochieng', patientId: 'PT-1003', doctor: 'Dr. Amina Otieno', department: 'Internal Medicine', date: '2026-01-15', time: '10:00', status: 'Checked in', type: 'Consultation' },
  { id: 'APT-2004', patient: 'Sarah Wambui', patientId: 'PT-1004', doctor: 'Dr. Sarah Muthoni', department: 'Maternity', date: '2026-01-15', time: '11:00', status: 'Completed', type: 'Review' },
  { id: 'APT-2005', patient: 'David Kipchoge', patientId: 'PT-1005', doctor: 'Dr. Brian Omondi', department: 'Pediatrics', date: '2026-01-16', time: '09:00', status: 'Scheduled', type: 'Consultation' },
  { id: 'APT-2006', patient: 'Grace Chebet', patientId: 'PT-1006', doctor: 'Dr. Amina Otieno', department: 'Internal Medicine', date: '2026-01-14', time: '14:00', status: 'No show', type: 'Follow-up' },
  { id: 'APT-2007', patient: 'Daniel Otieno', patientId: 'PT-1007', doctor: 'Dr. Sarah Muthoni', department: 'Maternity', date: '2026-01-16', time: '10:30', status: 'Cancelled', type: 'Consultation' },
  { id: 'APT-2008', patient: 'Lucy Njeri', patientId: 'PT-1008', doctor: 'Dr. Amina Otieno', department: 'Internal Medicine', date: '2026-01-17', time: '08:30', status: 'Scheduled', type: 'Consultation' },
];

export const CONSULTATIONS = [
  { id: 'CON-3001', patient: 'John Mwangi', patientId: 'PT-1001', doctor: 'Dr. Amina Otieno', date: '2026-01-14', complaint: 'Persistent headache and mild fever for 3 days', vitals: { temp: '37.8°C', bp: '128/82', pulse: '88 bpm', resp: '18/min', weight: '72 kg' }, diagnosis: 'Viral upper respiratory tract infection', plan: 'Rest, hydration, analgesics. Review in 5 days if no improvement.', allergies: 'Penicillin', notes: 'Patient otherwise well. No red flags.' },
  { id: 'CON-3002', patient: 'Mary Akinyi', patientId: 'PT-1002', doctor: 'Dr. Brian Omondi', date: '2026-01-13', complaint: 'Cough and sore throat in child (5 yrs)', vitals: { temp: '38.2°C', bp: '—', pulse: '102 bpm', resp: '22/min', weight: '18 kg' }, diagnosis: 'Acute pharyngitis', plan: 'Symptomatic care, fluids. Follow up in 3 days.', allergies: 'None', notes: 'Parent counselled on hydration.' },
];

export const MEDICAL_RECORDS = [
  { id: 'MR-4001', patient: 'John Mwangi', patientId: 'PT-1001', type: 'Diagnosis', detail: 'Viral URTI (2026-01-14)', clinician: 'Dr. Amina Otieno' },
  { id: 'MR-4002', patient: 'John Mwangi', patientId: 'PT-1001', type: 'Prescription', detail: 'Paracetamol 500mg, 1 tab 3x daily x 5 days', clinician: 'Dr. Amina Otieno' },
  { id: 'MR-4003', patient: 'Mary Akinyi', patientId: 'PT-1002', type: 'Allergy', detail: 'No known drug allergies', clinician: 'Dr. Brian Omondi' },
  { id: 'MR-4004', patient: 'Peter Ochieng', patientId: 'PT-1003', type: 'Diagnosis', detail: 'Hypertension (chronic)', clinician: 'Dr. Amina Otieno' },
];

export const LAB_REQUESTS = [
  { id: 'LAB-5001', patient: 'John Mwangi', patientId: 'PT-1001', test: 'Full Blood Count', category: 'Haematology', doctor: 'Dr. Amina Otieno', date: '2026-01-14', priority: 'Routine', status: 'Completed', result: 'WBC 7.2, Hb 13.8, Plt 245 — within normal limits (demo)' },
  { id: 'LAB-5002', patient: 'Peter Ochieng', patientId: 'PT-1003', test: 'Fasting Blood Sugar', category: 'Chemistry', doctor: 'Dr. Amina Otieno', date: '2026-01-15', priority: 'Routine', status: 'Processing', result: '' },
  { id: 'LAB-5003', patient: 'Mary Akinyi', patientId: 'PT-1002', test: 'Malaria RDT', category: 'Microbiology', doctor: 'Dr. Brian Omondi', date: '2026-01-15', priority: 'Urgent', status: 'Requested', result: '' },
  { id: 'LAB-5004', patient: 'Sarah Wambui', patientId: 'PT-1004', test: 'Urinalysis', category: 'Chemistry', doctor: 'Dr. Sarah Muthoni', date: '2026-01-13', priority: 'Routine', status: 'Reviewed', result: 'Normal (demo)' },
];

export const PHARMACY = [
  { id: 'MED-6001', name: 'Paracetamol 500mg', category: 'Analgesic', stock: 1240, reorder: 200, batch: 'B-2401', expiry: '2027-06-30', status: 'OK' },
  { id: 'MED-6002', name: 'Amoxicillin 250mg', category: 'Antibiotic', stock: 180, reorder: 150, batch: 'B-2402', expiry: '2026-03-15', status: 'Low stock' },
  { id: 'MED-6003', name: 'Ibuprofen 400mg', category: 'Analgesic', stock: 620, reorder: 150, batch: 'B-2403', expiry: '2026-08-31', status: 'OK' },
  { id: 'MED-6004', name: 'Metformin 500mg', category: 'Antidiabetic', stock: 95, reorder: 100, batch: 'B-2404', expiry: '2026-02-28', status: 'Expiring soon' },
  { id: 'MED-6005', name: 'ORS sachets', category: 'Rehydration', stock: 0, reorder: 50, batch: 'B-2405', expiry: '2026-12-31', status: 'Out of stock' },
  { id: 'MED-6006', name: 'Artemether-Lumefantrine', category: 'Antimalarial', stock: 340, reorder: 100, batch: 'B-2406', expiry: '2026-11-30', status: 'OK' },
];

export const PRESCRIPTION_QUEUE = [
  { id: 'RX-7001', patient: 'John Mwangi', patientId: 'PT-1001', doctor: 'Dr. Amina Otieno', items: ['Paracetamol 500mg x 15'], status: 'Pending' },
  { id: 'RX-7002', patient: 'Mary Akinyi', patientId: 'PT-1002', doctor: 'Dr. Brian Omondi', items: ['Paracetamol syrup 100ml'], status: 'Dispensed' },
];

export const WARDS = [
  { id: 'W-1', name: 'General Ward', beds: 20, occupied: 14, reserved: 2, maintenance: 1 },
  { id: 'W-2', name: 'Private Ward', beds: 8, occupied: 5, reserved: 1, maintenance: 0 },
  { id: 'W-3', name: 'Maternity', beds: 12, occupied: 9, reserved: 1, maintenance: 0 },
  { id: 'W-4', name: 'Paediatric', beds: 10, occupied: 6, reserved: 0, maintenance: 1 },
  { id: 'W-5', name: 'Intensive Care', beds: 6, occupied: 4, reserved: 1, maintenance: 0 },
];

export const ADMISSIONS = [
  { id: 'ADM-8001', patient: 'Peter Ochieng', patientId: 'PT-1003', ward: 'General Ward', bed: 'G-04', admitted: '2026-01-12', doctor: 'Dr. Amina Otieno', status: 'Admitted' },
  { id: 'ADM-8002', patient: 'Sarah Wambui', patientId: 'PT-1004', ward: 'Maternity', bed: 'M-07', admitted: '2026-01-14', doctor: 'Dr. Sarah Muthoni', status: 'Admitted' },
  { id: 'ADM-8003', patient: 'Daniel Otieno', patientId: 'PT-1007', ward: 'Paediatric', bed: 'P-02', admitted: '2026-01-10', doctor: 'Dr. Brian Omondi', status: 'Discharged' },
];

export const INVOICES = [
  { id: 'INV-9001', patient: 'John Mwangi', patientId: 'PT-1001', date: '2026-01-14', items: ['Consultation 1,500', 'Lab FBC 800', 'Pharmacy 320'], total: 2620, paid: 2620, status: 'Paid' },
  { id: 'INV-9002', patient: 'Mary Akinyi', patientId: 'PT-1002', date: '2026-01-13', items: ['Consultation 1,200', 'Pharmacy 450'], total: 1650, paid: 1000, status: 'Partially paid' },
  { id: 'INV-9003', patient: 'Peter Ochieng', patientId: 'PT-1003', date: '2026-01-12', items: ['Consultation 1,500', 'Admission (2 days) 6,000'], total: 7500, paid: 0, status: 'Pending' },
  { id: 'INV-9004', patient: 'Sarah Wambui', patientId: 'PT-1004', date: '2026-01-14', items: ['Consultation 2,000', 'Lab 600'], total: 2600, paid: 2600, status: 'Paid' },
  { id: 'INV-9005', patient: 'Daniel Otieno', patientId: 'PT-1007', date: '2026-01-10', items: ['Consultation 1,500'], total: 1500, paid: 0, status: 'Cancelled' },
];

export const AUDIT_LOGS = [
  { id: 'EVT-001', user: 'Dr. Amina Otieno', action: 'Viewed patient record', resource: 'PT-1001', time: '2026-01-15 09:12', outcome: 'Success', source: '10.0.0.12' },
  { id: 'EVT-002', user: 'Grace Wanjiku', action: 'Registered patient', resource: 'PT-1015', time: '2026-01-15 08:40', outcome: 'Success', source: '10.0.0.20' },
  { id: 'EVT-003', user: 'Unknown', action: 'Failed login attempt', resource: '—', time: '2026-01-15 07:55', outcome: 'Failed', source: '192.168.1.9' },
  { id: 'EVT-004', user: 'Peter Kamau', action: 'Dispensed prescription', resource: 'RX-7002', time: '2026-01-14 16:20', outcome: 'Success', source: '10.0.0.31' },
  { id: 'EVT-005', user: 'Dr. Amina Otieno', action: 'Modified diagnosis', resource: 'PT-1003', time: '2026-01-14 11:05', outcome: 'Success', source: '10.0.0.12' },
  { id: 'EVT-006', user: 'Robert Kiptoo', action: 'Exported billing report', resource: 'Report:Revenue', time: '2026-01-13 17:00', outcome: 'Success', source: '10.0.0.45' },
  { id: 'EVT-007', user: 'Dr. Amina Otieno', action: 'Emergency access', resource: 'PT-1007', time: '2026-01-13 10:30', outcome: 'Success (justified)', source: '10.0.0.12' },
];

export const LOGIN_HISTORY = [
  { user: 'Dr. Amina Otieno', time: '2026-01-15 08:58', outcome: 'Success', mfa: 'Yes', source: '10.0.0.12' },
  { user: 'Grace Wanjiku', time: '2026-01-15 08:35', outcome: 'Success', mfa: 'Yes', source: '10.0.0.20' },
  { user: 'Unknown', time: '2026-01-15 07:55', outcome: 'Failed', mfa: '—', source: '192.168.1.9' },
  { user: 'Peter Kamau', time: '2026-01-14 15:50', outcome: 'Success', mfa: 'Yes', source: '10.0.0.31' },
];

export const PERMISSIONS = [
  { role: 'Hospital Administrator', users: 1, perms: 'All modules, settings, audit, user management' },
  { role: 'Doctor', users: 3, perms: 'Patients (read), consultations, records, prescriptions, lab requests' },
  { role: 'Nurse', users: 5, perms: 'Patients (read), vitals, admissions, bed management' },
  { role: 'Receptionist', users: 2, perms: 'Patient registration, appointments, billing view' },
  { role: 'Pharmacist', users: 2, perms: 'Pharmacy inventory, dispensing, prescription queue' },
  { role: 'Laboratory Technician', users: 3, perms: 'Lab requests, sample tracking, result entry' },
  { role: 'Accountant', users: 1, perms: 'Billing, invoices, payments, financial reports' },
];

export const REPORTS = {
  registrations: [ { month: 'Aug', v: 42 }, { month: 'Sep', v: 58 }, { month: 'Oct', v: 61 }, { month: 'Nov', v: 74 }, { month: 'Dec', v: 69 }, { month: 'Jan', v: 83 } ],
  appointments: [ { month: 'Aug', v: 120 }, { month: 'Sep', v: 150 }, { month: 'Oct', v: 138 }, { month: 'Nov', v: 162 }, { month: 'Dec', v: 145 }, { month: 'Jan', v: 178 } ],
  revenue: [ { month: 'Aug', v: 420 }, { month: 'Sep', v: 510 }, { month: 'Oct', v: 480 }, { month: 'Nov', v: 560 }, { month: 'Dec', v: 530 }, { month: 'Jan', v: 610 } ],
};

export const NOTIFICATIONS = [
  { id: 1, text: 'Low stock: Amoxicillin 250mg (180 units)', type: 'warning' },
  { id: 2, text: 'Metformin 500mg expires 2026-02-28', type: 'danger' },
  { id: 3, text: '3 laboratory requests awaiting processing', type: 'info' },
  { id: 4, text: '2 invoices overdue', type: 'warning' },
];

export const DEMO_DISCLAIMER = 'DEMO ENVIRONMENT — All records and patient information displayed are fictional. This platform is a software demonstration and is not approved for real clinical use.';