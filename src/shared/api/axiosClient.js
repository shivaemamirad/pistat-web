import axios from "axios";
import store from "@/app/store";
import { logout } from "@/modules/auth/authSlice";

// این فایل فقط یک مسئولیت دارد:
// "یک درگاه واحد برای همه درخواست‌های API"

const axiosClient = axios.create({
  baseURL: "https://api.example.com",
  // ⚠️ تستی: این آدرس را باید با آدرس واقعی API لاراول جایگزین کنی
  timeout: 15000,
});

// 1) قبل از ارسال هر درخواست: اگر توکن داریم، خودکار بفرست
axiosClient.interceptors.request.use(
  (config) => {
    const token = store.getState().auth.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 2) بعد از گرفتن پاسخ: اگر 401 بود یعنی توکن مشکل دارد → logout خودکار
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      store.dispatch(logout());
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
