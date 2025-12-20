import { createBrowserRouter, Navigate } from "react-router-dom";
import AppShell from "../layouts/AppShell";

// صفحات
import Dashboard from "../pages/Dashboard";
import Orchard from "../pages/Orchard";
import Irrigation from "../pages/Irrigation";
import IrrigationNew from "../pages/IrrigationNew";
import IrrigationDetails from "../pages/IrrigationDetails";
import IrrigationEdit from "../pages/IrrigationEdit";
import Tractors from "../pages/Tractors";
import Management from "../pages/Management";
import Login from "../pages/Login";

// گاردها
import RequireAuth from "../modules/auth/RequireAuth";
import RequireActiveOrchard from "../modules/orchard/RequireActiveOrchard";

export const router = createBrowserRouter([
  // ✅ مسیر ورود (بدون نیاز به لاگین)
  {
    path: "/auth/login",
    element: <Login />,
  },

  // ✅ مسیرهای داخل پنل
  {
    path: "/",
    element: (
      // ✅ همه صفحات پنل باید لاگین باشند
      <RequireAuth>
        {/* ✅ Layout فقط پوسته ثابت است: هدر + سایدبار + Outlet */}
        <AppShell />
      </RequireAuth>
    ),
    children: [
      // ✅ ریدایرکت صفحه اصلی پنل به داشبورد
      { index: true, element: <Navigate to="/dashboard" replace /> },

      // ✅ صفحات عمومی داخل پنل
      { path: "dashboard", element: <Dashboard /> },
      { path: "orchard", element: <Orchard /> },

      // ✅ آبیاری (وابسته به باغ فعال)
      {
        path: "irrigation",
        element: (
          <RequireActiveOrchard>
            <Irrigation />
          </RequireActiveOrchard>
        ),
      },

      // ✅ ساخت برنامه جدید آبیاری
      {
        path: "irrigation/new",
        element: (
          <RequireActiveOrchard>
            <IrrigationNew />
          </RequireActiveOrchard>
        ),
      },

      // ✅ جزئیات یک برنامه آبیاری
      {
        path: "irrigation/:id",
        element: (
          <RequireActiveOrchard>
            <IrrigationDetails />
          </RequireActiveOrchard>
        ),
      },

      // ✅ ویرایش یک برنامه آبیاری
      {
        path: "irrigation/:id/edit",
        element: (
          <RequireActiveOrchard>
            <IrrigationEdit />
          </RequireActiveOrchard>
        ),
      },

      // ✅ تراکتورها (وابسته به باغ فعال)
      {
        path: "tractors",
        element: (
          <RequireActiveOrchard>
            <Tractors />
          </RequireActiveOrchard>
        ),
      },

      // ✅ مدیریت (وابسته به باغ فعال)
      {
        path: "management",
        element: (
          <RequireActiveOrchard>
            <Management />
          </RequireActiveOrchard>
        ),
      },
    ],
  },
]);
