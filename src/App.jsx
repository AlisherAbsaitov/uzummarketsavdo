import React from "react";
import Header from "./components/Header";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import SignUp from "./auth/SignUp";
import { useStore } from "./store/zustand";
import {ToastContainer} from "react-toastify"

export default function App() {
  const isLogin = useStore((state) => state.isLogin);
  return (
    <React.Fragment>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <Routes>
        {!isLogin ? (
          <Route path="/" element={<SignUp />} />
        ) : (
          <Route
            path="/*"
            element={
              <React.Fragment>
                <Header />
                <Routes>
                  <Route path="/" element={<Home />} />
                </Routes>
                <Footer />
              </React.Fragment>
            }
          />
        )}
      </Routes>
    </React.Fragment>
  );
}
