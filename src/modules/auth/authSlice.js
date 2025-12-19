import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginRequest } from "./authService";
import { getMeRequest } from "./userService";


/*
  وضعیت اولیه احراز هویت
  ---------------------
  status و error اضافه شده‌اند
  تا بفهمیم ورود در چه حالتی است
*/
const initialState = {
  token: localStorage.getItem("pistat_token") || null,
  user: null,          // اضافه شد: اطلاعات کاربر
  status: "idle",      // اضافه شد: وضعیت ورود
  error: null,         // اضافه شد: خطای احتمالی
};

/*
  عملیات ورود (غیرهمزمان)
  ----------------------
  این تنها مسیر ورود به سیستم است
*/
export const login = createAsyncThunk(
  "auth/login",
  async (data, thunkAPI) => {
    try {
      const result = await loginRequest(data);
      return result; // باید { token, user } برگرداند
    } catch (error) {
      return thunkAPI.rejectWithValue("خطا در ورود");
    }
  }
);


export const fetchMe = createAsyncThunk(
  "auth/fetchMe",
  async (_, thunkAPI) => {
    try {
      const user = await getMeRequest();
      return user;
    } catch (error) {
      return thunkAPI.rejectWithValue("خطا در دریافت اطلاعات کاربر");
    }
  }
);


const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    /*
      ⛔ این reducer دیگر لازم نیست
      چون ورود فقط باید از thunk انجام شود
      اگر نگهش داریم، دوباره گیج‌کننده می‌شود
    */
    // setToken(state, action) {
    //   state.token = action.payload;
    //   localStorage.setItem("pistat_token", action.payload);
    // },

    /*
      خروج کاربر
      ----------
      این بخش درست است و باقی می‌ماند
    */
    logout(state) {
      state.token = null;
      state.user = null;
      state.status = "idle";
      state.error = null;
      localStorage.removeItem("pistat_token");
    },
  },

  /*
    واکنش به نتیجه عملیات ورود
    --------------------------
    این بخش قبلاً وجود نداشت و باید اضافه شود
  */
  extraReducers: (builder) => {
    builder

    .addCase(fetchMe.pending, (state) => {
  state.status = "loading";
  state.error = null;
})
.addCase(fetchMe.fulfilled, (state, action) => {
  state.status = "succeeded";
  state.user = action.payload;
})
.addCase(fetchMe.rejected, (state, action) => {
  state.status = "failed";
  state.error = action.payload;
})

      .addCase(login.pending, (state) => {
        state.status = "loading"; // در حال ورود
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded"; // ورود موفق
        state.token = action.payload.token;
        state.user = action.payload.user;

        // ذخیره توکن در مرورگر (واقعی، نه تستی)
        localStorage.setItem("pistat_token", action.payload.token);
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed"; // ورود ناموفق
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
