import { AuthProvider } from '@/contexts/AuthProvider';
import { AdminLayout } from './AdminLayout';

/** Admin layout with its session provider, loaded as one chunk so public pages never download either. */
export default function AdminShell() {
  return (
    <AuthProvider>
      <AdminLayout />
    </AuthProvider>
  );
}
