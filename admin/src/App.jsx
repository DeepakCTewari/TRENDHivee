import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Slidebar from "./components/Slidebar";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Add from "./pages/Add";
import List from "./pages/List";
import Orders from "./pages/Orders";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";

export const backendUrl = import.meta.env.VITE_BACKEND_URL;
export const currency = "$";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const location = useLocation();

  useEffect(() => {
    localStorage.setItem("token", token);
  }, [token]);

  // Routes accessible only when logged in
  const AdminRoutes = () => (
    <>
      <Navbar setToken={setToken} />
      <hr />
      <div className="flex w-full">
        <Slidebar />
        <div className="w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base">
          <Routes>
            <Route path="/add" element={<Add token={token} />} />
            <Route path="/list" element={<List token={token} />} />
            <Route path="/orders" element={<Orders token={token} />} />
            <Route path="*" element={<Navigate to="/add" />} />
          </Routes>
        </div>
      </div>
    </>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <ToastContainer />

      <Routes>
        <Route
          path="/login"
          element={
            token ? <Navigate to="/add" /> : <Login setToken={setToken} />
          }
        />
        <Route
          path="/*"
          element={
            token ? (
              <AdminRoutes />
            ) : (
              <Navigate to="/login" state={{ from: location }} replace />
            )
          }
        />
      </Routes>
    </div>
  );
};

export default App;
