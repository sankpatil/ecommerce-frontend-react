import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../api/axiosConfig";
// Get addresses of logged-in user
export const fetchUserAddresses = createAsyncThunk(
    "address/fetchUserAddresses",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/users/addresses");

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch addresses"
            );
        }
    }
);

// Create a new address
export const createAddress = createAsyncThunk(
    "address/createAddress",
    async (addressData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/addresses",
                addressData
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to create address"
            );
        }
    }
);

// Update an existing address
export const updateAddress = createAsyncThunk(
    "address/updateAddress",
    async ({ addressId, addressData }, { rejectWithValue }) => {
        try {
            const response = await api.put(
                `/addresses/${addressId}`,
                addressData
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to update address"
            );
        }
    }
);

// Delete an address
export const deleteAddress = createAsyncThunk(
    "address/deleteAddress",
    async (addressId, { rejectWithValue }) => {
        try {
            await api.delete(`/addresses/${addressId}`);
            return addressId;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to delete address"
            );
        }
    }
);