
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchUserOrders } from "../../redux/features/order/orderThunks";

function OrderSuccess() {
    const { orderId } = useParams();
    const dispatch = useDispatch();

    const { orders, loading, error } = useSelector(
        (state) => state.order
    );

    useEffect(() => {
        dispatch(fetchUserOrders());
    }, [dispatch]);

    const currentOrder = orders.find(
        (item) => String(item.orderId) === String(orderId)
    );

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <p className="text-sm text-slate-500">
                    Loading order details...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="text-center">
                    <p className="text-red-600">{error}</p>
                    <Link to="/" className="mt-4 inline-block text-sm font-medium text-slate-900 underline">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    if (!currentOrder) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="text-center">
                    <h2 className="text-xl font-semibold text-slate-900">
                        Order not found
                    </h2>
                    <Link to="/" className="mt-4 inline-block text-sm font-medium text-slate-900 underline">
                        Continue Shopping
                    </Link>
                </div>
                <h1>hello</h1>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-16">
            <div className="mx-auto max-w-xl rounded-lg border border-slate-200 bg-white p-8 text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <svg
                        className="h-8 w-8 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                </div>

                <h1 className="mt-6 text-2xl font-bold text-slate-900">
                    Order Placed Successfully!
                </h1>

                <p className="mt-3 text-sm text-slate-500">
                    Thank you for shopping with us.
                </p>

                <div className="mt-6 rounded-md bg-slate-50 p-4 text-left">
                    <p className="text-sm text-slate-500">Order ID</p>
                    <p className="mt-1 font-semibold text-slate-900">
                        #{currentOrder.orderId}
                    </p>

                    <div className="mt-4 flex justify-between text-sm">
                        <span className="text-slate-500">Total Amount</span>
                        <span className="font-semibold text-slate-900">
                            ₹{Number(currentOrder.totalAmount).toFixed(2)}
                        </span>
                    </div>

                    <div className="mt-3 flex justify-between text-sm">
                        <span className="text-slate-500">Payment Method</span>
                        <span className="font-medium text-slate-900">
                            {currentOrder.payment?.paymentMethod || "COD"}
                        </span>
                    </div>

                    <div className="mt-3 flex justify-between text-sm">
                        <span className="text-slate-500">Order Status</span>
                        <span className="font-medium text-green-600">
                            {currentOrder.orderStatus}
                        </span>
                    </div>
                </div>

                <Link
                    to="/"
                    className="mt-8 inline-block w-full rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                    Continue Shopping
                </Link>

            </div>
        </div>
    );
}

export default OrderSuccess;
