import React from "react";
import { Link } from "react-router-dom";

const FinishRidepopup = ({ setFinishRidepopup }) => {
  return (
    <div className="z-10 rounded-t-2xl p-2 gap-4 flex flex-col bottom-0 bg-white w-full h-1/3">
      <h3 className="text-2xl font-bold flex justify-center">
        Finish Ride
      </h3>
      <h5
        onClick={() => {
          setFinishRidepopup(false);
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
          <h2 className="text-xl font-medium">Jennie Shah</h2>
        </div>
        <h5 className="text-lg mr-2 font-medium">2.5 KM</h5>
      </div>
      <div className="flex flex-col justify-between items-center">
        <div className="w-full">
          <div className="p-4 border border-t-2 flex items-center gap-3">
            <i className="ri-map-pin-2-fill text-3xl"></i>
            <div className="">
              <h3 className="text-2xl font-semibold">562/11-A</h3>
              <p>Kantariya Lake, Ahmedabad</p>
            </div>
          </div>
          <div className="p-4 border border-t-2 flex items-center gap-3">
            <i className="ri-map-pin-user-fill text-3xl"></i>
            <div className="">
              <h3 className="text-2xl font-semibold">562/11-A</h3>
              <p>Kantariya Lake, Ahmedabad</p>
            </div>
          </div>
          <div className="p-4 border border-t-2 flex items-center gap-3">
            <i className="ri-money-rupee-circle-fill text-3xl"></i>
            <div className="">
              <h3 className="text-2xl font-semibold">₹ 192</h3>
              <p>Estimated Fare</p>
            </div>
          </div>
          <Link
            to="/caption-home"
            type="button"
            className="w-full flex justify-center items-center mt-4 h-14 text-white mb-2 bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-lg px-5 py-2.5 text-center"
          >
            Finsh Ride
          </Link>
          <p className="text-sm text-red-600 text-center">Click on Finish Ride button if you have completed the payment</p>
        </div>
      </div>
    </div>
  );
};

export default FinishRidepopup;
