import { configureStore } from "@reduxjs/toolkit";

import productReducer from "./features/product/productSlice";
import globalReducer from "./features/global/globalSlice";
import cartReducer from "./features/cart/cartSlice"
import authReducer from "./features/auth/authSlice"
import { setupInterceptors } from "../api/axiosConfig";
import addressReducer from "./features/address/addressSlice"
import orderReducer from "./features/order/orderSlice"
import adminReducer from "./features/admin/adminSlice";
import categoryReducer from "./features/category/categorySlice";
import sellerReducer from "./features/seller/sellerSlice";
export const store = configureStore({
    reducer: {
        product: productReducer,
        global: globalReducer,
        cart:cartReducer,
        auth:authReducer,
        address:addressReducer,
         order: orderReducer,
         admin: adminReducer,
          category: categoryReducer,
          seller: sellerReducer,
    },
});

// Register Axios Interceptors after store initialization
setupInterceptors(store);