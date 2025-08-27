import React, { useRef, useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { BiHomeAlt } from "react-icons/bi";
import CaptionDetails from "../components/CaptionDetails";
import Ridingpopup from "../components/Ridingpopup";
import ConfirmRidepopup from "../components/ConfirmRidepopup";
import { SocketContext } from "../context/SocketContext";
import { CaptionDataContext } from "../context/CaptionContext";
import axios from "axios";

const CaptionHome = () => {
  // State to control visibility of popups
  const [ridePopupPanel, setRidePopupPanel] = useState(false); // Initially set to false
  const [confirmRidePopup, setConfirmRidePopup] = useState(false);

  // References for popup animations
  const ridePopupPanelRef = useRef(null);
  const confirmRidePopupRef = useRef(null);

  // Contexts for socket connection and caption data
  const { socket } = useContext(SocketContext);
  const { caption } = useContext(CaptionDataContext);

  // State to hold ride data
  const [ride, setRide] = useState(null);
  const [rideUser, setRideUser] = useState(null);

  // Emit "join" event for the caption on mount
  useEffect(() => {
    if (caption && caption._id) {
      socket.emit("join", { userId: caption._id, userType: "caption" });
    } else {
      console.error("Caption data is undefined or missing '_id'");
    }

    // Update location every 5 seconds
    const locationInterval = setInterval(() => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          socket.emit("update-location-caption", {
            userId: caption._id,
            location: {
              ltd: position.coords.latitude,
              lng: position.coords.longitude,
            },
          });
        });
      }
    }, 5000); // Interval in milliseconds

    // Cleanup the interval on unmount
    return () => clearInterval(locationInterval);
  }, [caption, socket]);

  // Listen for "new-ride" events and handle them
  useEffect(() => {
    socket.on("new-ride", (data) => {
      console.log("New ride request:", data);
      setRide(data.ride || null); // Set the new ride data
      setRideUser(data.rideUser || null); // Set the ride user data
      setRidePopupPanel(true); // Open the popup when a new ride is received
    });

    // Cleanup listener
    return () => {
      socket.off("new-ride");
    };
  }, [socket]);

  // Confirm ride request
  async function confirmRide() {
    try {
      // Make the POST request
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/rides/confirm-ride`,
        {
          rideId: ride?._id, // Assuming `ride` object has an `_id` field
          captionId: caption._id,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`, // Include token if required
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Ride confirmed successfully:", response.data);

      // Update UI state
      setRidePopupPanel(false); // Close the ride popup
      setConfirmRidePopup(true); // Open the confirm ride popup
    } catch (error) {
      console.error("Error confirming ride:", error);

      // Optional: Display an error message to the user
      alert("Failed to confirm the ride. Please try again.");
    }
  }

  // GSAP animation for ride popup panel
  useGSAP(() => {
    if (ridePopupPanelRef.current) {
      gsap.to(ridePopupPanelRef.current, {
        y: ridePopupPanel ? 0 : "100%",
        duration: 0.5,
        ease: "power1.out",
      });
    }
  }, [ridePopupPanel]);

  // GSAP animation for confirm ride popup
  useGSAP(() => {
    if (confirmRidePopupRef.current) {
      gsap.to(confirmRidePopupRef.current, {
        y: confirmRidePopup ? 0 : "100%",
        duration: 0.5,
        ease: "power1.out",
      });
    }
  }, [confirmRidePopup]);

  // Handle case where caption data is missing or invalid
  if (!caption || !caption._id) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading or missing caption data...
      </div>
    );
  }

  return (
    <div className="h-screen">
      {/* Header and home button */}
      <div>
        <img
          src="/Picsart_24-12-11_22-12-07-121.png"
          className="absolute w-1/4 py-7 ml-5"
          alt="Caption Logo"
        />
        <Link className="fixed bg-white rounded-full" to="/caption-home">
          <BiHomeAlt className="fixed top-7 bg-white rounded-full p-1 right-4 text-4xl" />
        </Link>
      </div>

      {/* Map section */}
      <div className="h-3/5">
        <img src="/Map.jpg" className="h-full w-full object-cover" alt="Map" />
      </div>

      {/* Caption details section */}
      <div className="h-2/5">
        <CaptionDetails />
      </div>

      {/* Ride popup panel */}
      <div
        ref={ridePopupPanelRef}
        className="fixed w-full z-10 bottom-0 bg-white rounded-t-2xl flex justify-between"
      >
        {ridePopupPanel && rideUser && (
          <Ridingpopup
            ride={ride}
            rideUser={rideUser}
            setRidePopupPanel={setRidePopupPanel}
            setConfirmRidePopup={setConfirmRidePopup}
            confirmRide={confirmRide}
          />
        )}
      </div>

      {/* Confirm ride popup */}
      <div
        ref={confirmRidePopupRef}
        className="fixed w-full z-10 bottom-0 bg-white rounded-t-2xl flex justify-between"
      >
        {confirmRidePopup && (
          <ConfirmRidepopup
            setRidePopupPanel={setRidePopupPanel}
            setConfirmRidePopup={setConfirmRidePopup}
            ride={ride}
            rideUser={rideUser}
          />
        )}
      </div>
    </div>
  );
};

export default CaptionHome;
