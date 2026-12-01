
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute() {
    const { isAuthenticated, authChecked } = useSelector(
        (state) => state.auth
    );

    // Wait until authentication check is completed
    if (!authChecked) {
        return <div>Checking authentication...</div>;
    }

    // Redirect if user is not authenticated
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
