import { createSlice } from "@reduxjs/toolkit";

import {
  fetchSellerProducts,
  updateSellerProduct,
  deleteSellerProduct,
  createSellerProduct,
} from "./sellerThunks";

const initialState = {
  sellerProducts: [],

  productsLoading: false,
  productsError: null,

  productPagination: {
    totalPages: 0,
    totalElements: 0,
    currentPage: 0,
    pageSize: 10
  },

  updateProductLoading: false,
  updateProductError: null,

  deleteProductLoading: false,
  deleteProductError: null,

  // Create Seller Product
  createProductLoading: false,
  createProductError: null,
  createdProduct: null,
};

const sellerSlice = createSlice({
  name: "seller",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Fetch Seller Products
      .addCase(fetchSellerProducts.pending, (state) => {
        state.productsLoading = true;
        state.productsError = null;
      })

      .addCase(fetchSellerProducts.fulfilled, (state, action) => {
        state.productsLoading = false;

        state.sellerProducts = action.payload.content;

        state.productPagination = {
          totalPages: action.payload.totalPages,
          totalElements: action.payload.totalElements,
          currentPage: action.payload.currentPage,
          pageSize: action.payload.pageSize
        };
      })

      .addCase(fetchSellerProducts.rejected, (state, action) => {
        state.productsLoading = false;
        state.productsError = action.payload;
      })

      // Update Seller Product
      .addCase(updateSellerProduct.pending, (state) => {
        state.updateProductLoading = true;
        state.updateProductError = null;
      })

      .addCase(updateSellerProduct.fulfilled, (state, action) => {
        state.updateProductLoading = false;

        const updatedProduct = action.payload;

        state.sellerProducts = state.sellerProducts.map(
          (product) =>
            product.productId === updatedProduct.productId
              ? updatedProduct
              : product
        );
      })

      .addCase(updateSellerProduct.rejected, (state, action) => {
        state.updateProductLoading = false;
        state.updateProductError = action.payload;
      })

      // Delete Seller Product
      .addCase(deleteSellerProduct.pending, (state) => {
        state.deleteProductLoading = true;
        state.deleteProductError = null;
      })

      .addCase(deleteSellerProduct.fulfilled, (state, action) => {
        state.deleteProductLoading = false;

        state.sellerProducts = state.sellerProducts.filter(
          (product) => product.productId !== action.payload
        );

        state.productPagination.totalElements = Math.max(
          0,
          state.productPagination.totalElements - 1
        );
      })

      .addCase(deleteSellerProduct.rejected, (state, action) => {
        state.deleteProductLoading = false;
        state.deleteProductError = action.payload;
      })
      // Create Seller Product
      .addCase(createSellerProduct.pending, (state) => {
        state.createProductLoading = true;
        state.createProductError = null;
        state.createdProduct = null;
      })

      .addCase(createSellerProduct.fulfilled, (state, action) => {
        state.createProductLoading = false;
        state.createdProduct = action.payload;
      })

      .addCase(createSellerProduct.rejected, (state, action) => {
        state.createProductLoading = false;
        state.createProductError = action.payload;
      });
  }
});

export default sellerSlice.reducer;