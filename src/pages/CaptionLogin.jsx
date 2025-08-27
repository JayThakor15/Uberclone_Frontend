import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import axios from "axios";
import { CaptionDataContext } from "../context/CaptionContext";
import { toast } from "react-toastify";

const CaptionLogin = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const navigate = useNavigate();
  const { setcaption } = useContext(CaptionDataContext);
  const submitHandler = async (e) => {
    e.preventDefault();
    const logindata = { email: email, password: password };

    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/captions/login`,
      logindata
    );
    if (response.status === 200) {
      console.log(response.data);
      const data = response.data;
      setcaption(data.caption);
      localStorage.setItem("token", data.token);
      toast.success("Login Successfull!", {
        position: "top-center",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      setTimeout(() => {
        navigate("/caption-home");
      }, 1000);
    }

    setemail("");
    setpassword("");
  };
  return (
    <div className="p-7 h-screen flex flex-col justify-between">
      <div>
        <img
          className=" w-1/5 h-1/9"
          src="../../public/Picsart_24-12-11_22-12-07-121.png"
          alt="Logo"
        />
        <form
          action=""
          className="mt-3"
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >
          <h3 className="text-base font-medium mb-2">What's your email?</h3>
          <input
            type="email"
            className="bg-[#eeeeee] mb-7 w-full rounded-md px-4 py-2 borderw-full text-lg placeholder:text-base "
            name=""
            id="email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            required
            placeholder="Enter your email"
          />
          <h3 className="text-base font-medium mb-2">What's your password</h3>
          <input
            className="bg-[#eeeeee] mb-7 rounded-md w-full px-4 py-2 borderw-full text-lg placeholder:text-base "
            type="password"
            name=""
            id="email"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            required
            placeholder="Enter your password"
          />
          <button className="bg-black text-white py-3 rounded-xl w-full text-fff font-bold">
            Login
          </button>
          <p className="flex gap-2">
            Join a fleet
            <Link
              to="/caption-signup"
              className="flex justify-center items-center w-ful text-blue-600"
            >
              Register as a captain
            </Link>
          </p>
        </form>
      </div>
      <div className="mb-10">
        <Link
          to="/login"
          className="bg-orange-500 text-white flex justify-center items-center py-3 rounded-xl w-full text-fff font-bold"
        >
          Signup as User
        </Link>
      </div>
    </div>
  );
};

export default CaptionLogin;
