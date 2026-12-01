
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../api/axiosConfig";

export const fetchAdminDashboard = createAsyncThunk(
    "admin/fetchDashboard",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/admin/dashboard");
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch dashboard data"
            );
        }
    }
);


export const fetchAllAdminOrders = createAsyncThunk(
    "admin/fetchAllOrders",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/order/admin/orders");
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch orders"
            );
        }
    }
);

export const updateAdminOrderStatus = createAsyncThunk(
    "admin/updateOrderStatus",
    async ({ orderId, orderStatus }, { rejectWithValue }) => {
        try {
            const response = await api.put(
                `/order/admin/orders/${orderId}/status`,
                { orderStatus }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to update order status"
            );
        }
    }
);


export const fetchAllSellers = createAsyncThunk(
    "admin/fetchAllSellers",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/admin/sellers");
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch sellers"
            );
        }
    }
);

export const createSeller = createAsyncThunk(
    "admin/createSeller",
    async (sellerData, { rejectWithValue }) => {
        try {
            const response = await api.post("/admin/sellers", sellerData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to create seller"
            );
        }
    }
);
export const fetchAllAdminProducts = createAsyncThunk(
    "admin/fetchAllProducts",
    async ({ page = 0, size = 10 } = {}, { rejectWithValue }) => {
        try {
            const response = await api.get(
                `/public/categories/products?page=${page}&size=${size}`
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch products"
            );
        }
    }
);


export const createAdminProduct = createAsyncThunk(
    "admin/createProduct",
    async ({ categoryId, productData, image }, { rejectWithValue }) => {
        try {
            const formData = new FormData();

            formData.append("product", JSON.stringify(productData));
            formData.append("image", image);

            const response = await api.post(
                `/admin/categories/${categoryId}/product-with-image`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to create product"
            );
        }
    }
);


// Update Product
export const updateAdminProduct = createAsyncThunk(
    "admin/updateProduct",
    async ({ productId, productData }, { rejectWithValue }) => {
        try {
            const response = await api.put(
                `/products/${productId}`,
                productData
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to update product"
            );
        }
    }
);

// Delete Product
export const deleteAdminProduct = createAsyncThunk(
    "admin/deleteProduct",
    async (productId, { rejectWithValue }) => {
        try {
            await api.delete(`/admin/products/${productId}`);

            return productId;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to delete product"
            );
        }
    }
);