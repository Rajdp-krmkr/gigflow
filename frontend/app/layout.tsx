import type { Metadata } from 'next';
import { AuthProvider } from '@/lib/useAuth';
import './globals.css';

export const metadata: Metadata = {
  title: 'Smart Leads Dashboard',
  description: 'Manage your sales leads efficiently'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
