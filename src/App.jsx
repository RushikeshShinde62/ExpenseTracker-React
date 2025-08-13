import React from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/LoginSignup/Login";
import Signup from "./pages/LoginSignup/Signup";
import DashBoard from "./dashboard/DashBoard";
import ConfirmEmail from "./pages/LoginSignup/ConfirmEmail";
import ProtectedRoute from "./routes/ProtectedRoute";
import ForgotPassword from "./pages/password/ForgotPassword";
import ResetEmail from "./pages/password/ResetEmail";
import HomePage from "./dashboard/home/HomePage";
import MainSideBar from "./components/sidebar/MainSideBar";

const App = () => {
  return (
    <div className="">
  <BrowserRouter>
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/confirm" element={<ConfirmEmail />} />
      <Route path="/forgot" element={<ForgotPassword />} />
      <Route path="/reset" element={<ResetEmail />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashBoard />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/dashboard" element={<MainSideBar />} />
      </Route>
    </Routes>
  </BrowserRouter>


    </div>
  );
};

export default App;
