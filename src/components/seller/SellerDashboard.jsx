
import { Package, ArrowRight, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { logoutUser } from "../../redux/features/auth/authThunks";

function SellerDashboard() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);

    const handleLogout = async () => {
        try {
            await dispatch(logoutUser()).unwrap();

            toast.success("Logged out successfully!");
            navigate("/login");

        } catch (error) {
            toast.error(
                typeof error === "string"
                    ? error
                    : "Logout failed. Please try again."
            );

            console.log("Logout failed:", error);
        }
    };

    return (
        <div className="min-h-full bg-gray-50 p-6 lg:p-8">

            {/* Header */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Dashboard
                    </h1>

                    <p className="text-sm text-gray-500 mt-2">
                        Manage your products and seller account.
                    </p>
                </div>

                {/* Seller Account */}
                <div className="flex items-center gap-4">

                    <div className="text-right">
                        <p className="text-xs text-gray-500">
                            Welcome back
                        </p>

                        <p className="text-sm font-semibold text-gray-900">
                            {user?.username || "Seller"}
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
                    >
                        <LogOut size={16} />
                        Logout
                    </button>

                </div>
            </div>

            {/* Overview */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8">

                <div className="flex items-start gap-4">

                    <div className="w-11 h-11 shrink-0 rounded-lg bg-gray-100 flex items-center justify-center">
                        <Package size={22} className="text-gray-700" />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            My Products
                        </h2>

                        <p className="text-sm text-gray-500 mt-2 max-w-lg leading-6">
                            View and manage your product listings. You can
                            add new products and keep your catalog updated.
                        </p>
                    </div>

                </div>

                <div className="mt-6 pt-5 border-t border-gray-100">
                    <button
                        onClick={() => navigate("/seller/products")}
                        className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
                    >
                        Manage Products
                        <ArrowRight size={16} />
                    </button>
                </div>

            </div>

        </div>
    );
}

export default SellerDashboard;
