import React, { useState, useEffect } from 'react';
import { Plus, FlaskConical, Pill } from 'lucide-react';
import { Button, Card, Field, Input, Select, Textarea, Table, Modal, Badge, Tabs, usePagination } from '../components/ui';
import { LAB_REQUESTS, PHARMACY, PRESCRIPTION_QUEUE } from '../data/mock';
import { formatDate } from '../lib/format';

export default function LabPharmacy() {
  const path = window.location.pathname;
  const initial = path.includes('/pharmacy') ? 'Pharmacy' : 'Laboratory';
  const [tab, setTab] = useState(initial);
  useEffect(() => { setTab(initial); }, [initial]);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');

  return (
    <>
      <div className="page-header">
        <div><h1>{tab}</h1><p>{tab === 'Laboratory' ? 'Requests, queue and results' : 'Inventory and dispensing'}</p></div>
        <Button onClick={() => setOpen(true)}><Plus size={14} /> {tab === 'Laboratory' ? 'New request' : 'Add medicine'}</Button>
      </div>
      <Tabs tabs={['Laboratory', 'Pharmacy']} active={tab} onChange={setTab} />
      {tab === 'Laboratory' ? <LabView q={q} setQ={setQ} /> : <PharmacyView q={q} setQ={setQ} />}
      <Modal open={open} onClose={() => setOpen(false)} title={tab === 'Laboratory' ? 'New lab request' : 'Add medicine'} width={640}>
        {tab === 'Laboratory' ? (
          <div className="form-grid">
            <Field label="Patient"><Select><option>John Mwangi (PT-1001)</option><option>Peter Ochieng (PT-1003)</option></Select></Field>
            <Field label="Test"><Select><option>Full Blood Count</option><option>Malaria RDT</option><option>Urinalysis</option></Select></Field>
            <Field label="Category"><Select><option>Haematology</option><option>Chemistry</option><option>Microbiology</option></Select></Field>
            <Field label="Priority"><Select><option>Routine</option><option>Urgent</option><option>Emergency</option></Select></Field>
            <Field label="Requesting doctor"><Select><option>Dr. Amina Otieno</option><option>Dr. Brian Omondi</option></Select></Field>
          </div>
        ) : (
          <div className="form-grid">
            <Field label="Medicine name"><Input /></Field>
            <Field label="Category"><Select><option>Analgesic</option><option>Antibiotic</option><option>Antimalarial</option></Select></Field>
            <Field label="Stock quantity"><Input type="number" /></Field>
            <Field label="Reorder level"><Input type="number" /></Field>
            <Field label="Batch number"><Input /></Field>
            <Field label="Expiry date"><Input type="date" /></Field>
          </div>
        )}
        <div className="modal-footer">
          <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => setOpen(false)}>Save</Button>
        </div>
      </Modal>
    </>
  );
}

function LabView({ q, setQ }) {
  const [status, setStatus] = useState('All');
  const filtered = LAB_REQUESTS.filter((l) => {
    if (status !== 'All' && l.status !== status) return false;
    if (q && !`${l.patient} ${l.test} ${l.doctor}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });
  const cols = [
    { key: 'id', label: 'Ref' },
    { key: 'patient', label: 'Patient' },
    { key: 'test', label: 'Test' },
    { key: 'category', label: 'Category' },
    { key: 'doctor', label: 'Requesting doctor' },
    { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
    { key: 'priority', label: 'Priority', render: (r) => <Badge tone={r.priority === 'Urgent' || r.priority === 'Emergency' ? 'danger' : 'neutral'}>{r.priority}</Badge> },
    { key: 'status', label: 'Status', render: (r) => <Badge tone={r.status === 'Completed' || r.status === 'Reviewed' ? 'success' : r.status === 'Processing' ? 'warning' : 'info'}>{r.status}</Badge> },
  ];
  return (
    <Card>
      <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        <div className="search-box" style={{ flex: 1, minWidth: 200 }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search patient, test, doctor" style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: 13 }} />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: '9px 12px', border: '1px solid var(--border)', borderRadius: 6 }}>
          {['All','Requested','Collected','Processing','Completed','Reviewed'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <Table columns={cols} rows={filtered} />
      <div style={{ marginTop: 16 }}>
        <div className="card-title">Result entry (demo)</div>
        <div className="form-grid">
          <Field label="Lab ref"><Select>{LAB_REQUESTS.map((l) => <option key={l.id}>{l.id}</option>)}</Select></Field>
          <Field label="Result"><Textarea placeholder="Enter result values…" /></Field>
        </div>
        <Button size="sm">Save result</Button>
      </div>
    </Card>
  );
}

function PharmacyView({ q, setQ }) {
  const filtered = PHARMACY.filter((p) => !q || p.name.toLowerCase().includes(q.toLowerCase()));
  const cols = [
    { key: 'id', label: 'Ref' },
    { key: 'name', label: 'Medicine' },
    { key: 'category', label: 'Category' },
    { key: 'stock', label: 'Stock' },
    { key: 'reorder', label: 'Reorder level' },
    { key: 'batch', label: 'Batch' },
    { key: 'expiry', label: 'Expiry' },
    { key: 'status', label: 'Status', render: (r) => <Badge tone={r.status === 'OK' ? 'success' : r.status === 'Low stock' ? 'warning' : 'danger'}>{r.status}</Badge> },
  ];
  return (
    <>
      <Card>
        <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
          <div className="search-box" style={{ flex: 1, minWidth: 200 }}>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search medicine" style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: 13 }} />
          </div>
        </div>
        <Table columns={cols} rows={filtered} />
      </Card>
      <div style={{ height: 14 }} />
      <Card>
        <div className="card-title">Prescription queue</div>
        <Table columns={[
          { key: 'id', label: 'Ref' },
          { key: 'patient', label: 'Patient' },
          { key: 'doctor', label: 'Doctor' },
          { key: 'items', label: 'Items', render: (r) => r.items.join(', ') },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={r.status === 'Dispensed' ? 'success' : 'warning'}>{r.status}</Badge> },
        ]} rows={PRESCRIPTION_QUEUE} />
        <div style={{ marginTop: 12 }}><Button size="sm">Dispense selected</Button></div>
      </Card>
    </>
  );
}