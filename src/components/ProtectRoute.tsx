import { Navigate, Outlet } from "react-router-dom";
import useStore from "../store/store";

const ProtectRoute = () => {
  const token = useStore((s) => s.token);
  console.log(token);

  if (!token) {
    const message = encodeURIComponent("You should login first");
    return <Navigate to={`/login?message=${message}`} replace />;
  }

  return <Outlet />;
};

export default ProtectRoute;
