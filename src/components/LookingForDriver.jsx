import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef, useState } from "react";

const LookingForDriver = ({ setlookingForDriver, lookingForDriver, setwaitForDriver,
  pickup, destination, vehicleType, fare
 }) => {
  const LookingForDriverref = useRef(null);
  useGSAP(() => {
    if (lookingForDriver) {
      gsap.to(LookingForDriverref.current, {
        transform: "translateY(0)",
        duration: 0.5,
      });
    } else {
      gsap.to(LookingForDriverref.current, {
        transform: "translateY(100%)",
        duration: 0.5,
      });
    }
  }, [lookingForDriver]);
  return (
    <>
      <div
        ref={LookingForDriverref}
        className="fixed z-10 p-2 gap-4 flex flex-col bottom-0 bg-white rounder-t-2xl translate-y-full w-full"
      >
        <h5>
          <i className="ri-arrow-down-wide-fill absolute top-4 right-4 text-2xl"></i>
        </h5>
        <h3 className="text-2xl font-bold flex justify-center">
          Looking for Driver
        </h3>
        <div className="flex flex-col justify-between items-center">
          <img src="../../public/car.png" alt="" srcset="" className="h-32" />
          <div className="w-full">
            <div className="p-4 border border-t-2 flex items-center gap-3">
              <i className="ri-map-pin-2-fill text-3xl"></i>
              <div className="">
                <h3 className="text-2xl font-semibold">562/11-A</h3>
                <p>{pickup}</p>
              </div>
            </div>
            <div className="p-4 border border-t-2 flex items-center gap-3">
              <i className="ri-map-pin-user-fill text-3xl"></i>
              <div className="">
                <h3 className="text-2xl font-semibold">562/11-A</h3>
                <p>{destination}</p>
              </div>
            </div>
            <div className="p-4 border border-t-2 flex items-center gap-3">
              <i className="ri-money-rupee-circle-fill text-3xl"></i>
              <div className="">
                <h3 className="text-2xl font-semibold">₹ {fare[vehicleType]}</h3>
                <p>Estimated Fare</p>
              </div>
            </div>
          </div>
        </div>
      <div className="flex justify-center text-2xl font-bold bg-orange-400 w-full rounded-xl">
        <h1>Pleae Wait for Driver...</h1>
      </div>
      </div>
    </>
  );
};

export default LookingForDriver;
