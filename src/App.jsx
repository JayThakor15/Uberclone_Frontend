import React from "react";
import { Route, Routes } from "react-router-dom";
import Start from "./pages/Start";
import Userlogin from "./pages/UserLogin";
import UserSignup from "./pages/UserSignup";
import CaptionLogin from "./pages/CaptionLogin";
import CaptionSignup from "./pages/CaptionSignup";
import Home from "./pages/Home";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserProtectedWrapper from "./pages/UserProtectedWrapper";
import UserLogout from "./pages/UserLogout";
import CaptionHome from "./pages/CaptionHome";
import CaptionProtectedWrapper from "./pages/CaptionProtectedWrapper";
import CaptionLogout from "./pages/CaptionLogout";
import Riding from "./components/Riding";
import CaptionRiding from "./pages/CaptionRiding";
import TwoStepVerification from "./pages/TwoStepVerification";
import { ClerkSignUpProvider } from "./context/ClerkSignUpContext";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/login" element={<Userlogin />} />
        <Route
          path="/two-step-verification"
          element={<TwoStepVerification />}
        />
        <Route path="/signup" element={<UserSignup />} />
        <Route path="/riding" element={<Riding />} />
        <Route path="/caption-login" element={<CaptionLogin />} />
        <Route path="/caption-signup" element={<CaptionSignup />} />
        <Route path="/home" element={<Home />} />
        <Route
          path="/users/logout"
          element={
            <UserProtectedWrapper>
              <UserLogout />
            </UserProtectedWrapper>
          }
        />
        <Route
          path="/caption-home"
          element={
            <CaptionProtectedWrapper>
              <CaptionHome />
            </CaptionProtectedWrapper>
          }
        />
        <Route
          path="/caption-logout"
          element={
            <CaptionProtectedWrapper>
              <CaptionLogout />
            </CaptionProtectedWrapper>
          }
        />
        <Route
          path="/caption-riding"
          element={
            <CaptionProtectedWrapper>
              <CaptionRiding />
            </CaptionProtectedWrapper>
          }
        />
      </Routes>
      <ToastContainer />
    </div>
  );
};

export default () => (
  <ClerkSignUpProvider>
    <App />
  </ClerkSignUpProvider>
);
