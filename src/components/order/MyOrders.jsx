
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { fetchUserOrders } from "../../redux/features/order/orderThunks";

function MyOrders() {
    const dispatch = useDispatch();

    const { orders, loading, error } = useSelector(
        (state) => state.order
    );

    useEffect(() => {
        dispatch(fetchUserOrders());
    }, [dispatch]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <p className="text-sm text-slate-500">
                    Loading your orders...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-slate-50 px-4 py-16 text-center">
                <p className="text-red-600">{error}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">

                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-slate-900">
                        My Orders
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        View and track all your orders.
                    </p>
                </div>

                {!orders || orders.length === 0 ? (
                    <div className="rounded-lg border border-slate-200 bg-white p-10 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                            <span className="text-2xl">📦</span>
                        </div>

                        <h2 className="mt-5 text-lg font-semibold text-slate-900">
                            No orders yet
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            You haven't placed any orders yet.
                        </p>

                        <Link
                            to="/products"
                            className="mt-6 inline-block rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                        >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {orders.map((order) => (
                            <div
                                key={order.orderId}
                                className="rounded-lg border border-slate-200 bg-white p-6"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Order ID
                                        </p>

                                        <p className="mt-1 font-semibold text-slate-900">
                                            #{order.orderId}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Order Date
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-slate-900">
                                            {order.orderDate
                                                ? new Date(order.orderDate).toLocaleDateString("en-IN")
                                                : "N/A"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Total Amount
                                        </p>

                                        <p className="mt-1 font-semibold text-slate-900">
                                            ₹{Number(order.totalAmount || 0).toFixed(2)}
                                        </p>
                                    </div>

                                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                                        {order.orderStatus}
                                    </span>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                                    <p className="text-sm text-slate-600">
                                        Payment: {order.payment?.paymentMethod || "N/A"}
                                    </p>

                                    <Link
                                        to={`/order-success/${order.orderId}`}
                                        className="text-sm font-semibold text-slate-900 underline underline-offset-4 hover:text-slate-600"
                                    >
                                        View Order
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}

export default MyOrders;
