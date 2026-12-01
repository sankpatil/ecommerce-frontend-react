
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchCart,
  updateCartItem,
  removeCartItem,
  clearCart
} from "../redux/features/cart/cartThunks";
import { useNavigate } from "react-router-dom";


function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    cartItems,
    totalPrice,
    cartItemCount,
    loading,
    error
  } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  // Update Quantity
  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity < 1) return;

    dispatch(
      updateCartItem({
        cartItemId: item.cartItemId,
        quantity: newQuantity
      })
    );
  };

  // Remove Product
  const handleRemove = (cartItemId) => {
    dispatch(removeCartItem(cartItemId));
  };

  // Clear Entire Cart
  const handleClearCart = () => {
    dispatch(clearCart());
  };

  // Loading State
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-800"></div>
          <p className="text-sm font-medium text-slate-600">
            Loading your cart...
          </p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
          <p className="font-medium text-red-700">{error}</p>

          <button
            onClick={() => dispatch(fetchCart())}
            className="mt-4 rounded-md bg-slate-900 px-5 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">

          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
            <svg
              className="h-10 w-10 text-slate-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M3 3h2l2.4 12.2a2 2 0 002 1.6h8.8a2 2 0 002-1.6L22 7H6"
              />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            You haven't added any products to your cart yet.
          </p>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Page Header */}

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Shopping Cart
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Review your products before checkout.
            </p>
          </div>

          <button
            onClick={handleClearCart}
            className="self-start rounded-md border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 sm:self-auto"
          >
            Clear Cart
          </button>

        </div>

        {/* Main Layout */}

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

          {/* Cart Products */}

          <div className="space-y-5 lg:col-span-2">

            <div className="rounded-lg border border-slate-200 bg-white px-5 py-4">
              <h2 className="font-semibold text-slate-900">
                Cart Items ({cartItemCount})
              </h2>
            </div>

            {cartItems.map((item) => (

              <div
                key={item.cartItemId}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              >

                <div className="flex flex-col gap-5 sm:flex-row">

                  {/* Product Image */}

                  <div className="flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-md bg-slate-100 sm:w-32">

                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-sm text-slate-400">
                        No Image
                      </span>
                    )}

                  </div>

                  {/* Product Details */}

                  <div className="flex flex-1 flex-col justify-between">

                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {item.productName}
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        Price: ${item.productPrice}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                      {/* Quantity Controls */}

                      <div className="flex items-center rounded-md border border-slate-200">

                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item,
                              item.quantity - 1
                            )
                          }
                          disabled={item.quantity <= 1}
                          className="flex h-9 w-9 items-center justify-center text-lg text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>

                        <span className="min-w-10 text-center text-sm font-semibold text-slate-900">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item,
                              item.quantity + 1
                            )
                          }
                          className="flex h-9 w-9 items-center justify-center text-lg text-slate-600 transition hover:bg-slate-100"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>

                      </div>

                      {/* Item Total */}

                      <p className="text-lg font-bold text-slate-900">
                        ${item.itemTotal}
                      </p>

                      {/* Remove Button */}

                      <button
                        onClick={() =>
                          handleRemove(item.cartItemId)
                        }
                        className="text-sm font-medium text-red-600 transition hover:text-red-800"
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {/* Order Summary */}

          <div className="lg:sticky lg:top-6">

            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">

              <h2 className="border-b border-slate-200 pb-5 text-xl font-bold text-slate-900">
                Order Summary
              </h2>

              <div className="space-y-5 py-5">

                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">
                    Total Items
                  </span>

                  <span className="font-medium text-slate-900">
                    {cartItemCount}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">
                    Subtotal
                  </span>

                  <span className="font-medium text-slate-900">
                    ${totalPrice}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">
                    Shipping
                  </span>

                  <span className="font-medium text-emerald-600">
                    Free
                  </span>
                </div>

              </div>

              {/* Total */}

              <div className="border-t border-slate-200 pt-5">

                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-slate-900">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-slate-900">
                    ${totalPrice}
                  </span>
                </div>

              </div>

              {/* Checkout Button */}

              <button
                onClick={() => navigate("/checkout")}
                className="mt-7 w-full rounded-md bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Proceed to Checkout
              </button>

              <p className="mt-4 text-center text-xs text-slate-500">
                Shipping charges are currently free.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Cart;
