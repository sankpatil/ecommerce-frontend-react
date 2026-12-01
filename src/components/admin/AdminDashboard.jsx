
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminDashboard } from "../../redux/features/admin/adminThunks";

function AdminDashboard() {
    const dispatch = useDispatch();

    const { dashboard, loading, error } = useSelector(
        (state) => state.admin
    );

    useEffect(() => {
        dispatch(fetchAdminDashboard());
    }, [dispatch]);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }).format(amount ?? 0);
    };

    const stats = [
        {
            title: "Total Products",
            value: dashboard?.totalProducts ?? 0,
            description: "Products available on platform",
        },
        {
            title: "Total Orders",
            value: dashboard?.totalOrders ?? 0,
            description: "Customer orders",
        },
        {
            title: "Total Sales",
            value: formatCurrency(dashboard?.totalSales),
            description: "Sales excluding cancelled orders",
        },
        {
            title: "Collected Revenue",
            value: formatCurrency(dashboard?.collectedRevenue),
            description: "Successful online payments",
        },
    ];

    return (
        <div className="min-h-screen bg-slate-50 p-6">

            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800">
                    Dashboard
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Overview of your ecommerce platform
                </p>
            </div>

            {loading && (
                <p className="text-slate-600">
                    Loading dashboard...
                </p>
            )}

            {error && (
                <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                    {error}
                </div>
            )}

            {!loading && !error && dashboard && (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                    {stats.map((stat) => (
                        <div
                            key={stat.title}
                            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                        >
                            <p className="text-sm font-medium text-slate-500">
                                {stat.title}
                            </p>

                            <h2 className="mt-3 text-2xl font-bold text-slate-800">
                                {stat.value}
                            </h2>

                            <p className="mt-2 text-xs text-slate-400">
                                {stat.description}
                            </p>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default AdminDashboard;
