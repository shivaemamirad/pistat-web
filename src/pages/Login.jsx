import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../modules/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { fetchMe } from "../modules/auth/authSlice";

export default function Login() {
  const [mobile, setMobile] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);

  async function handleLogin() {
    // ⚠️ تستی: چون بک‌اند هنوز API نداده
    const data = {
      mobile: mobile,
    };

    const result = await dispatch(login(data));

    if (login.fulfilled.match(result)) {
      dispatch(fetchMe()); // ⚠️ تستی: دریافت اطلاعات کاربر (فعلاً شبیه‌سازی)
      navigate("/dashboard");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm bg-white rounded p-6 shadow">
        <h1 className="text-xl font-bold mb-4">ورود به پیستاط</h1>

        <label className="block mb-2">شماره موبایل</label>
        <input
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="w-full border rounded p-2 mb-4"
          placeholder="مثلاً 0912..."
        />

        <button
          onClick={handleLogin}
          disabled={status === "loading"}
          className="w-full bg-green-900 text-white rounded p-2"
        >
          {status === "loading" ? "در حال ورود..." : "ورود"}
        </button>

        {error && <p className="text-red-600 mt-2">{error}</p>}
      </div>
    </div>
  );
}
