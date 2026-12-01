
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../api/axiosConfig";

// Fetch all products
export const fetchProducts = createAsyncThunk(
    "product/fetchProducts",
    async ({ page = 0, size = 10 } = {}, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        try {
            const { data } = await api.get(
                "/public/categories/products",
                {
                    params: { page, size }
                }
            );

            return data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                "Failed to fetch products";

            return rejectWithValue(message);
        }
    }
);

// Search products by keyword
export const searchProducts = createAsyncThunk(
    "product/searchProducts",
    async (arg, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        const keyword =
            typeof arg === "string" ? arg : arg?.keyword;

        const page = typeof arg === "object" ? arg?.page ?? 0 : 0;
        const size = typeof arg === "object" ? arg?.size ?? 10 : 10;

        try {
            const { data } = await api.get(
                "/public/products/search",
                {
                    params: { keyword, page, size }
                }
            );

            return data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                "Failed to search products";

            return rejectWithValue(message);
        }
    }
);

// Fetch categories
export const fetchCategories = createAsyncThunk(
    "product/fetchCategories",
    async (_, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        try {
            const { data } = await api.get("/public/categories", {
                params: {
                    page: 0,
                    size: 10
                }
            });

            return data.content;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                "Failed to fetch categories";

            return rejectWithValue(message);
        }
    }
);

// Fetch products by category
export const fetchProductsByCategory = createAsyncThunk(
    "product/fetchProductsByCategory",
    async (arg, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        const categoryId =
            typeof arg === "object" ? arg.categoryId : arg;

        const page = typeof arg === "object" ? arg.page ?? 0 : 0;
        const size = typeof arg === "object" ? arg.size ?? 10 : 10;

        try {
            const { data } = await api.get(
                `/categories/${categoryId}/products`,
                {
                    params: { page, size }
                }
            );

            return data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                "Failed to fetch category products";

            return rejectWithValue(message);
        }
    }
);

// Search products by keyword and category
export const searchProductsByCategory = createAsyncThunk(
    "product/searchProductsByCategory",
    async ({ keyword, categoryId, page = 0, size = 10 }, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        try {
            const { data } = await api.get(
                "/public/products/search/filter",
                {
                    params: {
                        keyword,
                        categoryId,
                        page,
                        size
                    }
                }
            );

            return data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                "Failed to search products by category";

            return rejectWithValue(message);
        }
    }
);
