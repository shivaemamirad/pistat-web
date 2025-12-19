import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function RequireAuth({ children }) {
  const token = useSelector((state) => state.auth.token);
  const location = useLocation();

  if (!token) {
    // کاربر توکن ندارد، پس نباید وارد صفحات داخلی شود
    return <Navigate to="/auth/login" replace state={{ from: location }} />;
  }

  // اگر توکن هست، همان چیزی که داخل RequireAuth گذاشتی نمایش داده می‌شود
  return children;
}
