import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../api/axiosConfig";

export const loginUser = createAsyncThunk(
    "auth/login",
    async (credentials, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        try {
            const { data } = await api.post("/auth/signin", credentials);

            return data;
        } catch (error) {
            return rejectWithValue(
                error?.response?.data?.message || "Login failed"
            );
        }
    }
);

export const signupUser = createAsyncThunk(
    "auth/signup",
    async (userData, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        try {
            const { data } = await api.post("/auth/signup", userData);

            return data;
        } catch (error) {
            return rejectWithValue(
                error?.response?.data?.message || "Signup failed"
            );
        }
    }
);

export const logoutUser = createAsyncThunk(
    "auth/logout",
    async (_, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        try {
            const { data } = await api.post("/auth/logout");

            return data;
        } catch (error) {
            return rejectWithValue(
                error?.response?.data?.message || "Logout failed"
            );
        }
    }
);

export const fetchUserDetails = createAsyncThunk(
    "auth/fetchUserDetails",
    async (_, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        try {
            const { data } = await api.get("/auth/user-details");

            return data;
        } catch (error) {
            return rejectWithValue(
                error?.response?.data?.message || "Failed to fetch user details"
            );
        }
    }
);