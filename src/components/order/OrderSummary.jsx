
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  placeOrder,
  createRazorpayOrder,
  verifyRazorpayPayment
} from "../../redux/features/order/orderThunks";

import { useNavigate } from "react-router-dom";
import { resetCartState } from "../../redux/features/cart/cartSlice";
import { toast } from "react-toastify";

async function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
}

function OrderSummary() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isVerifyingPayment, setIsVerifyingPayment] = useState(false);

  const { loading, error } = useSelector((state) => state.order);

  const [validationError, setValidationError] = useState("");
  const [isRazorpayLoading, setIsRazorpayLoading] = useState(false);

  const { totalPrice, cartItems } = useSelector(
    (state) => state.cart
  );

  const { selectedAddressId, addresses } = useSelector(
    (state) => state.address
  );

  const shippingCharge = 0;
  const subtotal = Number(totalPrice) || 0;
  const orderTotal = subtotal + shippingCharge;

  const validateCheckout = () => {
    setValidationError("");

    if (!cartItems || cartItems.length === 0) {
      setValidationError("Your cart is empty.");
      return false;
    }

    const selectedAddressExists = addresses.some(
      (address) => address.addressId === selectedAddressId
    );

    if (!selectedAddressId || !selectedAddressExists) {
      setValidationError("Please select a delivery address.");
      return false;
    }

    return true;
  };

  // Existing COD flow
  const handlePlaceOrder = async () => {
    if (!validateCheckout()) return;

    try {
      const result = await dispatch(
        placeOrder({
          addressId: selectedAddressId,
          paymentMethod: "COD"
        })
      ).unwrap();

      dispatch(resetCartState());

      toast.success("Your order has been placed successfully!");

      navigate(`/order-success/${result.orderId}`);

    } catch (error) {
      setValidationError(
        typeof error === "string"
          ? error
          : "Failed to place order. Please try again."
      );
    }
  };

  // Razorpay flow
  const handleRazorpayPayment = async () => {
    if (!validateCheckout()) return;

    setIsRazorpayLoading(true);

    try {
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        throw new Error("Unable to load Razorpay Checkout.");
      }

      // Create Razorpay Order through Spring Boot
      const razorpayOrder = await dispatch(
        createRazorpayOrder({
          addressId: selectedAddressId
        })
      ).unwrap();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "SP E-Commerce",
        description: "Order Payment",
        order_id: razorpayOrder.razorpayOrderId,

        handler: async function (paymentResponse) {

          setIsVerifyingPayment(true);

          try {
            // Send Razorpay response to Spring Boot
            const result = await dispatch(
              verifyRazorpayPayment({
                razorpayPaymentId:
                  paymentResponse.razorpay_payment_id,

                razorpayOrderId:
                  paymentResponse.razorpay_order_id,

                razorpaySignature:
                  paymentResponse.razorpay_signature
              })
            ).unwrap();

            // Clear Redux cart after backend verification
            dispatch(resetCartState());

            toast.success("Payment successful! Order placed.");

            // Navigate to order success page
            navigate(`/order-success/${result.orderId}`);

          } catch (error) {

            console.error("Payment verification error:", error);

            setValidationError(
              typeof error === "string"
                ? error
                : "Payment received, but order verification failed. Please contact support before retrying."
            );

            toast.error("Unable to verify payment. Please contact support.");

          } finally {
            setIsVerifyingPayment(false);
          }
        },

        modal: {
          ondismiss: function () {
            toast.info("Payment window closed.");
          }
        },

        theme: {
          color: "#0f172a"
        }
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.error("Payment failed:", response.error);

        toast.error(
          response.error.description || "Payment failed."
        );
      });

      razorpay.open();

    } catch (error) {
      setValidationError(
        typeof error === "string"
          ? error
          : error.message || "Unable to start payment."
      );
    } finally {
      setIsRazorpayLoading(false);
    }
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">

      <h2 className="text-lg font-semibold text-slate-900">
        Order Summary
      </h2>

      <div className="mt-6 space-y-4">

        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Subtotal</span>
          <span className="font-medium text-slate-900">
            ₹{subtotal.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Shipping</span>
          <span className="font-medium text-green-600">
            Free
          </span>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <div className="flex justify-between">
            <span className="font-semibold text-slate-900">
              Total
            </span>

            <span className="text-lg font-bold text-slate-900">
              ₹{orderTotal.toFixed(2)}
            </span>
          </div>
        </div>

      </div>

      {validationError && (
        <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-600">
          {validationError}
        </p>
      )}

      {error && (
        <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="mt-6 space-y-3">

        <button
          type="button"
          onClick={handlePlaceOrder}
          disabled={
            loading ||
            isRazorpayLoading ||
            isVerifyingPayment ||
            !cartItems ||
            cartItems.length === 0
          }
          className="w-full rounded-md bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? "Placing Order..." : "Cash on Delivery"}
        </button>

        <button
          type="button"
          onClick={handleRazorpayPayment}
          disabled={
            loading ||
            isRazorpayLoading ||
            isVerifyingPayment ||
            !cartItems ||
            cartItems.length === 0
          }
          className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isVerifyingPayment
            ? "Verifying Payment..."
            : isRazorpayLoading
              ? "Opening Payment..."
              : `Pay ₹${orderTotal.toFixed(2)} Online`}
        </button>

      </div>

    </div>
  );
}

export default OrderSummary;
