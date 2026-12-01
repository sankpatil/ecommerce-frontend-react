import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../api/axiosConfig";


export const addToCart=createAsyncThunk(
  "cart/addToCart",
  async({productId,quantity=1},thunkAPI)=>{
    const{rejectWithValue} =thunkAPI;
    try{
      const {data}=await api.post(
        `/user/carts/products/${productId}/quantity/${quantity}`
      )
      return data;

    }catch(error){
 const message=error?.response?.data?.message||
 "Failded to add product to cart";
 return rejectWithValue(message);
    }
  }

  );

  // fetch cart

  export const fetchCart=createAsyncThunk(
    "cart/fetchCart",
    async(_,thunkAPI)=>{
      const {rejectWithValue}=thunkAPI;
      try{
const{data}=await api.get("/user/carts");
return data;
      }catch(error){
        const message=error?.response?.data?.message ||
      "Failded to fetch cart"  ;
      return rejectWithValue(message);   

    }
    }
  );
  //updaye 
  export const updateCartItem = createAsyncThunk(
    "cart/updateCartItem",
    async ({ cartItemId, quantity }, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        try {
            const { data } = await api.put(
                `/user/carts/items/${cartItemId}/quantity/${quantity}`
            );

            return data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                "Failed to update cart item";

            return rejectWithValue(message);
        }
    }
);

//delete 
export const removeCartItem = createAsyncThunk(
    "cart/removeCartItem",
    async (cartItemId, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        try {
            const { data } = await api.delete(
                `/user/carts/items/${cartItemId}`
            );

            return data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                "Failed to remove cart item";

            return rejectWithValue(message);
        }
    }
);

//clear cart
export const clearCart = createAsyncThunk(
    "cart/clearCart",
    async (_, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        try {
            const { data } = await api.delete("/user/carts/clear");

            return data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                "Failed to clear cart";

            return rejectWithValue(message);
        }
    }
);

export const fetchCartCount = createAsyncThunk(
    "cart/fetchCartCount",
    async (_, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;

        try {
            const { data } = await api.get("/user/carts/count");

            return data;
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                "Failed to fetch cart count";

            return rejectWithValue(message);
        }
    }
);