import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ColumnGrid from "./components/columns/ColumnGrid";
import ProtectRoute from "./components/ProtectRoute";
import Profile from "./pages/Profile";
import NotFoundPage from "./pages/NotFoundPage";
import RedirectIfAuthenticated from "./components/RedirectIfAuthenticated";

const router = createBrowserRouter([
  {
    element: <ProtectRoute />,
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          {
            path: "board/:id",
            element: <ColumnGrid />,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectRoute />,
    children: [
      {
        path: "/profile",
        element: <Profile />,
      },
    ],
  },
  {
    element: <RedirectIfAuthenticated />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "/reset-password",
        element: <ResetPassword />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export default router;
