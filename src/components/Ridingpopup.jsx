import React from "react";

const Ridingpopup = ({ setRidePopupPanel, setConfirmRidePopup, ride, rideUser, confirmRide }) => {
  const handleAcceptRide = () => {
    // Open the confirm ride popup
    confirmRide();
  };

  const handleDeclineRide = () => {
    setRidePopupPanel(false); // Close the ride popup
  };

  const handleClosePopup = () => {
    setRidePopupPanel(false); // Close the ride popup
  };

  return (
    <div className="z-10 p-4 flex flex-col gap-4 bg-white rounded-t-2xl w-full shadow-lg">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-semibold">New Ride Available!</h3>
        <i
          className="ri-arrow-down-wide-fill text-2xl cursor-pointer"
          onClick={handleClosePopup}
        ></i>
      </div>

      {/* Ride Details */}
      <div className="flex justify-between items-center bg-gray-100 shadow-lg p-4 rounded-lg">
        <div className="flex items-center gap-3">
          <img
            src="https://i.pinimg.com/originals/4f/a4/7b/4fa47bac9748ba35665394b05852e84e.jpg"
            alt="Passenger"
            className="h-12 w-12 rounded-full object-cover"
          />
          {/* Dynamically set the passenger's name */}
          <h2 className="text-xl font-medium capitalize">
            {rideUser?.fullname?.firstname} {rideUser?.fullname?.lastname}
          </h2>
        </div>
        <h5 className="text-lg font-medium">2.5 KM</h5>
      </div>

      {/* Pickup and Dropoff Details */}
      <div className="w-full">
        <div className="p-4 border-t flex items-center gap-3">
          <i className="ri-map-pin-2-fill text-3xl text-green-600"></i>
          <div>
            <h3 className="text-lg font-semibold">Pickup:</h3>
            <p>{ride?.pickup}</p>
          </div>
        </div>
        <div className="p-4 border-t flex items-center gap-3">
          <i className="ri-map-pin-user-fill text-3xl text-blue-600"></i>
          <div>
            <h3 className="text-lg font-semibold">Dropoff:</h3>
            <p>{ride?.destination}</p>
          </div>
        </div>
        <div className="p-4 border-t flex items-center gap-3">
          <i className="ri-money-rupee-circle-fill text-3xl text-yellow-500"></i>
          <div>
            <h3 className="text-lg font-semibold">₹ {ride?.fare}</h3>
            <p>Estimated Fare</p>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={handleAcceptRide}
          className="w-full h-14 text-white bg-green-600 hover:bg-green-700 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-lg"
        >
          Accept Ride
        </button>
        <button
          type="button"
          onClick={handleDeclineRide}
          className="w-full h-14 text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-lg"
        >
          Decline Ride
        </button>
      </div>
    </div>
  );
};

export default Ridingpopup;
