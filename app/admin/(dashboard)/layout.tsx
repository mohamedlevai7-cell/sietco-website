'use client';

import { ProtectedRoute } from '@/components/admin/protected-route';
import { AdminNav } from '@/components/admin/admin-nav';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen">
        <AdminNav />
        <main className="flex-1 p-8 bg-muted/30">
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}
