import { Navigate, Outlet } from 'react-router-dom';

type Props = { isLoggedIn: boolean; role: string | null; allow: string[] };

export default function ProtectedRoute({ isLoggedIn, role, allow }: Props) {
  if (!isLoggedIn) return <Navigate to="/Login" replace />;
  if (!role || !allow.includes(role)) return <Navigate to="/" replace />;
  return <Outlet />;
}