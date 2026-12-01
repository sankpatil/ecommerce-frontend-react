
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

function AdminProtectedRoute() {

    const { isAuthenticated, authChecked, user } = useSelector(
        (state) => state.auth
    );

    // Check authentication loading
    if (!authChecked) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-gray-600">
                    Checking authentication...
                </p>
            </div>
        );
    }

    // Check login status
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Get user roles
    const roles = Array.isArray(user?.roles) ? user.roles : [];

    // Check Admin authority
    const isAdmin = roles.some(
        (role) => role?.authority === "Role_ADMIN"
    );

  

    // Allow only Admin
    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

export default AdminProtectedRoute;
