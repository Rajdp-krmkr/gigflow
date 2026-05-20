'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/useAuth';
import { leadsApi, Lead } from '@/lib/api';
import NewLeadModal from '@/components/NewLeadModal';
import EditLeadModal from '@/components/EditLeadModal';

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, isAuthenticated, loading: authLoading } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(0);
  const [showNewModal, setShowNewModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [sourceFilter, setSourceFilter] = useState<string>('');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [sort, setSort] = useState<string>('latest');
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  useEffect(() => {
    // wait for auth initialization before redirecting
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, authLoading, router]);

  // Debounce search input to avoid excessive API calls
  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(id);
  }, [search]);

  useEffect(() => {
    loadLeads();
  }, [page, statusFilter, sourceFilter, debouncedSearch, sort]);

  const loadLeads = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await leadsApi.getAll({
        page,
        status: statusFilter || undefined,
        source: sourceFilter || undefined,
        search: debouncedSearch || undefined,
        sort: sort || undefined
      });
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

  if (authLoading) return <div className="loading">Loading...</div>;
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
        {/* Filter chips */}
        <div className="filter-chips">
          {statusFilter && (
            <button className="chip" onClick={() => { setStatusFilter(''); setPage(1); }}>
              Status: {statusFilter} ×
            </button>
          )}
          {sourceFilter && (
            <button className="chip" onClick={() => { setSourceFilter(''); setPage(1); }}>
              Source: {sourceFilter} ×
            </button>
          )}
          {debouncedSearch && (
            <button className="chip" onClick={() => { setSearch(''); setPage(1); }}>
              Search: "{debouncedSearch}" ×
            </button>
          )}
          {(statusFilter || sourceFilter || debouncedSearch || sort !== 'latest') && (
            <button className="chip clear" onClick={() => { setStatusFilter(''); setSourceFilter(''); setSearch(''); setSort('latest'); setPage(1); }}>
              Clear filters
            </button>
          )}
        </div>
      </header>

      <main className="dashboard-main">
        <div className="controls">
          <h2>Your Leads</h2>
          <div className="controls-row">
            <div className="filters">
              <select value={statusFilter} onChange={(e) => { setPage(1); setStatusFilter(e.target.value); }}>
                <option value="">All statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="qualified">Qualified</option>
                <option value="lost">Lost</option>
              </select>

              <select value={sourceFilter} onChange={(e) => { setPage(1); setSourceFilter(e.target.value); }}>
                <option value="">All sources</option>
                <option value="website">Website</option>
                <option value="instagram">Instagram</option>
                <option value="referral">Referral</option>
              </select>

              <select value={sort} onChange={(e) => { setPage(1); setSort(e.target.value); }}>
                <option value="latest">Latest</option>
                <option value="oldest">Oldest</option>
              </select>

              <input
                placeholder="Search name or email"
                value={search}
                onChange={(e) => { setPage(1); setSearch(e.target.value); }}
              />
            </div>

            <div className="actions">
              <button className="btn-primary" onClick={() => setShowNewModal(true)}>
                + New Lead
              </button>
              <button className="btn-secondary" onClick={async () => {
                try {
                  const resp = await (await import('@/lib/api')).leadsApi.export({ status: statusFilter || undefined, source: sourceFilter || undefined, search: debouncedSearch || undefined, sort });
                  const blob = resp.data as Blob;
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'leads.csv';
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  URL.revokeObjectURL(url);
                } catch (err) {
                  const msg = err instanceof Error ? err.message : 'Failed to export CSV';
                  try { const { useToast } = await import('@/components/ToastProvider'); } catch(e){}
                  alert(msg);
                }
              }}>
                Export CSV
              </button>
            </div>
          </div>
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
      <style jsx>{`
        .filter-chips { display:flex; gap:8px; margin-top:8px }
        .chip { background:#f1f3f5; border:1px solid #e6e6e6; padding:6px 10px; border-radius:16px; cursor:pointer }
        .chip.clear { background:transparent; color:#333; border:1px dashed #ccc }
      `}</style>
    </div>
  );
}
