import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, Bed, FlaskConical, Pill, Receipt, AlertTriangle, Activity } from 'lucide-react';
import { StatCard, Card, Badge } from '../components/ui';
import { APPOINTMENTS, PHARMACY, LAB_REQUESTS, ADMISSIONS, INVOICES, REPORTS, NOTIFICATIONS } from '../data/mock';
import { KES } from '../lib/format';

export default function Dashboard() {
  const todayAppts = APPOINTMENTS.filter((a) => a.date === '2026-01-15').length;
  const admitted = ADMISSIONS.filter((a) => a.status === 'Admitted').length;
  const availBeds = 20 + 8 + 12 + 10 + 6 - (14+5+9+6+4) - (2+1+1+0+1);
  const pendingLab = LAB_REQUESTS.filter((l) => l.status !== 'Completed' && l.status !== 'Reviewed').length;
  const stockAlerts = PHARMACY.filter((p) => p.status !== 'OK').length;
  const outstanding = INVOICES.filter((i) => i.status === 'Pending' || i.status === 'Partially paid').reduce((s, i) => s + (i.total - i.paid), 0);
  const totalPatients = 15;

  return (
    <>
      <div className="page-header">
        <div><h1>Overview</h1><p>Hospital operations at a glance</p></div>
      </div>
      <div className="stat-grid">
        <StatCard label="Total patients" value={totalPatients} delta="+3 this week" icon={<Users size={18} />} />
        <StatCard label="Today's appointments" value={todayAppts} delta="2 checked in" icon={<Calendar size={18} />} />
        <StatCard label="Admitted patients" value={admitted} delta={`${availBeds} beds available`} icon={<Bed size={18} />} />
        <StatCard label="Pending lab requests" value={pendingLab} delta="1 urgent" icon={<FlaskConical size={18} />} />
        <StatCard label="Pharmacy stock alerts" value={stockAlerts} delta="1 out of stock" icon={<Pill size={18} />} />
        <StatCard label="Outstanding invoices" value={KES(outstanding)} delta="2 invoices" icon={<Receipt size={18} />} />
        <StatCard label="Available beds" value={availBeds} delta="Across 5 wards" icon={<Bed size={18} />} />
        <StatCard label="Departments" value={8} delta="All active" icon={<Activity size={18} />} />
      </div>

      <div className="grid-3c">
        <Card>
          <div className="card-title">Patient registration trend</div>
          <BarChart data={REPORTS.registrations} color="var(--teal)" />
        </Card>
        <Card>
          <div className="card-title">Operational alerts</div>
          {NOTIFICATIONS.map((n) => (
            <div key={n.id} className={`alert alert-${n.type === 'danger' ? 'danger' : n.type === 'warning' ? 'warning' : 'info'}`} style={{ marginBottom: 8 }}>
              <AlertTriangle size={14} /> {n.text}
            </div>
          ))}
        </Card>
      </div>

      <div className="grid-2">
        <Card>
          <div className="card-title">Appointment activity</div>
          <BarChart data={REPORTS.appointments} color="var(--blue)" />
        </Card>
        <Card>
          <div className="card-title">Department performance</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['Internal Medicine','Pediatrics','Maternity','Laboratory','Pharmacy'].map((d, i) => (
              <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                <span style={{ width: 130 }}>{d}</span>
                <div style={{ flex: 1, height: 8, background: 'var(--bg)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${60 + i * 7}%`, height: '100%', background: 'var(--teal)' }} />
                </div>
                <span style={{ width: 30, textAlign: 'right', color: 'var(--muted)' }}>{60 + i * 7}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid-2">
        <Card>
          <div className="card-title">Upcoming appointments</div>
          <table>
            <thead><tr><th>Patient</th><th>Doctor</th><th>Time</th><th>Status</th></tr></thead>
            <tbody>
              {APPOINTMENTS.slice(0, 5).map((a) => (
                <tr key={a.id}><td>{a.patient}</td><td>{a.doctor}</td><td>{a.time}</td><td><Badge tone={a.status === 'Completed' ? 'success' : a.status === 'Cancelled' ? 'danger' : 'info'}>{a.status}</Badge></td></tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card>
          <div className="card-title">Recent activity</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
            {['New patient registered — PT-1015','Lab result reviewed — LAB-5004','Invoice paid — INV-9001','Prescription dispensed — RX-7002','Appointment cancelled — APT-2007'].map((t, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--teal)' }} />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

function BarChart({ data, color }) {
  const max = Math.max(...data.map((d) => d.v));
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 140, paddingTop: 10 }}>
      {data.map((d) => (
        <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div style={{ width: '100%', height: `${(d.v / max) * 100}%`, background: color, borderRadius: '4px 4px 0 0', minHeight: 4 }} />
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>{d.month}</span>
        </div>
      ))}
    </div>
  );
}