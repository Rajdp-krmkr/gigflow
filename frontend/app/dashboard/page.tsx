'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/useAuth';
import { leadsApi, Lead } from '@/lib/api';
import NewLeadModal from '@/components/NewLeadModal';
import EditLeadModal from '@/components/EditLeadModal';

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(0);
  const [showNewModal, setShowNewModal] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    loadLeads();
  }, [page]);

  const loadLeads = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await leadsApi.getAll({ page });
      setLeads(response.data.data);
      setTotal(response.data.pagination.total);
      setPages(response.data.pagination.pages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load leads');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleDelete = async (leadId: string) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await leadsApi.delete(leadId);
      loadLeads();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete lead');
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Smart Leads Dashboard</h1>
        <div className="user-info">
          <span>{user?.name} ({user?.role})</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="controls">
          <h2>Your Leads</h2>
          <button className="btn-primary" onClick={() => setShowNewModal(true)}>
            + New Lead
          </button>
        </div>

        <NewLeadModal
          open={showNewModal}
          onClose={() => setShowNewModal(false)}
          onCreated={() => {
            setShowNewModal(false);
            loadLeads();
          }}
        />

        {error && <div className="error-banner">{error}</div>}

        {loading ? (
          <div className="loading">Loading leads...</div>
        ) : (
          <>
            <div className="leads-table">
              {leads.length === 0 ? (
                <p className="no-data">No leads found</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Source</th>
                      <th>Created</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead._id}>
                        <td>{lead.name}</td>
                        <td>{lead.email}</td>
                        <td>
                          <span className={`status-${lead.status}`}>{lead.status}</span>
                        </td>
                        <td>{lead.source}</td>
                        <td>{new Date(lead.createdAt).toLocaleDateString()}</td>
                        <td>
                          <button className="btn-sm" onClick={() => setEditingLead(lead)}>Edit</button>
                          <button
                            className="btn-sm btn-danger"
                            onClick={() => handleDelete(lead._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <EditLeadModal
              open={!!editingLead}
              lead={editingLead}
              onClose={() => setEditingLead(null)}
              onUpdated={() => {
                setEditingLead(null);
                loadLeads();
              }}
            />

            {pages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </button>
                <span>
                  Page {page} of {pages}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(pages, p + 1))}
                  disabled={page === pages}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
