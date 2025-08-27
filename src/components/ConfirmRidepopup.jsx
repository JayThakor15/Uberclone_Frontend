import React, { useState } from "react";
import { Link } from "react-router-dom";

const ConfirmRidepopup = ({ setridePopupPanel, setconfirmRidepopup, ride, rideUser }) => {
  const [otp, setotp] = useState("")
  const SubmitHandler = (e) => {
    e.preventDefault();
  };
  return (
    <div className="z-10 p-2 gap-4 flex flex-col bottom-0 bg-white w-full h-screen">
      <h3 className="text-2xl font-semibold flex justify-center">
        Confirm Ride
      </h3>
      <h5
        onClick={() => {
         
        }}
      >
        <i className="ri-arrow-down-wide-fill absolute top-4 right-4 text-2xl"></i>
      </h5>
      <div className="flex justify-between items-center bg-gray-200 shadow-gray-400 shadow-lg h-16 rounded-lg ">
        <div className="flex items-center gap-3 px-4 ">
          <img
            src="https://i.pinimg.com/originals/4f/a4/7b/4fa47bac9748ba35665394b05852e84e.jpg"
            alt=""
            srcset=""
            className="h-12 w-12 rounded-full object-cover"
          />
          <h2 className="text-xl font-medium capitalize"> {rideUser?.fullname?.firstname} {rideUser?.fullname?.lastname}</h2>
        </div>
        <h5 className="text-lg mr-2 font-medium">2.5 KM</h5>
      </div>
      <div className="flex flex-col justify-between items-center">
        <div className="w-full">
          <div className="p-4 border border-t-2 flex items-center gap-3">
            <i className="ri-map-pin-2-fill text-3xl"></i>
            <div className="">
              <h3 className="text-2xl font-semibold">562/11-A</h3>
              <p>{ride?.pickup}</p>
            </div>
          </div>
          <div className="p-4 border border-t-2 flex items-center gap-3">
            <i className="ri-map-pin-user-fill text-3xl"></i>
            <div className="">
              <h3 className="text-2xl font-semibold">562/11-A</h3>
              <p>{ride?.destination}</p>
            </div>
          </div>
          <div className="p-4 border border-t-2 flex items-center gap-3">
            <i className="ri-money-rupee-circle-fill text-3xl"></i>
            <div className="">
              <h3 className="text-2xl font-semibold">₹ {ride?.fare}</h3>
              <p>Estimated Fare</p>
            </div>
          </div>
        </div>
      </div>
      <div className="">
        <form className="flex flex-col justify-evenly" onSubmit={(e) =>{
          SubmitHandler(e)
        }}>
          <input onChange={(e) => setotp(e.target.value)} type="number" value={otp} name="otp" id="opt" placeholder="Enter OTP" className="w-full h-14 text-black mb-3 bg-gray-100 hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-lg px-5 py-2.5 text-center" />
        <Link to="/caption-riding"
          type="button"
          className="w-full h-14 text-white mb-2 bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-lg px-5 py-2.5 text-center"
        >
          Accpet Ride
        </Link>
        <button
          type="button"
          onClick={() => setconfirmRidepopup(false)}
          className="w-full h-14 text-white mb-2 bg-red-600 hover:bg-red-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-lg px-5 py-2.5 text-center"
        >
          Decline Ride
        </button>
        </form>
      </div>
    </div>
  );
};

export default ConfirmRidepopup;
