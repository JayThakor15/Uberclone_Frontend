import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const WaitForDriver = ({ setwaitForDriver, waitForDriver, ride }) => {
  const waitfordriverref = useRef(null)
  useGSAP(() => {
    if (waitForDriver) {
      gsap.to(waitfordriverref.current, {
        transform: "translateY(0)",
        duration: 0.5,
      });
    } else {
      gsap.to(waitfordriverref.current, {
        transform: "translateY(100%)",
        duration: 0.5,
      });
    }
  }, [waitForDriver]);
  return (
    <div
    ref={waitfordriverref}
      className="fixed z-10 p-2 gap-4 flex flex-col bottom-0 bg-white rounder-t-2xl  w-full"
    >
      <h5 onClick={() => setwaitForDriver(false)}>
        <i className="ri-arrow-down-wide-fill absolute top-4 right-4 text-2xl"></i>
      </h5>
      <div className="flex justify-between items-center p-3 mb-8">
        <img src="../../public/car.png" alt="" srcset="" className="h-28" />
        <div className="flex flex-col items-end text-right">
          <h2 className="text-lg font-bold">{ride?.user?.fullname}</h2>
          <h3 className="text-xl font-bold">GJ 01 AB 1234</h3>
          <p className="text-sm text-slate-600">Maruti Swift</p>
        </div>
      </div>

      <div className="flex flex-col justify-between items-center">
        <div className="w-full">
          <div className="p-4 border border-t-2 flex items-center gap-3">
            <i className="ri-map-pin-2-fill text-3xl"></i>
            <div className="">
              <h3 className="text-xl font-semibold">562/11-A</h3>
              <p>Kantariya Lake, Ahmedabad</p>
            </div>
          </div>
          <div className="p-4 border border-t-2 flex items-center gap-3">
            <i className="ri-map-pin-user-fill text-3xl"></i>
            <div className="">
              <h3 className="text-xl font-semibold">562/11-A</h3>
              <p>Kantariya Lake, Ahmedabad</p>
            </div>
          </div>
          <div className="p-4 border border-t-2 flex items-center gap-3">
            <i className="ri-money-rupee-circle-fill text-3xl"></i>
            <div className="">
              <h3 className="text-2xl font-bold">₹ 192</h3>
              <p>Estimated Fare</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center text-2xl font-bold bg-orange-300 w-full rounded-xl">
        <h1>Driver is on the way</h1>
      </div>
    </div>
  );
};

export default WaitForDriver;
