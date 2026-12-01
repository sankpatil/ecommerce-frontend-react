
import AddressSelection from "./AddressSelection";
import OrderItems from "./OrderItems";
import OrderSummary from "../order/OrderSummary";

function Checkout() {
    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl">

                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">
                        Checkout
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Complete your order by confirming your details.
                    </p>
                </div>

                {/* Main Layout */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                    {/* Left Section */}
                    <div className="space-y-6 lg:col-span-2">

                        {/* Delivery Address */}
                        <div className="rounded-lg border border-slate-200 bg-white p-6">
                            <AddressSelection />
                        </div>

                        {/* Order Items */}
                        <OrderItems />

                    </div>

                    {/* Right Section */}
                    <div>
                        <OrderSummary />
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Checkout;
