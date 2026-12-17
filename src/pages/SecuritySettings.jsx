import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle } from 'lucide-react';
import { Button, Card, Field, Input, Select, Textarea, Table, Modal, Badge, Tabs } from '../components/ui';
import { AUDIT_LOGS, LOGIN_HISTORY, PERMISSIONS } from '../data/mock';
import { formatDateTime } from '../lib/format';

export default function SecuritySettings() {
  const path = window.location.pathname;
  const initial = path.includes('/settings') ? 'Settings' : 'Audit logs';
  const [tab, setTab] = useState(initial);
  useEffect(() => { setTab(initial); }, [initial]);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [q, setQ] = useState('');

  const filtered = AUDIT_LOGS.filter((e) => !q || `${e.user} ${e.action} ${e.resource}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <div className="page-header">
        <div><h1>{tab === 'Settings' ? 'Settings' : 'Security & Audit'}</h1><p>Access, audit and configuration</p></div>
        {tab !== 'Settings' && <Button variant="danger" onClick={() => setEmergencyOpen(true)}>Emergency access</Button>}
      </div>
      <Tabs tabs={['Audit logs', 'Login history', 'Permissions', 'Settings']} active={tab} onChange={setTab} />

      {tab === 'Audit logs' && (
        <Card>
          <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
            <div className="search-box" style={{ flex: 1, minWidth: 200 }}>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search user, action, resource" style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: 13 }} />
            </div>
          </div>
          <Table columns={[
            { key: 'id', label: 'Event ID' },
            { key: 'user', label: 'User' },
            { key: 'action', label: 'Action' },
            { key: 'resource', label: 'Resource' },
            { key: 'time', label: 'Timestamp' },
            { key: 'outcome', label: 'Outcome', render: (r) => <Badge tone={r.outcome.startsWith('Success') ? 'success' : 'danger'}>{r.outcome}</Badge> },
            { key: 'source', label: 'Source' },
          ]} rows={filtered} />
        </Card>
      )}

      {tab === 'Login history' && (
        <Card>
          <Table columns={[
            { key: 'user', label: 'User' },
            { key: 'time', label: 'Time' },
            { key: 'outcome', label: 'Outcome', render: (r) => <Badge tone={r.outcome === 'Success' ? 'success' : 'danger'}>{r.outcome}</Badge> },
            { key: 'mfa', label: 'MFA' },
            { key: 'source', label: 'Source' },
          ]} rows={LOGIN_HISTORY} />
        </Card>
      )}

      {tab === 'Permissions' && (
        <Card>
          <Table columns={[
            { key: 'role', label: 'Role' },
            { key: 'users', label: 'Users' },
            { key: 'perms', label: 'Permissions' },
          ]} rows={PERMISSIONS} />
        </Card>
      )}

      {tab === 'Settings' && (
        <Card>
          <div className="form-grid">
            <Field label="Organisation name"><Input defaultValue="MediCore General Hospital" /></Field>
            <Field label="Session timeout (minutes)"><Input type="number" defaultValue={30} /></Field>
            <Field label="Password minimum length"><Input type="number" defaultValue={12} /></Field>
            <Field label="MFA requirement"><Select><option>Required for all staff</option><option>Required for admins only</option><option>Optional</option></Select></Field>
            <Field label="Audit log retention (days)"><Input type="number" defaultValue={365} /></Field>
            <Field label="Account lockout after failed attempts"><Input type="number" defaultValue={5} /></Field>
          </div>
          <div style={{ marginTop: 12 }}><Button>Save settings</Button></div>
          <div className="alert alert-warning" style={{ marginTop: 16, fontSize: 12 }}>Settings here are demonstration controls. They do not enforce real security on their own.</div>
        </Card>
      )}

      <Modal open={emergencyOpen} onClose={() => setEmergencyOpen(false)} title="Emergency access" width={520}>
        <div className="alert alert-danger">Emergency access is heavily audited. Provide a justification.</div>
        <Field label="Justification"><Textarea placeholder="Reason for emergency access…" /></Field>
        <Field label="Patient reference"><Input placeholder="PT-…" /></Field>
        <div className="modal-footer">
          <Button variant="secondary" onClick={() => setEmergencyOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={() => setEmergencyOpen(false)}>Grant emergency access</Button>
        </div>
      </Modal>
    </>
  );
}