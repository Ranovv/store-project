import { Navigate } from 'react-router-dom';
import { useUserRole } from '../../lib/useUserRole';
import { useSession } from '@supabase/auth-helpers-react';
import type { JSX } from 'react';

export default function KasirRoute({ children }: { children: JSX.Element }) {
  const session = useSession();
  const role = useUserRole(session?.user?.id ?? null);

  if (!session) return <Navigate to="/signin" />;
  if (role !== 'kasir') return <Navigate to="/unauthorized" />;

  return children;
}
