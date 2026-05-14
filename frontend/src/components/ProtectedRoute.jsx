import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/index.js';

const ProtectedRoute = ({ requiredRole = null }) => {
  const { isAuthenticated, user } = useAuth();

  // Check if user is authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check if user has required role
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
