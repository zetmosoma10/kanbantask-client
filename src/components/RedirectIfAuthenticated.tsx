import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const RedirectIfAuthenticated = () => {
  const [authState, setAuthState] = useState("");
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("kanban_token");

    if (token) {
      setAuthState(token);
    } else {
      setAuthState("");
    }
  }, [authState]);

  if (authState) {
    const prevPage = location.state?.from?.pathname || "/";
    return <Navigate to={prevPage} replace />;
  }

  return <Outlet />;
};

export default RedirectIfAuthenticated;
