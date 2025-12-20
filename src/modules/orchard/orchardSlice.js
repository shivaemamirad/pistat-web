import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeOrchard: JSON.parse(
    localStorage.getItem("pistat_active_orchard")
  ) || null,

  // ⚠️ تستی: بعداً از بک‌اند می‌آید
  orchards: [],
};

const orchardSlice = createSlice({
  name: "orchard",
  initialState,
  reducers: {
    setActiveOrchard(state, action) {
      state.activeOrchard = action.payload;

      // ⚠️ تستی: نگهداری باغ فعال تا زمان اتصال به بک‌اند
      localStorage.setItem(
        "pistat_active_orchard",
        JSON.stringify(action.payload)
      );
    },

    clearActiveOrchard(state) {
      state.activeOrchard = null;
      localStorage.removeItem("pistat_active_orchard");
    },
  },
});

export const { setActiveOrchard, clearActiveOrchard } =
  orchardSlice.actions;

export default orchardSlice.reducer;
