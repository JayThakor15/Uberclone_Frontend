import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { SpinnerCircular } from "spinners-react";

const ConfirmRide = ({
  confirmVehicle,
  setConfirmVehicle,
  setLookingForDriver,
  pickup,
  destination,
  vehicleType,
  fare,
  createRide,
  isLoadingFare,
}) => {
  console.log("Fare:", fare); // Debug: Check if fare is passed properly
  console.log("Vehicle Type:", vehicleType);

  const confirmVehicleref = useRef(null);

  // GSAP animation for showing and hiding the Confirm Ride panel
  useGSAP(() => {
    if (confirmVehicle) {
      gsap.to(confirmVehicleref.current, {
        transform: "translateY(0)",
        duration: 0.5,
        ease: "power2.out",
      });
    } else {
      gsap.to(confirmVehicleref.current, {
        transform: "translateY(100%)",
        duration: 0.5,
        ease: "power2.in",
      });
    }
  }, [confirmVehicle]);

  // Safely access fare[vehicleType], fallback to 0 if unavailable
  const fareAmount = fare?.[vehicleType] ?? 0;

  return (
    <div
      ref={confirmVehicleref}
      className="fixed z-10 p-4 gap-4 flex flex-col bottom-0 bg-white rounded-t-2xl translate-y-full w-full shadow-lg"
    >
      {/* Close Button */}
      <h5 onClick={() => setConfirmVehicle(false)}>
        <i className="ri-arrow-down-wide-fill absolute top-4 right-4 text-2xl cursor-pointer"></i>
      </h5>

      {/* Header */}
      <h3 className="text-2xl font-bold flex justify-center">Confirm Your Ride</h3>

      <div className="flex flex-col justify-between items-center">
        {/* Vehicle Image */}
        <img
          src={`../../public/${vehicleType || "car"}.png`} // Dynamic image based on vehicle type
          alt={vehicleType || "car"}
          className="h-32"
        />

        {/* Ride Details */}
        <div className="w-full">
          {/* Pickup Location */}
          <div className="p-4 border-t-2 border flex items-center gap-3">
            <i className="ri-map-pin-2-fill text-3xl"></i>
            <div>
              <h3 className="text-lg font-semibold">Pickup</h3>
              <p className="text-sm text-gray-600">{pickup || "Not specified"}</p>
            </div>
          </div>

          {/* Destination Location */}
          <div className="p-4 border-t-2 border flex items-center gap-3">
            <i className="ri-map-pin-user-fill text-3xl"></i>
            <div>
              <h3 className="text-lg font-semibold">Destination</h3>
              <p className="text-sm text-gray-600">{destination || "Not specified"}</p>
            </div>
          </div>

          {/* Fare Section */}
          <div className="p-4 border-t-2 border flex justify-start items-center gap-3">
            <i className="ri-money-rupee-circle-fill text-3xl"></i>
            <div className="flex items-center gap-2">
              {isLoadingFare ? (
                <SpinnerCircular
                  size={31}
                  thickness={100}
                  speed={100}
                  color="rgba(172, 100, 57, 1)"
                  secondaryColor="rgba(172, 57, 59, 0)"
                />
              ) : (
                <h3 className="text-2xl font-semibold">₹ {fareAmount}</h3>
              )}
              <p className="text-lg font-semibold text-slate-600">Cash</p>
            </div>
          </div>
        </div>

        {/* Confirm Ride Button */}
        <button
          onClick={() => {
            if (!vehicleType) {
              console.error("Vehicle Type is not selected");
              return;
            }
            createRide(vehicleType); // Trigger ride creation
            setConfirmVehicle(false); // Close the confirm panel
            setLookingForDriver(true); // Open the looking-for-driver panel
          }}
          type="button"
          className="w-full text-white mb-2 bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
        >
          Confirm Ride
        </button>
      </div>
    </div>
  );
};

export default ConfirmRide;
