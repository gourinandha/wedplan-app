import { Navigate } from 'react-router-dom';

function ProtectedRoute({ allowedRoles, children }) {
  const user = localStorage.getItem('wedplan-user');
  const role = localStorage.getItem('wedplan-role') || 'Couple';

  const homeByRole = {
    Couple: '/dashboard',
    Vendor: '/vendor-dashboard',
    Admin: '/admin-dashboard'
  };

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={homeByRole[role] || '/'} replace />;
  }

  return children;
}

export default ProtectedRoute;