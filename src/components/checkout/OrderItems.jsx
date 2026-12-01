
import { useSelector } from "react-redux";

function OrderItems() {
    const { cartItems, cartItemCount } = useSelector(
        (state) => state.cart
    );

    if (!cartItems || cartItems.length === 0) {
        return (
            <div className="rounded-lg border border-slate-200 bg-white p-6">
                <h2 className="text-lg font-semibold text-slate-900">
                    Order Items
                </h2>

                <p className="mt-4 text-sm text-slate-500">
                    Your cart is empty.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-lg border border-slate-200 bg-white p-6">

            <h2 className="text-lg font-semibold text-slate-900">
                Order Items ({cartItemCount})
            </h2>

            <div className="mt-5 divide-y divide-slate-100">

                {cartItems.map((item) => (
                    <div
                        key={item.cartItemId}
                        className="flex gap-4 py-5 first:pt-0 last:pb-0"
                    >
                        <img
                            src={item.image}
                            alt={item.productName}
                            className="h-20 w-20 shrink-0 rounded-md bg-slate-100 object-cover"
                        />

                        <div className="min-w-0 flex-1">

                            <h3 className="font-medium text-slate-900">
                                {item.productName}
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                Quantity: {item.quantity}
                            </p>

                            <p className="mt-2 font-semibold text-slate-900">
                                ₹{Number(item.itemTotal).toFixed(2)}
                            </p>

                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
}

export default OrderItems;
