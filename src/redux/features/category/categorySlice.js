
import { createSlice } from "@reduxjs/toolkit";

import {
    fetchAdminCategories,
    createCategory,
    updateCategory,
    deleteCategory
} from "./categoryThunks";

const initialState = {
    categories: [],
    loading: false,
    error: null,

    totalPages: 0,
    totalElements: 0,
    currentPage: 0,
    pageSize: 10
};

const categorySlice = createSlice({
    name: "category",
    initialState,

    reducers: {},

    extraReducers: (builder) => {

        // FETCH CATEGORIES
        builder
            .addCase(fetchAdminCategories.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAdminCategories.fulfilled, (state, action) => {
                state.loading = false;

                state.categories = action.payload.content;
                state.totalPages = action.payload.totalPages;
                state.totalElements = action.payload.totalElements;
                state.currentPage = action.payload.number;
                state.pageSize = action.payload.size;
            })
            .addCase(fetchAdminCategories.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // CREATE CATEGORY
        builder
            .addCase(createCategory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createCategory.fulfilled, (state, action) => {
                state.loading = false;
                state.categories.unshift(action.payload);
                state.totalElements += 1;
            })
            .addCase(createCategory.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // UPDATE CATEGORY
        builder
            .addCase(updateCategory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateCategory.fulfilled, (state, action) => {
                state.loading = false;

                const index = state.categories.findIndex(
                    (category) =>
                        category.categoryId === action.payload.categoryId
                );

                if (index !== -1) {
                    state.categories[index] = action.payload;
                }
            })
            .addCase(updateCategory.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // DELETE CATEGORY
        builder
            .addCase(deleteCategory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteCategory.fulfilled, (state, action) => {
                state.loading = false;

                state.categories = state.categories.filter(
                    (category) => category.categoryId !== action.payload
                );

                state.totalElements -= 1;
            })
            .addCase(deleteCategory.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export default categorySlice.reducer;
