import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../modules/auth/authSlice";
import { useSelector } from "react-redux";


function MenuItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block p-2 rounded transition no-underline text-white ${
          isActive ? "bg-green-800" : "hover:bg-green-800"
        }`
      }
    >
      {label}
    </NavLink>
  );
}

export default function AppShell() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const activeOrchard = useSelector((state) => state.orchard.activeOrchard); // ⚠️ فعلاً UI، بعداً از بک‌اند


  function handleLogout() {
    dispatch(logout());
    navigate("/auth/login");
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-green-900 text-white p-4">
        <div className="text-xl font-bold">پیستاط</div>
        {/* ⚠️ فعلاً تستی: نمایش باغ فعال. بعداً از بک‌اند + انتخاب باغ پر می‌شود */}
<div className="mt-2 text-sm opacity-90">
  {activeOrchard ? `باغ فعال: ${activeOrchard.name}` : "باغی انتخاب نشده"}
</div>

        <nav className="mt-6 space-y-2">
          <MenuItem to="/dashboard" label="داشبورد" />
          <MenuItem to="/orchard" label="باغ من" />
          <MenuItem to="/irrigation" label="آبیاری" />
          <MenuItem to="/tractors" label="تراکتور" />
          <MenuItem to="/management" label="مدیریت" />
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="h-14 bg-white shadow flex items-center px-4 justify-between">
  <div className="font-semibold">
    پیستاط
    {user?.name ? (
      <span className="ml-3 text-sm text-gray-600">
        خوش آمدی، {user.name}
      </span>
    ) : null}
  </div>

  <button
    onClick={handleLogout}
    className="px-3 py-2 rounded bg-red-600 text-white"
  >
    خروج
  </button>
</header>


        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
