
import { createSlice } from "@reduxjs/toolkit";

import {
  fetchAdminDashboard,
  fetchAllAdminOrders,
  updateAdminOrderStatus,
  fetchAllSellers,
  createSeller,
  fetchAllAdminProducts,
  createAdminProduct,
  updateAdminProduct,
  deleteAdminProduct,
} from "./adminThunks";

const initialState = {
  // Dashboard
  dashboard: null,
  loading: false,
  error: null,

  // Orders
  orders: [],
  ordersLoading: false,
  ordersError: null,

  // Update Order Status
  updatingOrderId: null,
  updateError: null,

  // Sellers
  sellers: [],
  sellersLoading: false,
  sellersError: null,

  // Create Seller
  creatingSeller: false,
  createSellerError: null,

  adminProducts: [],
  productsLoading: false,
  productsError: null,

  productPagination: {
    totalPages: 0,
    totalElements: 0,
    currentPage: 0,
    pageSize: 10
  },
createProductLoading: false,
createProductError: null,
createdProduct: null,


updateProductLoading: false,
updateProductError: null,

deleteProductLoading: false,
deleteProductError: null,

};

const adminSlice = createSlice({
  name: "admin",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Dashboard
      .addCase(fetchAdminDashboard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboard = action.payload;
      })
      .addCase(fetchAdminDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch All Orders
      .addCase(fetchAllAdminOrders.pending, (state) => {
        state.ordersLoading = true;
        state.ordersError = null;
      })
      .addCase(fetchAllAdminOrders.fulfilled, (state, action) => {
        state.ordersLoading = false;
        state.orders = action.payload;
      })
      .addCase(fetchAllAdminOrders.rejected, (state, action) => {
        state.ordersLoading = false;
        state.ordersError = action.payload;
      })

      // Update Order Status
      .addCase(updateAdminOrderStatus.pending, (state, action) => {
        state.updatingOrderId = action.meta.arg.orderId;
        state.updateError = null;
      })
      .addCase(updateAdminOrderStatus.fulfilled, (state, action) => {
        state.updatingOrderId = null;

        const updatedOrder = action.payload;

        state.orders = state.orders.map((order) =>
          order.orderId === updatedOrder.orderId
            ? updatedOrder
            : order
        );
      })
      .addCase(updateAdminOrderStatus.rejected, (state, action) => {
        state.updatingOrderId = null;
        state.updateError = action.payload;
      })

      // Fetch All Sellers
      .addCase(fetchAllSellers.pending, (state) => {
        state.sellersLoading = true;
        state.sellersError = null;
      })
      .addCase(fetchAllSellers.fulfilled, (state, action) => {
        state.sellersLoading = false;
        state.sellers = action.payload;
      })
      .addCase(fetchAllSellers.rejected, (state, action) => {
        state.sellersLoading = false;
        state.sellersError = action.payload;
      })

      // Create Seller
      .addCase(createSeller.pending, (state) => {
        state.creatingSeller = true;
        state.createSellerError = null;
      })
      .addCase(createSeller.fulfilled, (state, action) => {
        state.creatingSeller = false;

        state.sellers.push({
          userId: action.payload.userId,
          username: action.payload.username,
          email: action.payload.email
        });
      })
      .addCase(createSeller.rejected, (state, action) => {
        state.creatingSeller = false;
        state.createSellerError = action.payload;
      })
      // Fetch All Admin Products
      .addCase(fetchAllAdminProducts.pending, (state) => {
        state.productsLoading = true;
        state.productsError = null;
      })

      .addCase(fetchAllAdminProducts.fulfilled, (state, action) => {
        state.productsLoading = false;

        state.adminProducts = action.payload.content;

        state.productPagination = {
          totalPages: action.payload.totalPages,
          totalElements: action.payload.totalElements,
          currentPage: action.payload.currentPage,
          pageSize: action.payload.pageSize
        };
      })

      .addCase(fetchAllAdminProducts.rejected, (state, action) => {
        state.productsLoading = false;
        state.productsError = action.payload;
      })
      // Create Admin Product
.addCase(createAdminProduct.pending, (state) => {
    state.createProductLoading = true;
    state.createProductError = null;
    state.createdProduct = null;
})

.addCase(createAdminProduct.fulfilled, (state, action) => {
    state.createProductLoading = false;
    state.createdProduct = action.payload;
})

.addCase(createAdminProduct.rejected, (state, action) => {
    state.createProductLoading = false;
    state.createProductError = action.payload;
})
// Update Product
.addCase(updateAdminProduct.pending, (state) => {
    state.updateProductLoading = true;
    state.updateProductError = null;
})
.addCase(updateAdminProduct.fulfilled, (state, action) => {
    state.updateProductLoading = false;

    const updatedProduct = action.payload;

    state.adminProducts = state.adminProducts.map((product) =>
        product.productId === updatedProduct.productId
            ? updatedProduct
            : product
    );
})
.addCase(updateAdminProduct.rejected, (state, action) => {
    state.updateProductLoading = false;
    state.updateProductError = action.payload;
})

// Delete Product
.addCase(deleteAdminProduct.pending, (state) => {
    state.deleteProductLoading = true;
    state.deleteProductError = null;
})
.addCase(deleteAdminProduct.fulfilled, (state, action) => {
    state.deleteProductLoading = false;

    state.adminProducts = state.adminProducts.filter(
        (product) => product.productId !== action.payload
    );

    state.productPagination.totalElements = Math.max(
        0,
        state.productPagination.totalElements - 1
    );
})
.addCase(deleteAdminProduct.rejected, (state, action) => {
    state.deleteProductLoading = false;
    state.deleteProductError = action.payload;
});
  },
});

export default adminSlice.reducer;
