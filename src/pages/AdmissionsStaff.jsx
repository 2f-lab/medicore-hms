import React, { useState, useEffect } from 'react';
import { Plus, Bed } from 'lucide-react';
import { Button, Card, Field, Input, Select, Table, Modal, Badge, Tabs } from '../components/ui';
import { WARDS, ADMISSIONS, STAFF, DEPARTMENTS } from '../data/mock';
import { formatDate } from '../lib/format';

export default function AdmissionsStaff() {
  const path = window.location.pathname;
  const initial = path.includes('/staff') ? 'Staff' : path.includes('/departments') ? 'Departments' : 'Admissions';
  const [tab, setTab] = useState(initial);
  useEffect(() => { setTab(initial); }, [initial]);
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="page-header">
        <div><h1>{tab}</h1><p>{tab === 'Admissions' ? 'Admissions and bed management' : tab === 'Staff' ? 'Staff profiles' : 'Department management'}</p></div>
        <Button onClick={() => setOpen(true)}><Plus size={14} /> Add</Button>
      </div>
      <Tabs tabs={['Admissions', 'Staff', 'Departments']} active={tab} onChange={setTab} />
      {tab === 'Admissions' && <AdmissionsView />}
      {tab === 'Staff' && <StaffView />}
      {tab === 'Departments' && <DepartmentsView />}
      <Modal open={open} onClose={() => setOpen(false)} title="Add record" width={600}>
        <div className="alert alert-info">Demo form — submission is not persisted.</div>
        <div className="form-grid">
          <Field label="Name"><Input /></Field>
          <Field label="Details"><Input /></Field>
        </div>
        <div className="modal-footer">
          <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => setOpen(false)}>Save</Button>
        </div>
      </Modal>
    </>
  );
}

function AdmissionsView() {
  return (
    <>
      <div className="grid-2">
        <Card>
          <div className="card-title">Ward overview</div>
          <Table columns={[
            { key: 'name', label: 'Ward' },
            { key: 'beds', label: 'Beds' },
            { key: 'occupied', label: 'Occupied' },
            { key: 'reserved', label: 'Reserved' },
            { key: 'maintenance', label: 'Maintenance' },
            { key: 'avail', label: 'Available', render: (r) => r.beds - r.occupied - r.reserved - r.maintenance },
          ]} rows={WARDS} />
        </Card>
        <Card>
          <div className="card-title">Bed map — General Ward</div>
          <div className="bed-grid">
            {Array.from({ length: 20 }).map((_, i) => {
              const status = i < 14 ? 'occupied' : i < 16 ? 'reserved' : i === 16 ? 'maintenance' : 'available';
              return <div key={i} className={`bed ${status}`}>G-{String(i + 1).padStart(2, '0')}</div>;
            })}
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 12, fontSize: 12, color: 'var(--muted)' }}>
            <span><span className="bed available" style={{ display: 'inline-block', width: 12, height: 12, verticalAlign: 'middle' }} /> Available</span>
            <span><span className="bed occupied" style={{ display: 'inline-block', width: 12, height: 12, verticalAlign: 'middle' }} /> Occupied</span>
            <span><span className="bed reserved" style={{ display: 'inline-block', width: 12, height: 12, verticalAlign: 'middle' }} /> Reserved</span>
            <span><span className="bed maintenance" style={{ display: 'inline-block', width: 12, height: 12, verticalAlign: 'middle' }} /> Maintenance</span>
          </div>
        </Card>
      </div>
      <Card>
        <div className="card-title">Admissions</div>
        <Table columns={[
          { key: 'id', label: 'Ref' },
          { key: 'patient', label: 'Patient' },
          { key: 'ward', label: 'Ward' },
          { key: 'bed', label: 'Bed' },
          { key: 'admitted', label: 'Admitted', render: (r) => formatDate(r.admitted) },
          { key: 'doctor', label: 'Doctor' },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={r.status === 'Admitted' ? 'info' : 'success'}>{r.status}</Badge> },
        ]} rows={ADMISSIONS} />
      </Card>
    </>
  );
}

function StaffView() {
  return (
    <Card>
      <Table columns={[
        { key: 'id', label: 'Ref' },
        { key: 'name', label: 'Name' },
        { key: 'department', label: 'Department' },
        { key: 'position', label: 'Position' },
        { key: 'phone', label: 'Phone' },
        { key: 'status', label: 'Status', render: (r) => <Badge tone={r.status === 'Active' ? 'success' : 'neutral'}>{r.status}</Badge> },
      ]} rows={STAFF} />
    </Card>
  );
}

function DepartmentsView() {
  return (
    <Card>
      <Table columns={[
        { key: 'id', label: 'Ref' },
        { key: 'name', label: 'Department' },
        { key: 'head', label: 'Head' },
        { key: 'staff', label: 'Staff' },
        { key: 'status', label: 'Status', render: (r) => <Badge tone="success">{r.status}</Badge> },
      ]} rows={DEPARTMENTS} />
    </Card>
  );
}