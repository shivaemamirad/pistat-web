import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../modules/auth/authSlice";
import orchardReducer from "../modules/orchard/orchardSlice";
import irrigationReducer from "../modules/irrigation/irrigationSlice"; // ✅ اضافه شد

export const store = configureStore({
  reducer: {
    auth: authReducer,
    orchard: orchardReducer, // 👈 خیلی مهم
        irrigation: irrigationReducer, // ✅ اضافه شد

  },
});
