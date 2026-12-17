import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Download } from 'lucide-react';
import { Button, Card, Field, Input, Select, Table, Modal, Badge, Tabs } from '../components/ui';
import { INVOICES, REPORTS } from '../data/mock';
import { KES, formatDate } from '../lib/format';

export default function BillingReports() {
  const { id } = useParams();
  const path = window.location.pathname;
  if (id) return <InvoiceDetail id={id} />;
  const initial = path.includes('/reports') ? 'Reports' : 'Billing';
  return <BillingHome initial={initial} />;
}

function BillingHome({ initial }) {
  const [tab, setTab] = useState(initial);
  useEffect(() => { setTab(initial); }, [initial]);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('All');
  const nav = useNavigate();
  const filtered = INVOICES.filter((i) => status === 'All' || i.status === status);
  return (
    <>
      <div className="page-header">
        <div><h1>{tab}</h1><p>{tab === 'Billing' ? 'Invoices and payments' : 'Hospital analytics'}</p></div>
        {tab === 'Billing' && <Button onClick={() => setOpen(true)}><Plus size={14} /> New invoice</Button>}
      </div>
      <Tabs tabs={['Billing', 'Reports']} active={tab} onChange={setTab} />
      {tab === 'Billing' ? (
        <Card>
          <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
            <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: '9px 12px', border: '1px solid var(--border)', borderRadius: 6 }}>
              {['All','Paid','Partially paid','Pending','Cancelled'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <Table columns={[
            { key: 'id', label: 'Invoice' },
            { key: 'patient', label: 'Patient' },
            { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
            { key: 'total', label: 'Total', render: (r) => KES(r.total) },
            { key: 'paid', label: 'Paid', render: (r) => KES(r.paid) },
            { key: 'status', label: 'Status', render: (r) => <Badge tone={r.status === 'Paid' ? 'success' : r.status === 'Pending' ? 'danger' : r.status === 'Cancelled' ? 'neutral' : 'warning'}>{r.status}</Badge> },
            { key: 'actions', label: 'Actions', render: (r) => <Button size="sm" variant="secondary" onClick={() => nav(`/app/billing/${r.id}`)}>View</Button> },
          ]} rows={filtered} />
        </Card>
      ) : (
        <div className="grid-2">
          <Card>
            <div className="card-title">Patient registrations</div>
            <BarChart data={REPORTS.registrations} color="var(--teal)" />
          </Card>
          <Card>
            <div className="card-title">Appointments</div>
            <BarChart data={REPORTS.appointments} color="var(--blue)" />
          </Card>
          <Card>
            <div className="card-title">Revenue (KES thousands)</div>
            <BarChart data={REPORTS.revenue} color="var(--success)" />
          </Card>
          <Card>
            <div className="card-title">Export</div>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Download demonstration reports as CSV.</p>
            <Button size="sm"><Download size={14} /> Export CSV (demo)</Button>
          </Card>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="New invoice" width={640}>
        <div className="form-grid">
          <Field label="Patient"><Select><option>John Mwangi (PT-1001)</option><option>Mary Akinyi (PT-1002)</option></Select></Field>
          <Field label="Service"><Input placeholder="Consultation fee" /></Field>
          <Field label="Amount (KES)"><Input type="number" /></Field>
          <Field label="Payment status"><Select><option>Pending</option><option>Paid</option><option>Partially paid</option></Select></Field>
        </div>
        <div className="modal-footer">
          <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => setOpen(false)}>Create</Button>
        </div>
      </Modal>
    </>
  );
}

function InvoiceDetail({ id }) {
  const inv = INVOICES.find((i) => i.id === id) || INVOICES[0];
  const nav = useNavigate();
  return (
    <>
      <div className="page-header">
        <div>
          <button className="btn btn-ghost btn-sm" onClick={() => nav('/app/billing')} style={{ marginBottom: 6 }}>← Back</button>
          <h1>Invoice {inv.id}</h1>
          <p>{inv.patient} · {formatDate(inv.date)}</p>
        </div>
        <Button variant="secondary"><Download size={14} /> Print receipt</Button>
      </div>
      <Card>
        <div className="card-title">Line items</div>
        <div className="table-wrap"><table>
          <thead><tr><th>Service</th><th>Amount (KES)</th></tr></thead>
          <tbody>
            {inv.items.map((it, i) => {
              const parts = it.split(' ');
              const amt = parts.pop();
              const name = parts.join(' ');
              return <tr key={i}><td>{name}</td><td>{amt}</td></tr>;
            })}
            <tr><td style={{ fontWeight: 600 }}>Total</td><td style={{ fontWeight: 600 }}>{inv.total.toLocaleString()}</td></tr>
            <tr><td>Paid</td><td>{inv.paid.toLocaleString()}</td></tr>
            <tr><td>Balance</td><td>{(inv.total - inv.paid).toLocaleString()}</td></tr>
          </tbody>
        </table></div>
        <div style={{ marginTop: 12 }}>
          <Badge tone={inv.status === 'Paid' ? 'success' : inv.status === 'Pending' ? 'danger' : 'warning'}>{inv.status}</Badge>
        </div>
      </Card>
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