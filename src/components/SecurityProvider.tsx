/**
 * Security Provider Component
 * Implements global security measures for the application
 */
import { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const SecurityProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    // Security: Monitor auth state
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event) => {
      if (event === 'SIGNED_OUT') {
        sessionStorage.clear();
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return <>{children}</>;
};
