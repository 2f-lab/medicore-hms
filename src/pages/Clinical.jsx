import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Stethoscope } from 'lucide-react';
import { Button, Card, Field, Input, Select, Textarea, Table, Modal, Badge, Tabs } from '../components/ui';
import { CONSULTATIONS, MEDICAL_RECORDS, PATIENTS } from '../data/mock';
import { formatDate } from '../lib/format';

export default function Clinical() {
  const { id } = useParams();
  const path = window.location.pathname;
  if (id || path.includes('/consultations/')) return <ConsultationWorkspace />;
  // tab based on path
  const initial = path.includes('/records') ? 'Records' : 'Consultations';
  return <ClinicalHome initial={initial} />;
}

function ClinicalHome({ initial }) {
  const nav = useNavigate();
  const [tab, setTab] = useState(initial);
  useEffect(() => { setTab(initial); }, [initial]);
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="page-header">
        <div><h1>{tab === 'Records' ? 'Medical Records' : 'Consultations'}</h1><p>Clinical workspace</p></div>
        {tab === 'Consultations' && <Button onClick={() => setOpen(true)}><Plus size={14} /> New consultation</Button>}
      </div>
      <Tabs tabs={['Consultations', 'Records']} active={tab} onChange={setTab} />
      {tab === 'Consultations' ? (
        <Card>
          <Table columns={[
            { key: 'id', label: 'Ref' },
            { key: 'patient', label: 'Patient' },
            { key: 'doctor', label: 'Clinician' },
            { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
            { key: 'diagnosis', label: 'Diagnosis' },
          ]} rows={CONSULTATIONS} onRowClick={(r) => nav(`/app/consultations/${r.id}`)} />
        </Card>
      ) : (
        <Card>
          <Table columns={[
            { key: 'id', label: 'Ref' },
            { key: 'patient', label: 'Patient' },
            { key: 'type', label: 'Type' },
            { key: 'detail', label: 'Detail' },
            { key: 'clinician', label: 'Clinician' },
          ]} rows={MEDICAL_RECORDS} />
        </Card>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="New consultation" width={640}>
        <div className="form-grid">
          <Field label="Patient"><Select>{PATIENTS.slice(0,6).map((p) => <option key={p.id}>{p.name}</option>)}</Select></Field>
          <Field label="Clinician"><Select><option>Dr. Amina Otieno</option><option>Dr. Brian Omondi</option></Select></Field>
          <Field label="Presenting complaint"><Textarea /></Field>
          <Field label="Diagnosis"><Input /></Field>
          <Field label="Treatment plan"><Textarea /></Field>
          <Field label="Follow-up"><Input placeholder="Review in 5 days" /></Field>
        </div>
        <div className="modal-footer">
          <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => setOpen(false)}>Save</Button>
        </div>
      </Modal>
    </>
  );
}

function ConsultationWorkspace() {
  const { id } = useParams();
  const c = CONSULTATIONS.find((x) => x.id === id) || CONSULTATIONS[0];
  const nav = useNavigate();
  const p = PATIENTS.find((x) => x.id === c.patientId);
  return (
    <>
      <div className="page-header">
        <div>
          <button className="btn btn-ghost btn-sm" onClick={() => nav('/app/consultations')} style={{ marginBottom: 6 }}>← Back</button>
          <h1>Consultation workspace</h1>
          <p>{c.patient} · {c.id}</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary">Save draft</Button>
          <Button>Finalise</Button>
        </div>
      </div>
      <div className="grid-2">
        <Card>
          <div className="card-title">Patient overview</div>
          <Info label="Name" value={c.patient} />
          <Info label="DOB / Gender" value={`${p?.dob} · ${p?.gender}`} />
          <Info label="Allergies" value={p?.allergies} />
          <Info label="Blood group" value={p?.bloodGroup} />
          <Info label="Presenting complaint" value={c.complaint} />
        </Card>
        <Card>
          <div className="card-title">Vital signs</div>
          {Object.entries(c.vitals).map(([k, v]) => <Info key={k} label={k} value={v} />)}
        </Card>
      </div>
      <Card>
        <div className="card-title">Clinical notes</div>
        <div className="form-grid">
          <Field label="Diagnosis"><Input defaultValue={c.diagnosis} /></Field>
          <Field label="Treatment plan"><Textarea defaultValue={c.plan} /></Field>
          <Field label="Clinical notes"><Textarea defaultValue={c.notes} /></Field>
          <Field label="Follow-up instructions"><Input defaultValue="Review in 5 days" /></Field>
        </div>
        <div style={{ marginTop: 12 }}>
          <div className="card-title">Prescription</div>
          <Field label="Medicines"><Textarea placeholder="Paracetamol 500mg, 1 tab 3x daily x 5 days" /></Field>
          <Button variant="secondary" size="sm">Add prescription</Button>
        </div>
      </Card>
    </>
  );
}

function Info({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
      <span style={{ color: 'var(--muted)', textTransform: 'capitalize' }}>{label}</span>
      <span style={{ fontWeight: 500, textAlign: 'right', maxWidth: '60%' }}>{value}</span>
    </div>
  );
}