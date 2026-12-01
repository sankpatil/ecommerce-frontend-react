
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../api/axiosConfig";

// GET: Fetch all categories
export const fetchAdminCategories = createAsyncThunk(
    "category/fetchCategories",
    async ({ page = 0, size = 10 } = {}, { rejectWithValue }) => {
        try {
            const response = await api.get(
                `/public/categories?page=${page}&size=${size}`
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch categories"
            );
        }
    }
);

// POST: Add category
export const createCategory = createAsyncThunk(
    "category/createCategory",
    async (categoryData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/public/categories",
                categoryData
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to create category"
            );
        }
    }
);

// PUT: Update category
export const updateCategory = createAsyncThunk(
    "category/updateCategory",
    async ({ categoryId, categoryData }, { rejectWithValue }) => {
        try {
            const response = await api.put(
                `/admin/categories/${categoryId}`,
                categoryData
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to update category"
            );
        }
    }
);

// DELETE: Delete category
export const deleteCategory = createAsyncThunk(
    "category/deleteCategory",
    async (categoryId, { rejectWithValue }) => {
        try {
            await api.delete(`/admin/categories/${categoryId}`);

            return categoryId;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to delete category"
            );
        }
    }
);
