
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

function AdminLayout() {
    return (
        <div className="flex min-h-screen bg-slate-50">

            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Section */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Header */}
                <AdminHeader />

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default AdminLayout;
