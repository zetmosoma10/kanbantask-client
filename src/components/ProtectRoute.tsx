import { Outlet, useNavigate, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

const ProtectRoute = () => {
  const [authState, setAuthState] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("kanban_token");

    if (token) {
      setAuthState(token);
    } else {
      setAuthState("");
    }
  }, [authState]);

  if (!authState) {
    const message = encodeURIComponent("You should login first");
    return <Navigate to="/login" state={message} />;
  }

  return <Outlet />;
};

export default ProtectRoute;
