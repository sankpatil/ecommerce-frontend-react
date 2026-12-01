import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../api/axiosConfig";

// Fetch Seller's Own Products
export const fetchSellerProducts = createAsyncThunk(
    "seller/fetchProducts",
    async ({ page = 0, size = 10 } = {}, { rejectWithValue }) => {
        try {
            const response = await api.get(
                `/seller/products?page=${page}&size=${size}`
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch seller products"
            );
        }
    }
);

// Update Seller Product
export const updateSellerProduct = createAsyncThunk(
    "seller/updateProduct",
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

// Delete Seller Product
export const deleteSellerProduct = createAsyncThunk(
    "seller/deleteProduct",
    async (productId, { rejectWithValue }) => {
        try {
            await api.delete(`/seller/products/${productId}`);

            return productId;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to delete product"
            );
        }
    }
);

export const createSellerProduct = createAsyncThunk(
    "seller/createProduct",
    async ({ categoryId, productData, image }, { rejectWithValue }) => {
        try {
            const formData = new FormData();

            const productBlob = new Blob(
                [JSON.stringify(productData)],
                { type: "application/json" }
            );

            formData.append("product", productBlob);
            formData.append("image", image);

            const response = await api.post(
                `/seller/categories/${categoryId}/product-with-image`,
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
                "Failed to create seller product"
            );
        }
    }
);