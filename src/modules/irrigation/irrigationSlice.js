import { createSlice } from "@reduxjs/toolkit";

/**
 * irrigationSlice
 * منبع داده مرکزی برنامه‌های آبیاری
 *
 * الان چون بک‌اند نداریم:
 * - داده‌ها تستی هستند
 * - اما در Redux نگهداری می‌شوند تا بین صفحات (لیست/جزئیات/ویرایش) مشترک باشند
 *
 * بعداً وقتی بک‌اند آماده شد:
 * - همین ساختار می‌ماند
 * - فقط به جای داده تستی، از API دریافت می‌کنیم
 */
const initialState = {
  // ⚠️ تستی: بعداً از بک‌اند می‌آید
  schedules: [
    {
      id: "1",
      title: "برنامه آبیاری صبح",
      pumpId: "p1",
      pumpName: "پمپ شماره ۱",
      plotId: "pl2",
      plotName: "قطعه ۲",
      status: "در حال اجرا",
      startAt: "۰۷:۳۰",
      endAt: "۰۸:۱۵",
      durationMin: 45,
      volumeM3: 12,
    },
    {
      id: "2",
      title: "آبیاری کرت‌های غربی",
      pumpId: "p2",
      pumpName: "پمپ شماره ۲",
      plotId: "pl1",
      plotName: "قطعه ۱",
      status: "در انتظار",
      startAt: "۱۲:۰۰",
      endAt: "۱۲:۴۰",
      durationMin: 40,
      volumeM3: 10,
    },
    {
      id: "3",
      title: "آبیاری عصر",
      pumpId: "p1",
      pumpName: "پمپ شماره ۱",
      plotId: "pl3",
      plotName: "قطعه ۳",
      status: "اتمام",
      startAt: "۱۶:۰۰",
      endAt: "۱۶:۳۰",
      durationMin: 30,
      volumeM3: 8,
    },
  ],
};

const irrigationSlice = createSlice({
  name: "irrigation",
  initialState,
  reducers: {
    /**
     * updateSchedule
     * ویرایش یک برنامه آبیاری و جایگزین کردن آیتم قبلی
     *
     * payload نمونه:
     * { id, title, pumpId, plotId, startAt, durationMin }
     */
    updateSchedule(state, action) {
      const payload = action.payload;

      const index = state.schedules.findIndex(
        (s) => s.id === String(payload.id)
      );

      // اگر آیتم پیدا نشد، هیچ کاری نکن
      if (index === -1) return;

      // جایگزینی آیتم قبلی با مقدارهای جدید
      state.schedules[index] = {
        ...state.schedules[index],
        ...payload,
      };
    },
  },
});

export const { updateSchedule } = irrigationSlice.actions;
export default irrigationSlice.reducer;
