import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

export default function RequireActiveOrchard({ children }) {
  const activeOrchard = useSelector((state) => state.orchard.activeOrchard);
  const location = useLocation();

  // اگر باغ فعال انتخاب نشده، برو صفحه باغ من
  if (!activeOrchard) {
    return <Navigate to="/orchard" replace state={{ from: location }} />;
  }

  return children;
}
