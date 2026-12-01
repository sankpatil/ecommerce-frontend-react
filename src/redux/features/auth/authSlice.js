
import { createSlice } from "@reduxjs/toolkit";

import {
    loginUser,
    signupUser,
    logoutUser,
    fetchUserDetails
} from "./authThunks";

const initialState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    authChecked: false,
    error: null,
    message: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder

            // LOGIN
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.message = null;
            })

            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.authChecked = true;

                state.user = {
                    id: action.payload.id,
                    username: action.payload.username,
                    email: action.payload.email,
                    roles: action.payload.roles,
                };

                state.error = null;
                state.message = action.payload.message;
            })

            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.isAuthenticated = false;
                state.user = null;
                state.error = action.payload;
            })

            // SIGNUP
            .addCase(signupUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.message = null;
            })

            .addCase(signupUser.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.message = action.payload.message;
            })

            .addCase(signupUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // LOGOUT
            .addCase(logoutUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(logoutUser.fulfilled, (state) => {
                state.loading = false;
                state.user = null;
                state.isAuthenticated = false;
                state.authChecked = true;
                state.error = null;
                state.message = "Logged out successfully";
            })

            .addCase(logoutUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // FETCH USER DETAILS
            .addCase(fetchUserDetails.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.authChecked = false;
            })

            .addCase(fetchUserDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;
                state.authChecked = true;
                state.error = null;
            })

            .addCase(fetchUserDetails.rejected, (state, action) => {
                state.loading = false;
                state.user = null;
                state.isAuthenticated = false;
                state.authChecked = true;
                state.error = action.payload;
            });
    }
});

export default authSlice.reducer;
