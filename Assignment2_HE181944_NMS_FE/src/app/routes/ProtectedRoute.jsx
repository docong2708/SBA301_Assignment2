import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles }) => {
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const uppercaseAllowedRoles = allowedRoles.map(r => r.toUpperCase());

  const hasRequiredRole = user.roles?.some((role) => {
    const normalizedRole = role.replace("ROLE_", "").toUpperCase(); 
    return uppercaseAllowedRoles.includes(normalizedRole) || uppercaseAllowedRoles.includes(role.toUpperCase());
  });

  if (!hasRequiredRole) {
    console.warn("Bạn không có quyền truy cập trang này!");
    return <Navigate to="/login" replace />; 
  }

  return <Outlet />;
};

export default ProtectedRoute;