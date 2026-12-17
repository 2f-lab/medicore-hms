import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button, Card, Field, Input, Select, Table, Modal, Badge, Tabs, Pagination, usePagination } from '../components/ui';
import { APPOINTMENTS } from '../data/mock';
import { formatDate } from '../lib/format';

export default function Appointments() {
  const [view, setView] = useState('List');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('All');
  const filtered = APPOINTMENTS.filter((a) => {
    if (status !== 'All' && a.status !== status) return false;
    if (q && !`${a.patient} ${a.doctor} ${a.department}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });
  const pg = usePagination(filtered, 8);
  const cols = [
    { key: 'id', label: 'Ref' },
    { key: 'patient', label: 'Patient' },
    { key: 'doctor', label: 'Doctor' },
    { key: 'department', label: 'Department' },
    { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
    { key: 'time', label: 'Time' },
    { key: 'type', label: 'Type' },
    { key: 'status', label: 'Status', render: (r) => <Badge tone={r.status === 'Completed' ? 'success' : r.status === 'Cancelled' || r.status === 'No show' ? 'danger' : 'info'}>{r.status}</Badge> },
  ];

  return (
    <>
      <div className="page-header">
        <div><h1>Appointments</h1><p>Scheduling and availability</p></div>
        <Button onClick={() => setOpen(true)}><Plus size={14} /> New appointment</Button>
      </div>
      <Tabs tabs={['List', 'Calendar']} active={view} onChange={setView} />
      {view === 'List' ? (
        <Card>
          <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
            <div className="search-box" style={{ flex: 1, minWidth: 200 }}>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search patient, doctor, department" style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: 13 }} />
            </div>
            <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: '9px 12px', border: '1px solid var(--border)', borderRadius: 6 }}>
              {['All','Scheduled','Confirmed','Checked in','Completed','Cancelled','No show'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <Table columns={cols} rows={pg.slice} />
          <Pagination page={pg.page} pageSize={pg.pageSize} total={pg.total} onChange={pg.setPage} />
        </Card>
      ) : (
        <Card>
          <div className="card-title">Week of 15 Jan 2026</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8 }}>
            {['Mon 15','Tue 16','Wed 17','Thu 18','Fri 19'].map((d, i) => (
              <div key={d} style={{ background: 'var(--bg)', borderRadius: 8, padding: 10, minHeight: 180 }}>
                <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>{d}</div>
                {APPOINTMENTS.filter((_, idx) => idx % 5 === i).slice(0, 3).map((a) => (
                  <div key={a.id} style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 6, padding: 6, marginBottom: 6, fontSize: 11 }}>
                    <div style={{ fontWeight: 600 }}>{a.time}</div>
                    <div>{a.patient}</div>
                    <div style={{ color: 'var(--muted)' }}>{a.doctor}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Card>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Book appointment" width={640}>
        <div className="form-grid">
          <Field label="Patient"><Select><option>John Mwangi (PT-1001)</option><option>Mary Akinyi (PT-1002)</option></Select></Field>
          <Field label="Doctor"><Select><option>Dr. Amina Otieno</option><option>Dr. Brian Omondi</option><option>Dr. Sarah Muthoni</option></Select></Field>
          <Field label="Department"><Select><option>Internal Medicine</option><option>Pediatrics</option><option>Maternity</option></Select></Field>
          <Field label="Date"><Input type="date" /></Field>
          <Field label="Time"><Input type="time" /></Field>
          <Field label="Type"><Select><option>Consultation</option><option>Follow-up</option><option>Review</option></Select></Field>
        </div>
        <div className="modal-footer">
          <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => setOpen(false)}>Book</Button>
        </div>
      </Modal>
    </>
  );
}