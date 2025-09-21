import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

import Dashboard from "./pages/Dashboard";

import CheckStatus from "./pages/CheckStatus";
import CreatePayment from "./pages/CreatePayment";
import Login from "./pages/Login";

const router = createBrowserRouter([
  { path: "/", element: <Dashboard /> },
  //{ path: "/school/:schoolId", element: <SchoolTransactions /> },
  { path: "/status", element: <CheckStatus /> },
  { path: "/create-payment", element: <CreatePayment /> },
  { path: "/login", element: <Login /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
