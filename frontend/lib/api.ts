import apiClient from './apiClient';

export interface Lead {
  _id: string;
  name: string;
  email: string;
  status: 'new' | 'contacted' | 'qualified' | 'lost';
  source: 'website' | 'instagram' | 'referral';
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'sales';
}

export interface AuthResponse {
  success: boolean;
  data: {
    token: string;
    user: User;
  };
}

export interface LeadsResponse {
  success: boolean;
  data: Lead[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// Auth
export const authApi = {
  register: (data: { name: string; email: string; password: string; role?: string }) =>
    apiClient.post<AuthResponse>('/api/auth/register', data),
  login: (data: { email: string; password: string }) =>
    apiClient.post<AuthResponse>('/api/auth/login', data)
};

// Leads
export const leadsApi = {
  getAll: (params?: { page?: number; status?: string; source?: string; search?: string; sort?: string }) =>
    apiClient.get<LeadsResponse>('/api/leads', { params }),
  getById: (id: string) =>
    apiClient.get<{ success: boolean; data: Lead }>(`/api/leads/${id}`),
  create: (data: { name: string; email: string; status?: string; source: string }) =>
    apiClient.post<{ success: boolean; data: Lead }>('/api/leads', data),
  update: (id: string, data: Partial<{ name: string; email: string; status: string; source: string }>) =>
    apiClient.patch<{ success: boolean; data: Lead }>(`/api/leads/${id}`, data),
  delete: (id: string) =>
    apiClient.delete<{ success: boolean; message: string }>(`/api/leads/${id}`)
  ,
  export: (params?: { status?: string; source?: string; search?: string; sort?: string }) =>
    apiClient.get('/api/leads/export', { params, responseType: 'blob' as const })
};
