import React, { useState } from 'react';
import { X, Search, ChevronLeft, ChevronRight, Plus, AlertTriangle } from 'lucide-react';

export function Button({ children, variant = 'primary', size, onClick, type = 'button', disabled, className = '' }) {
  const cls = `btn btn-${variant}${size === 'sm' ? ' btn-sm' : ''} ${className}`;
  return <button type={type} className={cls} onClick={onClick} disabled={disabled}>{children}</button>;
}

export function Badge({ children, tone = 'neutral' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export function Card({ children, className = '', pad = true }) {
  return <div className={`card ${pad ? 'card-pad' : ''} ${className}`}>{children}</div>;
}

export function StatCard({ label, value, delta, icon }) {
  return (
    <div className="stat-card">
      {icon && <div className="icon">{icon}</div>}
      <div className="label">{label}</div>
      <div className="value">{value}</div>
      {delta && <div className="delta">{delta}</div>}
    </div>
  );
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
    </div>
  );
}

export function Modal({ open, onClose, title, children, footer, width }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" style={width ? { maxWidth: width } : {}} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="btn btn-ghost btn-sm" onClick={onClose}><X size={16} /></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

export function Field({ label, children, hint, error }) {
  return (
    <div className={`field ${error ? 'error' : ''}`}>
      {label && <label>{label}</label>}
      {children}
      {error && <div className="err">{error}</div>}
      {!error && hint && <div className="hint">{hint}</div>}
    </div>
  );
}

export function Input(props) { return <input {...props} />; }
export function Select({ children, ...props }) { return <select {...props}>{children}</select>; }
export function Textarea(props) { return <textarea {...props} />; }

export function SearchBox({ value, onChange, placeholder = 'Search…' }) {
  return (
    <div className="search-box">
      <Search size={15} color="#687789" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}

export function Table({ columns, rows, onRowClick, empty = 'No records found.' }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{columns.map((c) => <th key={c.key}>{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={columns.length}><div className="empty"><h3>Nothing here</h3><p>{empty}</p></div></td></tr>
          )}
          {rows.map((r, i) => (
            <tr key={r.id || i} onClick={onRowClick ? () => onRowClick(r) : undefined} style={onRowClick ? { cursor: 'pointer' } : {}}>
              {columns.map((c) => <td key={c.key}>{c.render ? c.render(r) : r[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Pagination({ page, pageSize, total, onChange }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="pagination">
      <span>{total} records</span>
      <button disabled={page <= 1} onClick={() => onChange(page - 1)}><ChevronLeft size={14} /></button>
      <span>Page {page} of {pages}</span>
      <button disabled={page >= pages} onClick={() => onChange(page + 1)}><ChevronRight size={14} /></button>
    </div>
  );
}

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs">
      {tabs.map((t) => (
        <div key={t} className={`tab ${active === t ? 'active' : ''}`} onClick={() => onChange(t)}>{t}</div>
      ))}
    </div>
  );
}

export function EmptyState({ title, text }) {
  return <div className="empty"><h3>{title}</h3><p>{text}</p></div>;
}

export function DemoBanner() {
  return <div className="demo-banner"><AlertTriangle size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />DEMO ENVIRONMENT — All records and patient information displayed are fictional. This platform is a software demonstration and is not approved for real clinical use.</div>;
}

export function usePagination(items, pageSize = 8) {
  const [page, setPage] = useState(1);
  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, pages);
  const slice = items.slice((safePage - 1) * pageSize, safePage * pageSize);
  return { page: safePage, setPage, total, pages, slice, pageSize };
}