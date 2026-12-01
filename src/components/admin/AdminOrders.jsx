
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    fetchAllAdminOrders,
    updateAdminOrderStatus
} from "../../redux/features/admin/adminThunks";

const orderStatuses = [
    "ORDER_PLACED",
    "PENDING",
    "ACCEPTED",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED"
];

function AdminOrders() {
    const dispatch = useDispatch();

    const {
        orders,
        ordersLoading,
        ordersError,
        updatingOrderId,
        updateError
    } = useSelector((state) => state.admin);

    useEffect(() => {
        dispatch(fetchAllAdminOrders());
    }, [dispatch]);

    const handleStatusChange = (orderId, orderStatus) => {
        dispatch(
            updateAdminOrderStatus({
                orderId,
                orderStatus
            })
        );
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        }).format(price);
    };

    if (ordersLoading) {
        return (
            <div className="p-8 text-center text-gray-600">
                Loading orders...
            </div>
        );
    }

    if (ordersError) {
        return (
            <div className="p-8 text-center text-red-600">
                {ordersError}
            </div>
        );
    }

    return (
        <div className="p-6">
            {/* Page Header */}
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-black">
                    Orders Management
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    View and manage all customer orders.
                </p>
            </div>

            {/* Summary */}
            <div className="mb-6 rounded-lg border border-gray-200 bg-white p-5">
                <p className="text-sm text-gray-500">
                    Total Orders
                </p>

                <h3 className="mt-1 text-2xl font-bold text-black">
                    {orders.length}
                </h3>
            </div>

            {updateError && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                    {updateError}
                </div>
            )}

            {/* Orders Table */}
            <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                <table className="w-full min-w-[1100px] text-left text-sm">
                    <thead className="border-b border-gray-200 bg-gray-50 text-gray-600">
                        <tr>
                            <th className="px-5 py-4 font-semibold">
                                Order ID
                            </th>

                            <th className="px-5 py-4 font-semibold">
                                Customer
                            </th>

                            <th className="px-5 py-4 font-semibold">
                                Products
                            </th>

                            <th className="px-5 py-4 font-semibold">
                                Date
                            </th>

                            <th className="px-5 py-4 font-semibold">
                                Amount
                            </th>

                            <th className="px-5 py-4 font-semibold">
                                Payment
                            </th>

                            <th className="px-5 py-4 font-semibold">
                                Status
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {orders.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="7"
                                    className="px-5 py-10 text-center text-gray-500"
                                >
                                    No orders found.
                                </td>
                            </tr>
                        ) : (
                            orders.map((order) => (
                                <tr
                                    key={order.orderId}
                                    className="transition hover:bg-gray-50"
                                >
                                    <td className="px-5 py-4 font-semibold text-black">
                                        #{order.orderId}
                                    </td>

                                    <td className="px-5 py-4 text-gray-700">
                                        {order.email}
                                    </td>

                                    <td className="px-5 py-4 text-gray-700">
                                        {order.orderItems?.map((item) => (
                                            <div key={item.orderItemId}>
                                                {item.product?.productName}
                                                {" × "}
                                                {item.quantity}
                                            </div>
                                        ))}
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {formatDate(order.orderDate)}
                                    </td>

                                    <td className="px-5 py-4 font-semibold text-black">
                                        {formatPrice(order.totalAmount)}
                                    </td>

                                    <td className="px-5 py-4">
                                        <p className="font-medium text-black">
                                            {order.payment?.paymentMethod || "N/A"}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            {order.payment?.pgStatus || "N/A"}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4">
                                        <select
                                            value={order.orderStatus}
                                            disabled={
                                                updatingOrderId === order.orderId
                                            }
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    order.orderId,
                                                    e.target.value
                                                )
                                            }
                                            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-black disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {orderStatuses.map((status) => (
                                                <option
                                                    key={status}
                                                    value={status}
                                                >
                                                    {status.replaceAll("_", " ")}
                                                </option>
                                            ))}
                                        </select>

                                        {updatingOrderId === order.orderId && (
                                            <p className="mt-1 text-xs text-gray-500">
                                                Updating...
                                            </p>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default AdminOrders;
