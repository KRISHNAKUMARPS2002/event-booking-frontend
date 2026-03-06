// src/App.jsx
import React, { useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import PrivateRoute from "./Components/PrivateRoute.jsx";
import AdminPrivateRoute from "./Components/AdminPrivateRoute.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Home from "./pages/Home.jsx";
import UpcomingEvents from "../src/Components/UpcomingEvents/UpcomingEvents.jsx";
import ProfilePage from "./Components/ProfilePage/ProfilePage.jsx";
import PaymentOptions from "./Components/PaymentOptions/PaymentOptions.jsx";
import AllEvents from "./Components/AllEvents/AllEvents.jsx";
import WishList from "./Components/WishList/WishList.jsx";
import EventDetails from "./Components/EventDetails/EventDetails.jsx";
import Cart from "./Components/Cart/Cart.jsx";
import MyOrders from "./Components/MyOrders/MyOrders.jsx";
import OrderDetails from "./Components/OrderDetails/OrderDetails.jsx";
import AdminLandingPage from "./Components/AdminLandingPage/AdminLandingPage.jsx";
import AdminSidebar from "./pages/AdminSidebar/AdminSidebar.jsx";
import Topbar from "./pages/Topbar/Topbar.jsx";
import AdminEvents from "./Components/AdminEvents/AdminEvents.jsx";
import AddEvent from "./Components/AddEvent/AddEvent.jsx";
import EditEvent from "./Components/AddEvent/EditEvent.jsx";
import AddHotels from "./Components/AddHotels/AddHotels.jsx";
import AddHotelsForm from "./Components/AddHotelsForm/AddHotelsForm.jsx";
import EditHotel from "./Components/AddHotels/EditHotel.jsx";
import Payments from "./Components/Payments/Payments.jsx";
import ManageUsers from "./Components/ManageUsers/ManageUsers.jsx";
import TrackSales from "./Components/TrackSales/TrackSales.jsx";
import Login from "./Components/Login/Login.jsx";
import AdminLogin from "./Components/AdminLogin/AdminLogin.jsx";
import VerifyOtp from "./Components/Login/VerifyOtp.jsx";
import CheckoutSuccess from "./Components/CheckoutSuccess/CheckoutSuccess.jsx";
import ScrollToTop from "./Components/ScrollToTop.jsx";

function AppWrapper() {
  const location = useLocation();
  const popularRef = useRef(null);
  const categoryRef = useRef(null);
  const footerRef = useRef(null);

  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {isAdminPage ? (
        // ADMIN ROUTES
        <Routes>
          {/* Public Admin Route */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Routes */}
          <Route element={<AdminPrivateRoute />}>
            <Route path="/adminlandingpage" element={<AdminLandingPage />} />
            <Route path="/adminsidebar" element={<AdminSidebar />} />
            <Route path="/admintopbar" element={<Topbar />} />
            <Route path="/admin/events" element={<AdminEvents />} />
            <Route path="/admin/events/add" element={<AddEvent />} />
            <Route path="/admin/events/edit/:id" element={<EditEvent />} />
            <Route path="/admin/hotels" element={<AddHotels />} />
            <Route path="/admin/hotels/add" element={<AddHotelsForm />} />
            <Route path="/admin/hotels/edit/:id" element={<EditHotel />} />
            <Route path="/admin/payments" element={<Payments />} />
            <Route path="/admin/users" element={<ManageUsers />} />
            <Route path="/admin/tracksales" element={<TrackSales />} />
          </Route>
        </Routes>
      ) : (
        // PUBLIC & USER ROUTES
        <Dashboard
          popularRef={popularRef}
          categoryRef={categoryRef}
          footerRef={footerRef}
        >
          <Routes>
            {/* --- OPEN ROUTES --- */}
            <Route
              path="/"
              element={
                <Home popularRef={popularRef} categoryRef={categoryRef} />
              }
            />
            <Route path="/upcoming-events" element={<UpcomingEvents />} />
            <Route path="/allevents" element={<AllEvents />} />
            <Route path="/event-details/:id" element={<EventDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify-otp" element={<VerifyOtp />} />

            {/* --- PROTECTED ROUTES --- */}
            <Route element={<PrivateRoute />}>
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/payment-options" element={<PaymentOptions />} />
              <Route path="/wishlist" element={<WishList />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/myorder" element={<MyOrders />} />
              <Route path="/orderdetails" element={<OrderDetails />} />
              <Route path="/checkout-success" element={<CheckoutSuccess />} />
            </Route>
          </Routes>
        </Dashboard>
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppWrapper />
    </BrowserRouter>
  );
}
