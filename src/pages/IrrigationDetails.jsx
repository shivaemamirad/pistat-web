import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

/**
 * Badge
 * نمایش وضعیت برنامه آبیاری به صورت برچسب رنگی
 */
function Badge({ children, variant = "gray" }) {
  const style =
    variant === "green"
      ? "bg-green-100 text-green-800"
      : variant === "blue"
      ? "bg-blue-100 text-blue-800"
      : "bg-gray-100 text-gray-800";

  return (
    <span className={`px-3 py-1 rounded text-sm ${style}`}>{children}</span>
  );
}

/**
 * Row
 * نمایش یک ردیف کلید/مقدار برای اطلاعات برنامه
 */
function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b py-3">
      <div className="text-sm text-gray-600">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  );
}

export default function IrrigationDetails() {
  const navigate = useNavigate();

  // ✅ پارامتر مسیر برای پیدا کردن برنامه
  // مثال: /irrigation/1
  const { id } = useParams();

  // ✅ باغ فعال از Redux می‌آید
  const activeOrchard = useSelector((state) => state.orchard.activeOrchard);

  // ⚠️ تستی: فعلاً دیتا را دستی می‌سازیم
  // ⚠️ اتصال به بک‌اند: اینجا باید با id از API جزئیات برنامه را بگیریم
  const schedules = useSelector((state) => state.irrigation.schedules);


  // ✅ پیدا کردن برنامه با id
  const item = schedules.find((x) => x.id === String(id));

  // ✅ اگر id اشتباه بود یا برنامه پیدا نشد
  if (!item) {
    return (
      <div className="w-full bg-white rounded shadow p-6">
        <div className="text-xl font-bold">جزئیات برنامه آبیاری</div>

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

  // ✅ تعیین رنگ Badge براساس وضعیت
  const statusVariant =
    item.status === "در حال اجرا"
      ? "green"
      : item.status === "در انتظار"
      ? "blue"
      : "gray";

  function handlePause() {
    // ⚠️ تستی
    // ⚠️ اتصال به بک‌اند: توقف برنامه
    console.log("PAUSE SCHEDULE (TEST):", item.id);
  }

  function handleResume() {
    // ⚠️ تستی
    // ⚠️ اتصال به بک‌اند: ادامه برنامه
    console.log("RESUME SCHEDULE (TEST):", item.id);
  }

  function handleStop() {
    // ⚠️ تستی
    // ⚠️ اتصال به بک‌اند: پایان دادن/لغو برنامه
    console.log("STOP SCHEDULE (TEST):", item.id);
  }

  function handleEdit() {
    // ✅ رفتن به صفحه ویرایش همین برنامه
    // مسیر: /irrigation/:id/edit
    navigate(`/irrigation/${item.id}/edit`);
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xl font-bold">جزئیات برنامه آبیاری</div>

          <div className="text-sm text-gray-600 mt-1">
            {activeOrchard
              ? `باغ فعال: ${activeOrchard.name}`
              : "باغ فعال انتخاب نشده"}
          </div>
        </div>

        <button
          onClick={() => navigate("/irrigation")}
          className="px-3 py-2 rounded bg-white border"
        >
          برگشت
        </button>
      </div>

      {/* Card */}
      <div className="bg-white rounded shadow border p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-lg font-bold">{item.title}</div>

            <div className="text-sm text-gray-600 mt-1">
              پمپ: {item.pumpName} — قطعه: {item.plotName}
            </div>

            <div className="text-sm text-gray-600 mt-1">
              شناسه برنامه: {item.id}
            </div>
          </div>

          <Badge variant={statusVariant}>{item.status}</Badge>
        </div>

        {/* Details rows */}
        <div className="mt-4">
          <Row label="زمان شروع" value={item.startAt} />
          <Row label="زمان پایان" value={item.endAt} />
          <Row label="مدت" value={`${item.durationMin} دقیقه`} />
          <Row label="حجم" value={`${item.volumeM3} مترمکعب`} />
        </div>

        {/* Actions */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            onClick={handlePause}
            className="px-3 py-2 rounded bg-white border"
          >
            توقف موقت
            {/* ⚠️ اتصال به بک‌اند */}
          </button>

          <button
            onClick={handleResume}
            className="px-3 py-2 rounded bg-green-900 text-white"
          >
            ادامه
            {/* ⚠️ اتصال به بک‌اند */}
          </button>

          <button
            onClick={handleEdit}
            className="px-3 py-2 rounded bg-white border"
          >
            ویرایش
            {/* ⚠️ اتصال به بک‌اند: ذخیره در صفحه ویرایش انجام می‌شود */}
          </button>

          <button
            onClick={handleStop}
            className="px-3 py-2 rounded bg-red-600 text-white"
          >
            پایان برنامه
            {/* ⚠️ اتصال به بک‌اند */}
          </button>
        </div>
      </div>
    </div>
  );
}
