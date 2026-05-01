import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoute({ user }: { user: any }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
