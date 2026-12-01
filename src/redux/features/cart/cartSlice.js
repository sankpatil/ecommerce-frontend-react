
import { createSlice } from "@reduxjs/toolkit";

import {
    addToCart,
    fetchCart,
    updateCartItem,
    removeCartItem,
    clearCart,
    fetchCartCount
} from "./cartThunks";

const initialState = {
    cartId: null,
    cartItems: [],
    totalPrice: 0,
    cartItemCount: 0,

    loading: false,
    error: null
};

const cartSlice = createSlice({
    name: "cart",

    initialState,

    reducers: {
        // Reset Redux cart state after successful order placement
        resetCartState: (state) => {
            state.cartItems = [];
            state.totalPrice = 0;
            state.cartItemCount = 0;
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder

            // ADD TO CART
            .addCase(addToCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                state.loading = false;

                state.cartId = action.payload.cartId;
                state.totalPrice = action.payload.totalPrice;
                state.cartItems = action.payload.cartItems;

                state.cartItemCount = action.payload.cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                );
            })
            .addCase(addToCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // FETCH CART
            .addCase(fetchCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCart.fulfilled, (state, action) => {
                state.loading = false;

                state.cartId = action.payload.cartId;
                state.totalPrice = action.payload.totalPrice;
                state.cartItems = action.payload.cartItems;

                state.cartItemCount = action.payload.cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                );
            })
            .addCase(fetchCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // UPDATE CART ITEM
            .addCase(updateCartItem.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateCartItem.fulfilled, (state, action) => {
                state.loading = false;

                state.cartId = action.payload.cartId;
                state.totalPrice = action.payload.totalPrice;
                state.cartItems = action.payload.cartItems;

                state.cartItemCount = action.payload.cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                );
            })
            .addCase(updateCartItem.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // REMOVE CART ITEM
            .addCase(removeCartItem.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(removeCartItem.fulfilled, (state, action) => {
                state.loading = false;

                state.cartId = action.payload.cartId;
                state.totalPrice = action.payload.totalPrice;
                state.cartItems = action.payload.cartItems;

                state.cartItemCount = action.payload.cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                );
            })
            .addCase(removeCartItem.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // CLEAR CART API
            .addCase(clearCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(clearCart.fulfilled, (state, action) => {
                state.loading = false;

                state.cartId = action.payload.cartId;
                state.totalPrice = action.payload.totalPrice;
                state.cartItems = action.payload.cartItems;

                state.cartItemCount = 0;
            })
            .addCase(clearCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // FETCH CART COUNT
            .addCase(fetchCartCount.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCartCount.fulfilled, (state, action) => {
                state.loading = false;
                state.cartItemCount = action.payload;
            })
            .addCase(fetchCartCount.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { resetCartState } = cartSlice.actions;

export default cartSlice.reducer;
