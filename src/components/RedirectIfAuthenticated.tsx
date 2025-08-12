import { Navigate, Outlet, useLocation } from "react-router-dom";
import useStore from "../store/store";

const RedirectIfAuthenticated = () => {
  const token = useStore((s) => s.token);
  const location = useLocation();

  if (token) {
    const prevPage = location.state?.from?.pathname || "/";
    return <Navigate to={prevPage} replace />;
  }

  return <Outlet />;
};

export default RedirectIfAuthenticated;
