import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSignUp } from "@clerk/clerk-react";
import { UserDataContext } from "../context/UserContext";
import { Bounce, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useClerkSignUp } from "../context/ClerkSignUpContext";

const UserSignup = () => {
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [username, setUsername] = useState("");

  const navigate = useNavigate();
  const { setUser } = useContext(UserDataContext);
  const { signUp, setActive, isLoaded } = useSignUp();
  const { setSignUp } = useClerkSignUp();

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!isLoaded) return;

    try {
      // Step 1: Create sign up
      await signUp.create({
        emailAddress: email,
        password,
        firstName: firstname,
        lastName: lastname,
        username: username,
      });
      setSignUp(signUp);

      // Step 2: Ask Clerk to send a verification email
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });

      toast.info("Check your email for the verification code", {
        position: "bottom-center",
        autoClose: 3000,
        theme: "dark",
      });

      // Redirect to TwoStepVerification page, passing email for context
      navigate("/two-step-verification", { state: { email } });
    } catch (err) {
      if (err.errors && err.errors.length > 0) {
        toast.error(err.errors[0].message || "Signup failed");
      } else {
        toast.error("Signup failed");
      }
    }
  };

  return (
    <div className="p-7 h-screen flex flex-col justify-between">
      <div>
        <img
          className="w-1/5 h-1/9"
          src="../../public/Picsart_24-12-11_22-12-07-121.png"
          alt="Logo"
        />
        <form className="mt-3" onSubmit={submitHandler}>
          <h3 className="text-base font-medium mb-2">What's your fullname?</h3>
          <div className="flex gap-2 mb-5">
            <input
              type="text"
              className="bg-[#eeeeee] w-1/2 rounded-md px-4 py-2 borderw-full text-lg placeholder:text-base"
              value={firstname}
              onChange={(e) => setfirstname(e.target.value)}
              required
              placeholder="First name"
            />
            <input
              type="text"
              className="bg-[#eeeeee] w-1/2 rounded-md px-4 py-2 borderw-full text-lg placeholder:text-base"
              value={lastname}
              onChange={(e) => setlastname(e.target.value)}
              required
              placeholder="Last name"
            />
          </div>
          <h3 className="text-base font-medium mb-2">Username</h3>
          <input
            type="text"
            className="bg-[#eeeeee] mb-7 w-full rounded-md px-4 py-2 borderw-full text-lg placeholder:text-base"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="Enter your username"
          />

          <h3 className="text-base font-medium mb-2">What's your email?</h3>
          <input
            type="email"
            className="bg-[#eeeeee] mb-7 w-full rounded-md px-4 py-2 borderw-full text-lg placeholder:text-base"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            required
            placeholder="Enter your email"
          />
          <h3 className="text-base font-medium mb-2">What's your password</h3>
          <input
            className="bg-[#eeeeee] mb-7 rounded-md w-full px-4 py-2 borderw-full text-lg placeholder:text-base"
            type="password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            required
            placeholder="Enter your password"
          />
          <div id="clerk-captcha"></div>
          <button className="bg-black text-white py-3 rounded-xl w-full text-fff font-bold">
            Create an account
          </button>

          <p className="flex justify-center gap-2 mt-2 text-center flex-nowrap">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600">
              Login
            </Link>
          </p>
        </form>
      </div>
      <div className="mb-10">
        <p className="text-sm">
          By proceeding, you agree to our{" "}
          <span className="text-blue-600">Terms of Use</span> and confirm you
          have read our <span className="text-blue-600">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default UserSignup;
