"use client";

import React, { useEffect, useState } from "react";
import { Lead, leadsApi } from "@/lib/api";
import { useToast } from './ToastProvider';

interface Props {
  open: boolean;
  lead: Lead | null;
  onClose: () => void;
  onUpdated: () => void;
  onToast?: (message: string, type?: 'success' | 'error') => void;
}

export default function EditLeadModal({ open, lead, onClose, onUpdated, onToast }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"new" | "contacted" | "qualified" | "lost">("new");
  const [source, setSource] = useState<"website" | "instagram" | "referral">("website");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addToast = (() => {
    try { return useToast(); } catch (e) { return null; }
  })();

  useEffect(() => {
    if (lead) {
      setName(lead.name || "");
      setEmail(lead.email || "");
      setStatus(lead.status || "new");
      setSource(lead.source || "website");
      setError("");
    }
  }, [lead]);

  if (!open || !lead) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    // basic validation
    if (!name.trim() || !email.trim()) {
      setError('Name and email are required');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email');
      return;
    }

    try {
      setLoading(true);
      await leadsApi.update(lead._id, { name: name.trim(), email: email.trim(), status, source });
      onUpdated();
      if (onToast) onToast('Lead updated successfully', 'success');
      if (addToast) addToast('Lead updated successfully', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to update lead";
      setError(msg);
      if (onToast) onToast(msg, 'error');
      if (addToast) addToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Edit Lead</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value as any)}>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
              <option value="lost">Lost</option>
            </select>
          </div>

          <div className="form-group">
            <label>Source</label>
            <select value={source} onChange={(e) => setSource(e.target.value as any)}>
              <option value="website">Website</option>
              <option value="instagram">Instagram</option>
              <option value="referral">Referral</option>
            </select>
          </div>

          {error && <div className="error">{error}</div>}

          <div className="modal-actions">
            <button type="button" onClick={onClose} disabled={loading} className="btn-sm">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .modal-backdrop {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0,0,0,0.4);
          z-index: 1000;
        }
        .modal {
          background: white;
          padding: 20px;
          border-radius: 8px;
          width: 480px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.2);
        }
        .form-group { margin-bottom: 12px; }
        input, select { width: 100%; padding: 8px; border-radius:4px; border:1px solid #ccc }
        .modal-actions { display:flex; gap:8px; justify-content:flex-end; margin-top:12px }
        .error { color: #b00020; margin-top:8px }
      `}</style>
    </div>
  );
}
