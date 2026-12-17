import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, DEMO_ACCOUNTS } from '../lib/auth';
import { Button, Field, Input } from '../components/ui';

export function Login() {
  const { signIn } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState(DEMO_ACCOUNTS[0].email);
  const [password, setPassword] = useState('demo-password (not real)');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [err, setErr] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const acct = DEMO_ACCOUNTS.find((a) => a.email === email);
    if (!acct) { setErr('Account not found (demo).'); return; }
    signIn(acct);
    nav('/app');
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo"><div className="pub-logo-mark" style={{ background: 'var(--navy)' }}>M</div> MediCore</div>
        <h1>Sign in</h1>
        <p className="sub">Demo role selector — choose any account below.</p>
        <form onSubmit={submit}>
          <Field label="Email"><Input value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          <Field label="Password">
            <div style={{ display: 'flex', gap: 6 }}>
              <Input type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} style={{ flex: 1 }} />
              <Button variant="secondary" size="sm" onClick={() => setShow((v) => !v)}>{show ? 'Hide' : 'Show'}</Button>
            </div>
          </Field>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, fontSize: 13 }}>
            <label style={{ display: 'flex', gap: 6, alignItems: 'center' }}><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
            <Link to="/forgot-password">Forgot password?</Link>
          </div>
          {err && <div className="alert alert-danger">{err}</div>}
          <Button type="submit" style={{ width: '100%' }}>Sign in</Button>
        </form>
        <div style={{ marginTop: 18, fontSize: 12, color: 'var(--muted)' }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Demo accounts</div>
          {DEMO_ACCOUNTS.map((a) => (
            <div key={a.id} onClick={() => setEmail(a.email)} style={{ padding: '4px 0', cursor: 'pointer' }}>
              {a.name} — {a.role} ({a.email})
            </div>
          ))}
        </div>
        <div className="alert alert-info" style={{ marginTop: 16, fontSize: 12 }}>Security notice: this is a demonstration. No real authentication or patient data is involved.</div>
      </div>
    </div>
  );
}

export function ForgotPassword() {
  const [sent, setSent] = useState(false);
  return (
    <AuthShell title="Forgot password" sub="Enter your email to receive a reset link (demo).">
      {sent ? <div className="alert alert-success">If the account exists, a reset link has been sent (demo).</div> : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <Field label="Email"><Input type="email" required /></Field>
          <Button type="submit" style={{ width: '100%' }}>Send reset link</Button>
        </form>
      )}
      <div style={{ marginTop: 12, fontSize: 13 }}><Link to="/login">Back to sign in</Link></div>
    </AuthShell>
  );
}

export function ResetPassword() {
  return (
    <AuthShell title="Reset password" sub="Choose a new password (demo).">
      <form onSubmit={(e) => { e.preventDefault(); alert('Password reset (demo).'); }}>
        <Field label="New password"><Input type="password" required /></Field>
        <Field label="Confirm password"><Input type="password" required /></Field>
        <Button type="submit" style={{ width: '100%' }}>Reset password</Button>
      </form>
    </AuthShell>
  );
}

export function Mfa() {
  const [code, setCode] = useState('');
  const nav = useNavigate();
  return (
    <AuthShell title="MFA verification" sub="Enter the 6-digit code (demo: any 6 digits).">
      <form onSubmit={(e) => { e.preventDefault(); if (code.length === 6) nav('/app'); }}>
        <Field label="Verification code"><Input value={code} onChange={(e) => setCode(e.target.value)} maxLength={6} /></Field>
        <Button type="submit" style={{ width: '100%' }}>Verify</Button>
      </form>
    </AuthShell>
  );
}

export function SessionExpired() {
  return (
    <AuthShell title="Session expired" sub="Your session has ended. Please sign in again.">
      <Link to="/login" className="btn btn-primary" style={{ width: '100%', display: 'inline-flex' }}>Sign in again</Link>
    </AuthShell>
  );
}

export function AccessDenied() {
  return (
    <AuthShell title="Access denied" sub="You do not have permission to view this page.">
      <Link to="/app" className="btn btn-secondary" style={{ width: '100%', display: 'inline-flex' }}>Back to overview</Link>
    </AuthShell>
  );
}

function AuthShell({ title, sub, children }) {
  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo"><div className="pub-logo-mark" style={{ background: 'var(--navy)' }}>M</div> MediCore</div>
        <h1>{title}</h1>
        <p className="sub">{sub}</p>
        {children}
      </div>
    </div>
  );
}