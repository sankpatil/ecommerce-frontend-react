
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { fetchUserAddresses } from "../../redux/features/address/addressThunks";
import { selectedAddress } from "../../redux/features/address/addressSlice";

function AddressSelection() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        addresses,
        loading,
        error,
        selectedAddressId
    } = useSelector((state) => state.address);

    useEffect(() => {
        dispatch(fetchUserAddresses());
    }, [dispatch]);

    if (loading) {
        return <p className="text-sm text-slate-500">Loading addresses...</p>;
    }

    if (error) {
        return (
            <div className="space-y-3">
                <p className="text-sm text-red-600">{error}</p>

                <button
                    type="button"
                    onClick={() => dispatch(fetchUserAddresses())}
                    className="rounded-md bg-slate-900 px-4 py-2 text-sm text-white"
                >
                    Try Again
                </button>
            </div>
        );
    }

    if (addresses.length === 0) {
        return (
            <div className="text-center">
                <h3 className="font-semibold text-slate-900">
                    No Delivery Address Found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                    Please add an address before checkout.
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/address")}
                    className="mt-5 rounded-md bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
                >
                    Add New Address
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-4">

            <h2 className="text-lg font-semibold text-slate-900">
                Select Delivery Address
            </h2>

            {addresses.map((address) => {
                const isSelected =
                    selectedAddressId === address.addressId;

                return (
                    <button
                        key={address.addressId}
                        type="button"
                        onClick={() =>
                            dispatch(selectedAddress(address.addressId))
                        }
                        aria-pressed={isSelected}
                        className={`w-full rounded-lg border p-4 text-left transition ${
                            isSelected
                                ? "border-slate-900 bg-slate-50"
                                : "border-slate-200 hover:border-slate-400"
                        }`}
                    >
                        <div className="flex items-start gap-3">

                            <div className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                isSelected
                                    ? "border-slate-900"
                                    : "border-slate-300"
                            }`}>
                                {isSelected && (
                                    <div className="h-2.5 w-2.5 rounded-full bg-slate-900" />
                                )}
                            </div>

                            <div className="flex-1">

                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <p className="font-semibold text-slate-900">
                                        {address.buildingName}
                                    </p>

                                    {isSelected && (
                                        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs text-white">
                                            Selected
                                        </span>
                                    )}
                                </div>

                                <p className="mt-2 text-sm text-slate-600">
                                    {address.street}, {address.city}
                                </p>

                                <p className="text-sm text-slate-600">
                                    {address.state}, {address.country} - {address.pincode}
                                </p>

                            </div>
                        </div>
                    </button>
                );
            })}

            <button
                type="button"
                onClick={() => navigate("/address")}
                className="w-full rounded-lg border border-dashed border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
                + Add Another Address
            </button>

        </div>
    );
}

export default AddressSelection;
