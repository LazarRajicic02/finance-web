import { createBrowserRouter } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AuthLayout from "./layouts/AuthLayout";
import AppLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import AccountsList from "./components/accounts/AccountsList";

const router = createBrowserRouter([
  {
    element: <AuthLayout />, // Layout za login/register
    children: [
      { path: "/", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },
  {
    element: (
      <ProtectedRoute>
        <AppLayout /> {/* Layout za ulogovane korisnike */}
      </ProtectedRoute>
    ),
    children: [
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/accounts", element: <AccountsList /> },
      // kasnije ovde dodamo accounts i transactions
    ],
  },
]);

export default router;
