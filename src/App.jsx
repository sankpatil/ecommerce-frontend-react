
import GlobalError from "./components/common/GlobalError";
import GlobalLoader from "./components/common/GlobalLoader";

import MainLayout from "./components/layout/MainLayout";
import ProtectedRoute from "./components/common/ProtectedRoute";

import Products from "./components/products/Products";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchUserDetails } from "./redux/features/auth/authThunks";
import AddressSelection from "./components/checkout/AddressSelection";
import AddressForm from './components/address/AddressForm';
import AddressList from "./components/address/AddressList";
import Address from "./components/address/Address";
import Checkout from "./components/checkout/checkout";
import OrderSuccess from "./components/order/OrderSuccess";
import MyOrders from "./components/order/MyOrders";
import AdminProtectedRoute from "./components/common/AdminProtectedRoute";
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from "./components/admin/AdminDashboard";
import AdminOrders from "./components/admin/AdminOrders";
import AdminSellers from "./components/admin/AdminSellers";
import AdminProducts from "./components/admin/AdminProducts";
import AdminProductForm from "./components/admin/AdminProductForm";
import AdminCategories from "./components/admin/AdminCategories";
import SellerProtectedRoute from "./components/common/SellerProtectedRoute";
import SellerLayout from "./components/seller/SellerLayout";
import SellerDashboard from "./components/seller/SellerDashboard";
import SellerProducts from "./components/seller/SellerProducts";
import SellerProductForm from "./components/seller/SellerProductForm";
function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUserDetails());
  }, [dispatch]);

  return (
    <>



      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            {/* Customer Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Protected Customer Pages */}
            <Route element={<ProtectedRoute />}>
              <Route path="/cart" element={<Cart />} />
              <Route path="/address" element={<Address />} />
              <Route path="/address-list" element={<AddressList />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success/:orderId" element={<OrderSuccess />} />
              <Route path="/my-orders" element={<MyOrders />} />
            </Route>
          </Route>

          {/* Authentication Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Admin Routes */}
          <Route element={<AdminProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route
                path="/admin/dashboard"
                element={<AdminDashboard />}
              />
              <Route
                path="/admin/categories"
                element={<AdminCategories />}
              />
              <Route path="/admin/orders" element={<AdminOrders />} />
              <Route path="/admin/sellers" element={<AdminSellers />} />
              <Route path="/admin/products" element={<AdminProducts />} />
              <Route path="/admin/products/add" element={<AdminProductForm />} />
            </Route>

          </Route>
          {/* Seller Routes */}
{/* Seller Routes */}
<Route element={<SellerProtectedRoute />}>
  <Route element={<SellerLayout />}>
    <Route path="/seller/dashboard" element={<SellerDashboard />} />

    <Route path="/seller/products" element={<SellerProducts />} />

    <Route
      path="/seller/products/add"
      element={<SellerProductForm />}
    />
  </Route>
</Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
