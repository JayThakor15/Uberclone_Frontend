import React, { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";

// Create the Socket Context
export const SocketContext = createContext();

// Initialize the socket connection
const socket = io(import.meta.env.VITE_BASE_URL); // Use template literal without `${}` when accessing `import.meta.env`

const SocketProvider = ({ children }) => {
    useEffect(() => {
        // Handle connection and disconnection events
        socket.on("connect", () => {
            console.log("Connected to the server");
        });

        socket.on("disconnect", () => {
            console.log("Disconnected from the server");
        });

        // Clean up the connection when the component is unmounted
    }, []);

    // Provide the context to child components
    return (
        <SocketContext.Provider value={{ socket}}>
            {children}
        </SocketContext.Provider>
    );
};

// Custom hook to use the Socket Context
export const useSocket = () => useContext(SocketContext);

export default SocketProvider;
