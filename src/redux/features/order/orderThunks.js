
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../api/axiosConfig";
// Place a new order
export const placeOrder = createAsyncThunk(
    "order/placeOrder",
    async ({ addressId, paymentMethod }, { rejectWithValue }) => {
        try {
            const response = await api.post(
                `/order/users/payments/${paymentMethod}`,
                {
                    addressId,
                    pgName: null,
                    pgPaymentId: null,
                    pgStatus: "PENDING",
                    pgResponseMessage: "Cash on Delivery"
                }
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Failed to place order"
            );
        }
    }
);

export const fetchUserOrders = createAsyncThunk(
    "order/fetchUserOrders",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/order/users/orders");

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Failed to fetch orders"
            );
        }
    }
);

export const createRazorpayOrder = createAsyncThunk(
    "order/createRazorpayOrder",
    async ({ addressId }, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/order/users/razorpay/create-order",
                { addressId }
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Failed to create Razorpay order"
            );
        }
    }
);
export const verifyRazorpayPayment = createAsyncThunk(
    "order/verifyRazorpayPayment",
    async (
        {
            razorpayPaymentId,
            razorpayOrderId,
            razorpaySignature
        },
        { rejectWithValue }
    ) => {
        try {
            const response = await api.post(
                "/order/users/razorpay/verify-payment",
                {
                    razorpayPaymentId,
                    razorpayOrderId,
                    razorpaySignature
                }
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Payment verification failed"
            );
        }
    }
);