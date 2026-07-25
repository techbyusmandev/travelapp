import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { TripProvider } from "./Context/TripsContext.jsx";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./Context/userAuthContent.jsx";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <TripProvider>
      <Toaster position="top-center" />
      <App />
    </TripProvider>
    ,
  </AuthProvider>,
);
