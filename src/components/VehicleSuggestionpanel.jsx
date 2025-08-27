import gsap from "gsap";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { SpinnerCircular } from "spinners-react";

const VehicleSuggestionpanel = ({
  vehiclePanel,
  setVehiclePanel,
  setConfirmVehicle,
  isLoading,
  fare,
  setVehicleType,
}) => {
  const vehiclePanelRef = useRef(null);

  const displayFare = (vehicleType) => {
    if (isLoading) {
      return (
        <SpinnerCircular
          size={31}
          thickness={100}
          speed={100}
          color="rgba(172, 100, 57, 1)"
          secondaryColor="rgba(172, 57, 59, 0)"
        />
      );
    }
    return (
      <h2 className="text-xl font-bold">
        ₹ {fare[vehicleType] ? Math.floor(fare[vehicleType]) : "N/A"}
      </h2>
    );
  };

  useGSAP(() => {
    if (vehiclePanel) {
      gsap.to(vehiclePanelRef.current, {
        transform: "translateY(0)",
        duration: 0.5,
      });
    } else {
      gsap.to(vehiclePanelRef.current, {
        transform: "translateY(100%)",
        duration: 0.5,
      });
    }
  }, [vehiclePanel]);

  return (
    <div
      ref={vehiclePanelRef}
      className="fixed z-10 p-4 gap-4 flex flex-col bottom-0 bg-white rounded-t-2xl translate-y-full"
    >
      {/* Close Button */}
      <h5 onClick={() => setVehiclePanel(false)}>
        <i className="ri-arrow-down-wide-fill absolute top-4 right-4 text-2xl"></i>
      </h5>

      {/* Header */}
      <h2 className="text-2xl font-bold mb-2">Choose your ride</h2>

      {/* Car Option */}
      <div
        onClick={() => {
          setVehicleType("car");
          setVehiclePanel(false);
          setConfirmVehicle(true); // Open the Confirm Ride panel
        }}
        className="border-2 active:border-black rounded-xl flex items-center justify-start"
      >
        <img src="../../public/car.png" alt="Car" className="w-1/3" />
        <div className="w-1/2">
          <h2 className="text-2xl font-bold flex gap-2">
            RideGo{" "}
            <span className="text-lg flex">
              <i className="ri-user-fill"></i>4
            </span>
          </h2>
          <h5 className="font-medium">2 mins away</h5>
          <p>Affordable, compact ride</p>
        </div>
        {displayFare("car")}
      </div>

      {/* Auto Option */}
      <div
        onClick={() => {
          setVehicleType("auto");
          setVehiclePanel(false);
          setConfirmVehicle(true); // Open the Confirm Ride panel
        }}
        className="border-2 active:border-black rounded-xl flex items-center justify-start"
      >
        <img src="../../public/Auto.png" alt="Auto" className="w-1/3 h-14" />
        <div className="w-1/2">
          <h2 className="text-2xl font-bold flex gap-2">
            Auto{" "}
            <span className="text-lg flex">
              <i className="ri-user-fill"></i>3
            </span>
          </h2>
          <h5 className="font-medium">5 mins away</h5>
          <p>Affordable, auto ride</p>
        </div>
        {displayFare("auto")}
      </div>

      {/* Motorcycle Option */}
      <div
        onClick={() => {
          setVehicleType("motorcycle");
          setVehiclePanel(false);
          setConfirmVehicle(true); // Open the Confirm Ride panel
        }}
        className="border-2 active:border-black rounded-xl flex items-center justify-start"
      >
        <img
          src="../../public/Motercycle.png"
          alt="Motorcycle"
          className="w-1/4 ml-4"
        />
        <div className="ml-4 w-1/2">
          <h2 className="text-2xl font-bold flex gap-2">
            Moto{" "}
            <span className="text-lg flex">
              <i className="ri-user-fill"></i>2
            </span>
          </h2>
          <h5 className="font-medium">6 mins away</h5>
          <p>Affordable, moto ride</p>
        </div>
        {displayFare("motorcycle")}
      </div>
    </div>
  );
};

export default VehicleSuggestionpanel;
 