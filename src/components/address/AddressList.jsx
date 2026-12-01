
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from "react-toastify";
import { fetchUserAddresses, deleteAddress } from '../../redux/features/address/addressThunks';
import { selectedAddress, setEditingAddress } from '../../redux/features/address/addressSlice';

function AddressList() {

  const dispatch = useDispatch();

  const {
    addresses,
    loading,
    error,
    selectedAddressId,
    editingAddressId,
  } = useSelector((state) => state.address);

  useEffect(() => {
    dispatch(fetchUserAddresses());
  }, [dispatch]);

  return (
    <div className="w-full space-y-5">

      {/* Heading */}
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
          My Addresses
        </h2>

        <p className="mt-1.5 text-sm text-neutral-500">
          Manage your saved delivery addresses.
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <p className="rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-500">
          Loading addresses...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Empty State */}
      {!loading && !error && addresses.length === 0 && (
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <h3 className="text-base font-semibold text-neutral-800">
            No addresses found
          </h3>

          <p className="mt-1 text-sm text-neutral-500">
            Add a new address to continue with your delivery.
          </p>
        </div>
      )}

      {/* Address Cards */}
      {!loading && addresses.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {addresses.map((address) => {

            const isSelected =
              selectedAddressId === address.addressId;

            return (
              <div
                key={address.addressId}
                className={`rounded-xl border p-5 shadow-sm transition-all duration-200 ${isSelected
                  ? "border-neutral-950 bg-neutral-50 ring-1 ring-neutral-950"
                  : "border-neutral-200 bg-white hover:shadow-md"
                  }`}
              >

                <div className="mb-4 flex items-center justify-between border-b border-neutral-100 pb-3">

                  <h3 className="text-base font-semibold text-neutral-950">
                    Address #{address.addressId}
                  </h3>

                  <span className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-600">
                    {isSelected ? "Selected" : "Saved"}
                  </span>

                </div>

                <div className="space-y-2 text-sm">

                  <p className="font-medium text-neutral-900">
                    {address.buildingName}
                  </p>

                  <p className="text-neutral-600">
                    {address.street}
                  </p>

                  <p className="text-neutral-600">
                    {address.city}, {address.state}
                  </p>

                  <p className="text-neutral-600">
                    {address.country} - {address.pincode}
                  </p>

                  <button
                    type="button"
                    disabled={isSelected}
                    onClick={() =>
                      dispatch(selectedAddress(address.addressId))
                    }
                    className={`mt-5 w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${isSelected
                      ? "cursor-not-allowed bg-neutral-200 text-neutral-600"
                      : "bg-neutral-950 text-white hover:bg-neutral-800"
                      }`}
                  >
                    {isSelected ? "Selected Address" : "Select Address"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(setEditingAddress(address.addressId))
                    }
                    className="mt-2 w-full rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-800 transition-colors hover:bg-neutral-100"
                  >
                    Edit Address
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await dispatch(deleteAddress(address.addressId)).unwrap();
                        toast.success("Address deleted successfully!");
                      } catch (error) {
                        toast.error(
                          typeof error === "string"
                            ? error
                            : "Failed to delete address."
                        );
                      }
                    }}
                    className="mt-2 w-full rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
                  >
                    Delete Address
                  </button>
                </div>

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default AddressList;
