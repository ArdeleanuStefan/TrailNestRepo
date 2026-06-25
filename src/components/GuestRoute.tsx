import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { isAdmin, redirectAfterAuth } from '@/lib/auth';
import { useEffect } from 'react';

/** Rute accesibile doar vizitatorilor neautentificați (login, register). */
export function GuestRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (isAuthenticated && user && isAdmin(user)) {
      redirectAfterAuth(user);
    }
  }, [isAuthenticated, user]);

  if (isAuthenticated && user) {
    if (isAdmin(user)) {
      return null;
    }
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
