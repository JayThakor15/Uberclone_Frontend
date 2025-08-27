import React from "react";
import Header from "./Header";

const Riding = () => {
  return (
    <div className="h-screen">
      <Header />
      <div className="h-1/2">
        <img
          src="../../public/Map.jpg"
          className="h-full w-full object-cover"
          alt=""
          srcset=""
        />
      </div>
      <div className="h-1/2">
        <div className="fixed z-10 p-2 gap-4 flex flex-col bottom-0 bg-white rounder-t-2xl  w-full">
          <h5>
            <i className="ri-arrow-down-wide-fill absolute top-4 right-4 text-2xl"></i>
          </h5>
          <div className="flex justify-between items-center">
            <img src="../../public/car.png" alt="" srcset="" className="h-24" />
            <div className="mr-4 mt-3 flex flex-col items-end text-right">
              <h2 className="text-lg font-bold">Jay Shah</h2>
              <h3 className="text-xl font-bold">GJ 01 AB 1234</h3>
              <p className="text-sm text-slate-600">Maruti Swift</p>
            </div>
          </div>
          <div className="flex flex-col justify-between items-center">
            <div className="w-full">
              <div className="p-2 border border-t-2 flex items-center gap-3">
                <i className="ri-map-pin-2-fill text-3xl"></i>
                <div className="">
                  <h3 className="text-xl font-semibold">562/11-A</h3>
                  <p>Kantariya Lake, Ahmedabad</p>
                </div>
              </div>
              <div className="p-2 border border-t-2 flex items-center gap-3">
                <i className="ri-money-rupee-circle-fill text-3xl"></i>
                <div className="">
                  <h3 className="text-xl font-bold">₹ 192</h3>
                  <p>Estimated Fare</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <button
              type="button"
              className="w-full text-white mb-2 bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
            >
              Pay Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Riding;
