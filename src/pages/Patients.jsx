import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Search, Plus, ArrowLeft } from 'lucide-react';
import { Button, Card, Field, Input, Select, Table, Modal, Pagination, Badge, usePagination, EmptyState } from '../components/ui';
import { PATIENTS, MEDICAL_RECORDS, APPOINTMENTS, INVOICES } from '../data/mock';
import { ageFromDob, formatDate } from '../lib/format';

export default function Patients() {
  const { id } = useParams();
  if (id) return <PatientProfile id={id} />;
  return <PatientList />;
}

function PatientList() {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All');
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const filtered = PATIENTS.filter((p) => {
    if (status !== 'All' && p.status !== status) return false;
    if (q && !`${p.name} ${p.id} ${p.phone}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });
  const pg = usePagination(filtered, 8);

  const cols = [
    { key: 'id', label: 'Reference' },
    { key: 'name', label: 'Full name' },
    { key: 'age', label: 'Age', render: (r) => ageFromDob(r.dob) },
    { key: 'gender', label: 'Gender' },
    { key: 'phone', label: 'Phone' },
    { key: 'registered', label: 'Registered', render: (r) => formatDate(r.registered) },
    { key: 'status', label: 'Status', render: (r) => <Badge tone={r.status === 'Active' ? 'success' : 'neutral'}>{r.status}</Badge> },
    { key: 'actions', label: 'Actions', render: (r) => <Button size="sm" variant="secondary" onClick={() => nav(`/app/patients/${r.id}`)}>View</Button> },
  ];

  return (
    <>
      <div className="page-header">
        <div><h1>Patients</h1><p>Registered patients and their records</p></div>
        <Button onClick={() => setOpen(true)}><Plus size={14} /> Register patient</Button>
      </div>
      <Card>
        <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
          <SearchBox2 value={q} onChange={setQ} />
          <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: '9px 12px', border: '1px solid var(--border)', borderRadius: 6 }}>
            <option>All</option><option>Active</option><option>Inactive</option>
          </select>
        </div>
        <Table columns={cols} rows={pg.slice} empty="No patients match your search." />
        <Pagination page={pg.page} pageSize={pg.pageSize} total={pg.total} onChange={pg.setPage} />
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Register patient" width={720}>
        <div className="form-grid">
          <Field label="Full name"><Input required /></Field>
          <Field label="Date of birth"><Input type="date" required /></Field>
          <Field label="Gender"><Select><option>Male</option><option>Female</option><option>Other</option></Select></Field>
          <Field label="Phone"><Input required /></Field>
          <Field label="Email"><Input type="email" /></Field>
          <Field label="Address"><Input /></Field>
          <Field label="Emergency contact"><Input /></Field>
          <Field label="Blood group"><Select><option>A+</option><option>B+</option><option>O+</option><option>AB+</option><option>O-</option></Select></Field>
          <Field label="Allergies"><Input placeholder="None recorded" /></Field>
        </div>
        <div className="alert alert-info" style={{ fontSize: 12 }}>Demo form — submission is not persisted.</div>
        <div className="modal-footer">
          <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => setOpen(false)}>Save patient</Button>
        </div>
      </Modal>
    </>
  );
}

function SearchBox2({ value, onChange }) {
  return (
    <div className="search-box" style={{ flex: 1, minWidth: 200 }}>
      <Search size={15} color="#687789" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Search name, reference or phone" />
    </div>
  );
}

function PatientProfile({ id }) {
  const p = PATIENTS.find((x) => x.id === id);
  const nav = useNavigate();
  if (!p) return <EmptyState title="Patient not found" text="No patient with this reference." />;
  const recs = MEDICAL_RECORDS.filter((r) => r.patientId === id);
  const appts = APPOINTMENTS.filter((a) => a.patientId === id);
  const invs = INVOICES.filter((i) => i.patientId === id);

  return (
    <>
      <div className="page-header">
        <div>
          <button className="btn btn-ghost btn-sm" onClick={() => nav('/app/patients')} style={{ marginBottom: 6 }}><ArrowLeft size={14} /> Back</button>
          <h1>{p.name}</h1>
          <p>{p.id} · {ageFromDob(p.dob)} yrs · {p.gender}</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary">Edit</Button>
          <Button onClick={() => nav('/app/consultations')}>New consultation</Button>
        </div>
      </div>
      <div className="grid-2">
        <Card>
          <div className="card-title">Demographics</div>
          <Info label="Date of birth" value={p.dob} />
          <Info label="Phone" value={p.phone} />
          <Info label="Email" value={p.email} />
          <Info label="Address" value={p.address} />
          <Info label="Emergency contact" value={p.emergency} />
          <Info label="Blood group" value={p.bloodGroup} />
          <Info label="Allergies" value={p.allergies} />
          <Info label="Status" value={p.status} />
        </Card>
        <Card>
          <div className="card-title">Quick summary</div>
          <Info label="Registered" value={formatDate(p.registered)} />
          <Info label="Appointments" value={appts.length} />
          <Info label="Medical records" value={recs.length} />
          <Info label="Invoices" value={invs.length} />
        </Card>
      </div>
      <Card>
        <div className="card-title">Medical history</div>
        <Table columns={[{ key: 'type', label: 'Type' }, { key: 'detail', label: 'Detail' }, { key: 'clinician', label: 'Clinician' }]} rows={recs} empty="No records yet." />
      </Card>
      <div style={{ height: 14 }} />
      <Card>
        <div className="card-title">Appointments</div>
        <Table columns={[{ key: 'id', label: 'Ref' }, { key: 'date', label: 'Date' }, { key: 'doctor', label: 'Doctor' }, { key: 'status', label: 'Status' }]} rows={appts} empty="No appointments." />
      </Card>
      <div style={{ height: 14 }} />
      <Card>
        <div className="card-title">Billing history</div>
        <Table columns={[{ key: 'id', label: 'Invoice' }, { key: 'date', label: 'Date' }, { key: 'total', label: 'Total (KES)', render: (r) => r.total.toLocaleString() }, { key: 'status', label: 'Status' }]} rows={invs} empty="No invoices." />
      </Card>
    </>
  );
}

function Info({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
      <span style={{ color: 'var(--muted)' }}>{label}</span>
      <span style={{ fontWeight: 500, textAlign: 'right', maxWidth: '60%' }}>{value}</span>
    </div>
  );
}