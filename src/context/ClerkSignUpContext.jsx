// ClerkSignUpContext.js
import { createContext, useContext, useState } from "react";
export const ClerkSignUpContext = createContext();
export const useClerkSignUp = () => useContext(ClerkSignUpContext);

export function ClerkSignUpProvider({ children }) {
  const [signUp, setSignUp] = useState(null);
  return (
    <ClerkSignUpContext.Provider value={{ signUp, setSignUp }}>
      {children}
    </ClerkSignUpContext.Provider>
  );
}
