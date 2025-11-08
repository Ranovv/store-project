import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

export function useUserRole(userId: string | null) {
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;
    supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single()
      .then(({ data }) => setRole(data?.role ?? null));
  }, [userId]);

  return role;
}
