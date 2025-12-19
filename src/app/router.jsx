import { createBrowserRouter, Navigate } from "react-router-dom";
import AppShell from "../layouts/AppShell";

import Dashboard from "../pages/Dashboard";
import Orchard from "../pages/Orchard";
import Irrigation from "../pages/Irrigation";
import Tractors from "../pages/Tractors";
import Management from "../pages/Management";
import Login from "../pages/Login";

import RequireAuth from "../modules/auth/RequireAuth";

export const router = createBrowserRouter([
  {
    path: "/auth/login",
    element: <Login />,
  },

  {
    path: "/",
    element: (
      <RequireAuth>
        <AppShell />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "orchard", element: <Orchard /> },
      { path: "irrigation", element: <Irrigation /> },
      { path: "tractors", element: <Tractors /> },
      { path: "management", element: <Management /> },
    ],
  },
]);
