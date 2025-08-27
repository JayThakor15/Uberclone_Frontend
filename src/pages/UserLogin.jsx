import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserDataContext } from "../context/UserContext";
import { Bounce, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSignIn } from "@clerk/clerk-react";

const UserLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { setUser } = useContext(UserDataContext);
  const { signIn, setActive, isLoaded } = useSignIn();

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!isLoaded) return;

    try {
      const result = await signIn.create({
        identifier: email,
        password,
        strategy: "password",
      });
      if (result.status === "complete") {
        toast.success("Login successful!", {
          position: "bottom-center",
          autoClose: 2000,
          theme: "dark",
          transition: Bounce,
        });
        setActive({ session: result.createdSessionId });
        navigate("/home");
      } else {
        toast.error("Login not complete. Check your credentials.");
      }
    } catch (err) {
      if (
        err.errors?.[0]?.message
          ?.toLowerCase()
          .includes("password is incorrect")
      ) {
        var errorMsg = "Incorrect credentials. Please try again.";
      }
      else {
        errorMsg = err.errors?.[0]?.long_message ||
          err.errors?.[0]?.message ||
          err.message ||
          "Login failed";
      }
      toast.error(errorMsg);
    }

    setEmail("");
    setPassword("");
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
          <h3 className="text-base font-medium mb-2">What's your email?</h3>
          <input
            type="email"
            className="bg-[#eeeeee] mb-7 w-full rounded-md px-4 py-2 text-lg placeholder:text-base"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
          />

          <h3 className="text-base font-medium mb-2">What's your password?</h3>
          <input
            type="password"
            className="bg-[#eeeeee] mb-7 w-full rounded-md px-4 py-2 text-lg placeholder:text-base"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
          />

          <div id="clerk-captcha"></div>
          <button
            type="submit"
            className="bg-black text-white py-3 rounded-xl w-full font-bold"
          >
            Login
          </button>

          <p className="flex gap-2 mt-2">
            New here?{" "}
            <Link to="/signup" className="text-blue-600">
              Create an account
            </Link>
          </p>
        </form>
      </div>

      <div className="mb-10">
        <Link
          to="/caption-login"
          className="bg-orange-400 text-white flex justify-center items-center py-3 rounded-xl w-full font-bold"
        >
          Signup as Caption
        </Link>
      </div>
    </div>
  );
};

export default UserLogin;
