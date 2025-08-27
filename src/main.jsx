import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import UserContext from "./context/UserContext";
import CaptionContext from "./context/CaptionContext.jsx";
import SocketProvider from "./context/SocketContext.jsx";
import { ClerkProvider } from "@clerk/clerk-react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserContext>
      <CaptionContext>
        <SocketProvider>
          <BrowserRouter>
            <ClerkProvider
              publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}
            >
              <App />
            </ClerkProvider>
          </BrowserRouter>
        </SocketProvider>
      </CaptionContext>
    </UserContext>
  </StrictMode>
);
