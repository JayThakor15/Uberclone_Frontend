import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CaptionDataContext } from "../context/CaptionContext";
import axios from "axios";
import { Bounce, toast } from "react-toastify";


const CaptionSignup = () => {
  //Caption data
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");


  //Vehicle data
  const [vehicleColor, setvehicleColor] = useState("");
  const [vehiclePlate, setvehiclePlate] = useState("");
  const [vehicleCapacity, setvehicleCapacity] = useState("");
  const [vehicleType, setvehicleType] = useState("");

  const { caption, setcaption } = useContext(CaptionDataContext);
  const navigate = useNavigate();
  const submitHandler = async (e) => {
    e.preventDefault();
    const captionData ={
      fullname: { firstname: firstname, lastname: lastname },
      email: email,
      password: password,
      vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: vehicleCapacity,
        vehicleType: vehicleType,
      },
    };
    const response =await axios.post(`${import.meta.env.VITE_BASE_URL}/captions/register`, captionData);
    if (response.status === 201) {
      const data = response.data;
      console.log(data);
      setcaption(data.caption);
      localStorage.setItem("token", data.token);
      toast.success("Login Successfull!", {
        position: "bottom-center",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: false,
        progress: undefined,
        theme: "dark",
        transition: Bounce,    
      });
      setTimeout(() => {
        navigate("/caption-home");
      }, 1000);
      
    }

    setfirstname("");
    setlastname("");
    setemail("");
    setpassword("");
    setvehicleColor("");
    setvehiclePlate("");
    setvehicleCapacity("");
    setvehicleType("");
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
          <h3 className="text-base font-medium mb-2">What's your fullname?</h3>
          <div className="flex gap-2 mb-5">
            <input
              type="text"
              className="bg-[#eeeeee] w-1/2 rounded-md px-4 py-2 borderw-full text-lg placeholder:text-base "
              name=""
              id=""
              value={firstname}
              onChange={(e) => setfirstname(e.target.value)}
              required
              placeholder="First name"
            />
            <input
              type="text"
              className="bg-[#eeeeee] w-1/2 rounded-md px-4 py-2 borderw-full text-lg placeholder:text-base "
              name=""
              id=""
              value={lastname}
              onChange={(e) => setlastname(e.target.value)}
              required
              placeholder="Last name"
            />
          </div>
          <h3 className="text-base font-medium mb-2">What's your email?</h3>
          <input
            type="email"
            className="bg-[#eeeeee] mb-7 w-full rounded-md px-4 py-2 borderw-full text-lg placeholder:text-base "
            name=""
            id=""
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
            id=""
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            required
            placeholder="Enter your password"
          />

          <h3 className="text-base font-medium mb-2">Vehicle's details</h3>
          <div className="flex gap-4">
            <input
              className="bg-[#eeeeee] mb-7 rounded-md w-full px-4 py-2 borderw-full text-lg placeholder:text-base "
              type="text"
              name=""
              id=""
              value={vehicleColor}
              onChange={(e) => setvehicleColor(e.target.value)}
              required
              placeholder="Vehicle Color"
            />
            <input
              className="bg-[#eeeeee] mb-7 rounded-md w-full px-4 py-2 borderw-full text-lg placeholder:text-base "
              type="text"
              name=""
              id=""
              value={vehiclePlate}
              onChange={(e) => setvehiclePlate(e.target.value)}
              required
              placeholder="Vehicle No Plate"
            />
          </div>
          <div className="flex gap-4">
            <input
              className="bg-[#eeeeee] mb-7 rounded-md w-full px-4 py-2 borderw-full text-lg placeholder:text-base "
              type="number"
              name=""
              id=""
              value={vehicleCapacity}
              onChange={(e) => setvehicleCapacity(e.target.value)}
              required
              placeholder="Vehicle Capacity"
            />
            <select name="" id="" 
            className="bg-[#eeeeee] mb-7 rounded-md w-full px-4 py-2 borderw-full text-lg placeholder:text-base "
            required
            value={vehicleType}
            onChange={(e) => setvehicleType(e.target.value)}>
              <option value="" disabled>Vehicle Type</option>
              <option value="car">Car</option>
              <option value="motorcycle">Motorcycle</option>
              <option value="auto">Auto</option>
            </select>
          </div>

          <button className="bg-black text-white py-3 rounded-xl w-full text-fff font-bold">
            Create an account
          </button>
          <p className="flex gap-2 justify-center mt-2">
            Already have an account ?{" "}
            <Link
              to="/caption-login"
              className="flex justify-center items-center w-ful text-blue-600"
            >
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

export default CaptionSignup;
