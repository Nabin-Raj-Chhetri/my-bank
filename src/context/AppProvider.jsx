import { useState } from "react";
import { AppContext } from "./AppContext";

export default function AppProvider({ children }) {
  const [enrolled, setEnrolled] = useState([]);

  const enroll = (course) => {
    setEnrolled((prev) => [...prev, course]);
  };

  return <AppContext.Provider value={{ enrolled, enroll }}>{children}</AppContext.Provider>;
}
