import React, { useContext, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";
import LocationSearch from "../components/LocationSearch";
import VehicleSuggestionpanel from "../components/vehicleSuggestionpanel";
import ConfirmRide from "../components/ConfirmRide";
import LookingForDriver from "../components/LookingForDriver";
import WaitForDriver from "../components/waitForDriver";
import Header from "../components/Header";
import axios from "axios";
import { SocketContext } from "../context/SocketContext";
import { UserDataContext } from "../context/usercontext";

const Home = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [openPanel, setOpenPanel] = useState(false);
  const panelRef = useRef(null);
  const panelClose = useRef(null);
  const [vehiclePanel, setVehiclePanel] = useState(false);
  const [confirmVehicle, setConfirmVehicle] = useState(false);

  // Looking for Driver
  const [lookingForDriver, setLookingForDriver] = useState(false);

  // Waiting for Driver
  const [waitForDriver, setWaitForDriver] = useState(false);

  const [pickupSuggestion, setPickupSuggestion] = useState([]);
  const [destinationSuggestion, setDestinationSuggestion] = useState([]);
  const [activeField, setActiveField] = useState("");

  // Socket Context
  const { socket } = useContext(SocketContext);
  const { user } = useContext(UserDataContext);

  // Store confirm ride details
  const [confirmedRide, setConfirmedRide] = useState(null);

  // Emit user data to the server when the component mounts or user data changes
  useEffect(() => {
    if (user && user._id) {
      console.log("Emitting join event for user:", user._id);
      socket.emit("join", { userType: "user", userId: user._id });

      const handleReconnect = () => {
        console.log("Reconnected to server, re-emitting join event");
        socket.emit("join", { userType: "user", userId: user._id });
      };

      socket.on("reconnect", handleReconnect);

      return () => {
        socket.off("reconnect", handleReconnect);
      };
    }
  }, [socket, user]);

  // Socket event handlers
  useEffect(() => {
    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
    });

    socket.on("disconnect", () => {
      console.warn("Socket disconnected");
    });

    const handleRideConfirmed = (ride) => {
      try {
        console.log("Ride confirmed event received:", ride);
        setConfirmedRide(ride);
        setWaitForDriver(true); // Trigger UI for waiting state
      } catch (error) {
        console.error("Error handling ride-confirmed event:", error);
      }
    };

    socket.on("ride-confirmed", handleRideConfirmed);

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("ride-confirmed", handleRideConfirmed);
    };
  }, [socket]);

  // Fare Calculation
  const [fare, setFare] = useState(null);
  const [isLoadingFare, setIsLoadingFare] = useState(false);

  // Vehicle Type
  const [vehicleType, setVehicleType] = useState("");

  const pickupHandler = async (e) => {
    const value = e.target.value;
    setPickup(value);
    setActiveField("pickup");
    if (value.length >= 3) {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`,
          {
            params: { address: value },
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setPickupSuggestion(response.data);
      } catch (err) {
        console.error("Error fetching pickup suggestions:", err);
      }
    }
  };

  const destinationHandler = async (e) => {
    const value = e.target.value;
    setDestination(value);
    setActiveField("destination");
    if (value.length >= 3) {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`,
          {
            params: { address: value },
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setDestinationSuggestion(response.data);
      } catch (err) {
        console.error("Error fetching destination suggestions:", err);
      }
    }
  };

  const submitHandler = (e) => {
    e.preventDefault();
  };

  async function findTrip() {
    setIsLoadingFare(true);
    setVehiclePanel(true);
    setOpenPanel(false);

    const token = localStorage.getItem("token");

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/rides/get-fare`,
        { pickup, destination },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFare(response.data || "Fare not available");
    } catch (error) {
      console.error("Error fetching fare:", error.response?.data || error.message);
      setFare("Error fetching fare");
    } finally {
      setIsLoadingFare(false);
    }
  }

  async function createRide(vehicleType) {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/rides/create-ride`,
        { pickup, destination, vehicleType },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.status === 201) {
        console.log("Ride created:", response.data);
      }
    } catch (error) {
      console.error("Error creating ride:", error.response?.data || error.message);
    }
  }

  // Panel Animation
  useGSAP(() => {
    if (openPanel) {
      gsap.to(panelRef.current, { duration: 0.5, height: "70%" });
      gsap.to(panelClose.current, { duration: 0.5, opacity: 1 });
    } else {
      gsap.to(panelRef.current, { duration: 0.5, height: "0%" });
      gsap.to(panelClose.current, { duration: 0.5, opacity: 0 });
    }
  }, [openPanel]);

  return (
    <div className="h-screen relative overflow-hidden">
      <Header />
      <div className="h-screen w-screen">
        <img src="/Map.jpg" className="h-full w-full object-cover" alt="Map" />
      </div>
      <div className="h-screen flex flex-col justify-end absolute top-0 w-full">
        <div className="bg-white h-[33%] p-4 rounded-t-3xl relative">
          <h5 ref={panelClose} onClick={() => setOpenPanel(false)}>
            <i className="ri-arrow-down-wide-fill absolute top-4 right-4 text-2xl"></i>
          </h5>
          <h4 className="text-2xl font-bold">Find a Trip</h4>
          <form onSubmit={submitHandler}>
            <div className="line absolute h-16 w-1 bg-gray-800 top-[40%] left-7 rounded-full"></div>
            <input
              className="bg-[#eee] px-8 py-2 w-11/12 rounded-lg mt-5 font-bold"
              type="text"
              name="pick"
              placeholder="Add your pickup location"
              onClick={() => {
                setOpenPanel(true);
                setActiveField("pickup");
              }}
              value={pickup}
              onChange={pickupHandler}
            />
            <input
              className="bg-[#eee] px-8 py-2 w-11/12 rounded-lg mt-3 font-bold"
              type="text"
              name="drop"
              value={destination}
              onClick={() => {
                setOpenPanel(true);
                setActiveField("destination");
              }}
              onChange={destinationHandler}
              placeholder="Add your drop location"
            />
          </form>
          {pickup && destination && (
            <button
              onClick={findTrip}
              type="button"
              className="bg-[#ff7e00] px-8 py-2 w-11/12 rounded-lg mt-3 font-bold text-white"
            >
              Find a Trip
            </button>
          )}
        </div>
        {vehiclePanel && (
          <VehicleSuggestionpanel
            vehiclePanel={vehiclePanel}
            setVehiclePanel={setVehiclePanel}
            setConfirmVehicle={setConfirmVehicle}
            fare={fare}
            isLoading={isLoadingFare}
            setVehicleType={setVehicleType}
          />
        )}
        <ConfirmRide
          confirmVehicle={confirmVehicle}
          setConfirmVehicle={setConfirmVehicle}
          setLookingForDriver={setLookingForDriver}
          pickup={pickup}
          destination={destination}
          fare={fare}
          vehicleType={vehicleType}
          createRide={createRide}
          isLoading={isLoadingFare}
        />
        <div ref={panelRef} className="bg-white h-[0%]">
          <LocationSearch
            pickupSuggestion={pickupSuggestion}
            destinationSuggestion={destinationSuggestion}
            vehiclePanel={vehiclePanel}
            setVehiclePanel={setVehiclePanel}
            setOpenPanel={setOpenPanel}
            setPickup={setPickup}
            setDestination={setDestination}
            activeField={activeField}
            suggestions={activeField === "pickup" ? pickupSuggestion : destinationSuggestion}
            setPickupSuggestion={setPickupSuggestion}
            setDestinationSuggestion={setDestinationSuggestion}
          />
        </div>
        {lookingForDriver && (
          <LookingForDriver
            lookingForDriver={lookingForDriver}
            setLookingForDriver={setLookingForDriver}
            setWaitForDriver={setWaitForDriver}
            pickup={pickup}
            destination={destination}
            fare={fare}
            vehicleType={vehicleType}
            createRide={createRide}
          />
        )}
        {waitForDriver && (
          <WaitForDriver
            waitForDriver={waitForDriver}
            setWaitForDriver={setWaitForDriver}
            ride={confirmedRide}
          />
        )}
      </div>
    </div>
  );
};

export default Home;
