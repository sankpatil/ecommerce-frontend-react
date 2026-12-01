
import { createSlice } from "@reduxjs/toolkit";

import {
    fetchProducts,
    searchProducts,
    fetchCategories,
    fetchProductsByCategory,
    searchProductsByCategory
} from "./productThunks";

const initialState = {
    products: [],
    categories: [],

    // Pagination
    currentPage: 0,
    totalPages: 0,
    totalElements: 0,
    pageSize: 10,

    loading: false,
    categoriesLoading: false,

    error: null,
    categoriesError: null,
};

// Store product data and pagination information
const setProductPage = (state, action) => {
    state.products = action.payload.content;
    state.currentPage = action.payload.currentPage;
    state.totalPages = action.payload.totalPages;
    state.totalElements = action.payload.totalElements;
    state.pageSize = action.payload.pageSize;
};

const productSlice = createSlice({
    name: "product",
    initialState,

    reducers: {},

    extraReducers: (builder) => {
        builder

            // Fetch products
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                setProductPage(state, action);
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
            })

            // Search products
            .addCase(searchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(searchProducts.fulfilled, (state, action) => {
                state.loading = false;
                setProductPage(state, action);
            })
            .addCase(searchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
            })

            // Fetch categories
            .addCase(fetchCategories.pending, (state) => {
                state.categoriesLoading = true;
                state.categoriesError = null;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categoriesLoading = false;
                state.categories = action.payload;
            })
            .addCase(fetchCategories.rejected, (state, action) => {
                state.categoriesLoading = false;
                state.categoriesError =
                    action.payload || "Failed to fetch categories";
            })

            // Fetch products by category
            .addCase(fetchProductsByCategory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
                state.loading = false;
                setProductPage(state, action);
            })
            .addCase(fetchProductsByCategory.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.payload || "Failed to fetch category products";
            })

            // Search products by keyword and category
            .addCase(searchProductsByCategory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(searchProductsByCategory.fulfilled, (state, action) => {
                state.loading = false;
                setProductPage(state, action);
            })
            .addCase(searchProductsByCategory.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.payload || "Failed to search products";
            });
    },
});

export default productSlice.reducer;
