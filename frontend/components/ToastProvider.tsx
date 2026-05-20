"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';

type ToastType = 'success' | 'error';
type Toast = { id: string; message: string; type: ToastType };

const ToastContext = createContext<{ addToast: (message: string, type?: ToastType) => void } | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const addToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = Math.random().toString(36).slice(2, 9);
    const toast: Toast = { id, message, type };
    setToasts((t) => [toast, ...t]);
    window.setTimeout(() => removeToast(id), 3000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 1200 }}>
        {toasts.map((t) => (
          <div key={t.id} style={{
            marginBottom: 8,
            padding: '10px 14px',
            borderRadius: 8,
            color: '#fff',
            background: t.type === 'success' ? '#16a34a' : '#dc2626',
            boxShadow: '0 6px 18px rgba(0,0,0,0.1)'
          }}>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx.addToast;
}
