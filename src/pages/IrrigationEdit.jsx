import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { updateSchedule } from "../modules/irrigation/irrigationSlice";

/**
 * IrrigationEdit
 * صفحه ویرایش برنامه آبیاری
 *
 * نکته:
 * - فعلاً بک‌اند نداریم
 * - پس برنامه را از Redux (دیتای تستی مرکزی) می‌خوانیم
 * - بعد از ذخیره، همان برنامه در Redux آپدیت می‌شود
 */
export default function IrrigationEdit() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ گرفتن id از مسیر
  // مثال: /irrigation/1/edit
  const { id } = useParams();

  // ✅ باغ فعال از Redux
  const activeOrchard = useSelector((state) => state.orchard.activeOrchard);

  // ✅ لیست برنامه‌های آبیاری از Redux
  const schedules = useSelector((state) => state.irrigation.schedules);

  // ✅ پیدا کردن برنامه با id
  const item = schedules.find((x) => x.id === String(id));

/*
یادداشت برای مرحله اتصال به بک‌اند

الان state های فرم با مقدار اولیه item ساخته می‌شوند.
مثال:
useState(item.title)

این یعنی اگر در آینده item بعد از رندر اول تغییر کند
(مثلاً با گرفتن دیتا از API یا تغییر id بدون خروج از صفحه)،
این state ها خودشان خودکار آپدیت نمی‌شوند.

راه حل اصولی در مرحله اتصال به بک‌اند:
- وقتی item از API آمد، با useEffect فرم را با item سینک کنیم.
- یا به جای چند useState، از یک state واحد (formState) استفاده کنیم و آن را در useEffect ست کنیم.

فعلاً چون دیتا تستی است و کاربر با navigate از صفحه خارج می‌شود،
مشکل عملی نداریم و انجامش را می‌گذاریم برای مرحله API.
*/
  // ⚠️ تستی: گزینه‌ها فعلاً دستی هستند
  // ⚠️ اتصال به بک‌اند: دریافت پمپ‌ها بر اساس باغ فعال
  const pumps = useMemo(
    () => [
      { id: "p1", name: "پمپ شماره ۱" },
      { id: "p2", name: "پمپ شماره ۲" },
    ],
    []
  );

  // ⚠️ تستی: گزینه‌ها فعلاً دستی هستند
  // ⚠️ اتصال به بک‌اند: دریافت قطعه‌ها بر اساس باغ فعال
  const plots = useMemo(
    () => [
      { id: "pl1", name: "قطعه ۱" },
      { id: "pl2", name: "قطعه ۲" },
      { id: "pl3", name: "قطعه ۳" },
    ],
    []
  );

  // ✅ اگر id اشتباه بود یا برنامه پیدا نشد
  if (!item) {
    return (
      <div className="w-full bg-white rounded shadow p-6">
        <div className="text-xl font-bold">ویرایش برنامه آبیاری</div>

        <div className="text-sm text-gray-600 mt-2">
          برنامه‌ای با این شناسه پیدا نشد.
        </div>

        <button
          onClick={() => navigate("/irrigation")}
          className="mt-4 px-4 py-2 rounded bg-green-900 text-white"
        >
          برگشت به آبیاری
        </button>
      </div>
    );
  }

  // ✅ state های فرم
  // نکته: مقدار اولیه از item می‌آید
  const [title, setTitle] = useState(item.title);
  const [pumpId, setPumpId] = useState(item.pumpId || "");
  const [plotId, setPlotId] = useState(item.plotId || "");
  const [startAt, setStartAt] = useState(item.startAt || "");
  const [durationMin, setDurationMin] = useState(String(item.durationMin ?? ""));

  // ✅ کنترل فعال بودن دکمه ذخیره
  const canSubmit = title && pumpId && plotId && startAt && durationMin;

  function handleCancel() {
    // ✅ برگشت به صفحه جزئیات
    navigate(`/irrigation/${id}`);
  }

  function handleSubmit() {
  // ✅ پیدا کردن اسم پمپ و قطعه براساس انتخاب کاربر
  // چون در UI جزئیات از pumpName و plotName استفاده می‌شود
  const selectedPump = pumps.find((p) => p.id === pumpId);
  const selectedPlot = plots.find((p) => p.id === plotId);

  const pumpName = selectedPump ? selectedPump.name : "";
  const plotName = selectedPlot ? selectedPlot.name : "";

  // ⚠️ اتصال به بک‌اند: اینجا باید درخواست ویرایش برنامه ارسال شود
  // مثال آینده:
  // PATCH /api/irrigation-schedules/:id
  dispatch(
    updateSchedule({
      id: String(id),
      title,
      pumpId,
      pumpName,
      plotId,
      plotName,
      startAt,
      durationMin: Number(durationMin),
    })
  );

  // ✅ بعد از ذخیره، برگرد به جزئیات
  navigate(`/irrigation/${id}`);
}


  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xl font-bold">ویرایش برنامه آبیاری</div>

          <div className="text-sm text-gray-600 mt-1">
            {activeOrchard
              ? `باغ فعال: ${activeOrchard.name}`
              : "باغ فعال انتخاب نشده"}
          </div>

          <div className="text-sm text-gray-600 mt-1">شناسه برنامه: {id}</div>
        </div>

        <button
          onClick={handleCancel}
          className="px-3 py-2 rounded bg-white border"
        >
          برگشت
        </button>
      </div>

      {/* Guide */}
      <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-4">
        <div className="font-semibold text-blue-900">راهنمای ویرایش</div>
        <div className="text-sm text-blue-900 mt-2 leading-6">
          تغییرات را اعمال کن و سپس ذخیره را بزن. فعلاً این تغییرات در Redux ذخیره
          می‌شود. بعداً با اتصال به بک‌اند، همین اطلاعات به سرور ارسال خواهد شد.
        </div>
      </div>

      {/* Form */}
      <div className="grid gap-4">
        <div className="bg-white rounded shadow border p-4">
          <div className="font-semibold">عنوان برنامه</div>
          <div className="text-sm text-gray-600 mt-1">
            یک نام کوتاه برای شناسایی برنامه
          </div>

          <div className="mt-3">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="مثلاً آبیاری صبح قطعه ۲"
            />
          </div>
        </div>

        <div className="bg-white rounded shadow border p-4">
          <div className="font-semibold">انتخاب پمپ</div>
          <div className="text-sm text-gray-600 mt-1">
            پمپی که این برنامه با آن اجرا می‌شود
          </div>

          <div className="mt-3">
            <select
              value={pumpId}
              onChange={(e) => setPumpId(e.target.value)}
              className="w-full border rounded p-2 bg-white"
            >
              <option value="">پمپ را انتخاب کن</option>
              {pumps.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-white rounded shadow border p-4">
          <div className="font-semibold">انتخاب قطعه</div>
          <div className="text-sm text-gray-600 mt-1">
            قطعه‌ای که آبیاری روی آن انجام می‌شود
          </div>

          <div className="mt-3">
            <select
              value={plotId}
              onChange={(e) => setPlotId(e.target.value)}
              className="w-full border rounded p-2 bg-white"
            >
              <option value="">قطعه را انتخاب کن</option>
              {plots.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-white rounded shadow border p-4">
          <div className="font-semibold">زمان شروع</div>
          <div className="text-sm text-gray-600 mt-1">
            ساعت شروع برنامه را وارد کن
          </div>

          <div className="mt-3">
            <input
              value={startAt}
              onChange={(e) => setStartAt(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="مثلاً 07:30"
            />
            {/* ⚠️ بعداً می‌شود time picker گذاشت */}
          </div>
        </div>

        <div className="bg-white rounded shadow border p-4">
          <div className="font-semibold">مدت زمان (دقیقه)</div>
          <div className="text-sm text-gray-600 mt-1">
            چند دقیقه آبیاری انجام شود
          </div>

          <div className="mt-3">
            <input
              value={durationMin}
              onChange={(e) => setDurationMin(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="مثلاً 45"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={`px-4 py-2 rounded text-white ${
              canSubmit ? "bg-green-900" : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            ذخیره تغییرات
            {/* ⚠️ اتصال به بک‌اند: این دکمه باید API update را صدا بزند */}
          </button>

          <button
            onClick={handleCancel}
            className="px-4 py-2 rounded bg-white border"
          >
            انصراف
          </button>

          {!canSubmit ? (
            <div className="text-sm text-gray-600">
              برای فعال شدن دکمه ذخیره، همه فیلدها را کامل کن.
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
