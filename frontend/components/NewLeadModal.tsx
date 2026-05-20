"use client";

import React, { useState } from "react";
import { leadsApi } from "@/lib/api";
import { useToast } from './ToastProvider';

interface Props {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
  onToast?: (message: string, type?: 'success' | 'error') => void;
}

export default function NewLeadModal({ open, onClose, onCreated, onToast }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [source, setSource] = useState<"website" | "instagram" | "referral">("website");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addToast = (() => {
    try {
      return useToast();
    } catch (e) {
      return null;
    }
  })();

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim()) {
      setError("Name and email are required");
      return;
    }

    // basic email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email');
      return;
    }

    try {
      setLoading(true);
      await leadsApi.create({ name: name.trim(), email: email.trim(), source });
      onCreated();
      if (onToast) onToast('Lead created successfully', 'success');
      if (addToast) addToast('Lead created successfully', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to create lead";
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
        <h3>New Lead</h3>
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
              {loading ? "Creating..." : "Create"}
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
          width: 420px;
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
