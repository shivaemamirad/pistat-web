import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function StatCard({ title, value, hint }) {
  return (
    <div className="bg-white rounded shadow p-4 border">
      <div className="text-sm text-gray-600">{title}</div>
      <div className="text-2xl font-bold mt-1">{value}</div>
      {hint ? <div className="text-xs text-gray-500 mt-2">{hint}</div> : null}
    </div>
  );
}

function InfoBox({ title, text }) {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded p-4">
      <div className="font-semibold text-yellow-900">{title}</div>
      <div className="text-sm text-yellow-900 mt-2 leading-6">{text}</div>
    </div>
  );
}

function WarningBox({ title, text, actionText, onAction }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded p-4">
      <div className="font-semibold text-red-800">{title}</div>

      <div className="text-sm text-red-700 mt-2 leading-6">{text}</div>

      {actionText ? (
        <button
          onClick={onAction}
          className="mt-3 px-3 py-2 rounded bg-red-600 text-white text-sm"
        >
          {actionText}
        </button>
      ) : null}
    </div>
  );
}

function ScheduleCard({ item , onDetails}) {
  const statusStyle =
    item.status === "در حال اجرا"
      ? "bg-green-100 text-green-800"
      : item.status === "در انتظار"
      ? "bg-blue-100 text-blue-800"
      : "bg-gray-100 text-gray-800";

  return (
    <div className="bg-white rounded shadow p-4 border">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-semibold">{item.title}</div>
          <div className="text-sm text-gray-600 mt-1">
            پمپ: {item.pumpName} — قطعه: {item.plotName}
          </div>
        </div>

        <div className={`px-3 py-1 rounded text-sm ${statusStyle}`}>
          {item.status}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 text-sm">
        <div className="bg-gray-50 rounded p-2">
          <div className="text-gray-500">شروع</div>
          <div className="font-semibold mt-1">{item.startAt}</div>
        </div>

        <div className="bg-gray-50 rounded p-2">
          <div className="text-gray-500">پایان</div>
          <div className="font-semibold mt-1">{item.endAt}</div>
        </div>

        <div className="bg-gray-50 rounded p-2">
          <div className="text-gray-500">مدت</div>
          <div className="font-semibold mt-1">{item.durationMin} دقیقه</div>
        </div>

        <div className="bg-gray-50 rounded p-2">
          <div className="text-gray-500">حجم</div>
          <div className="font-semibold mt-1">{item.volumeM3} مترمکعب</div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
  onClick={onDetails}
  className="px-3 py-2 rounded bg-green-900 text-white"
>
  مشاهده جزئیات
  {/* ⚠️ اتصال به بک‌اند: جزئیات برنامه آبیاری از API گرفته می‌شود */}
</button>

        <button className="px-3 py-2 rounded bg-white border">
          ویرایش
          {/* ⚠️ اتصال به بک‌اند: ویرایش برنامه آبیاری از API انجام می‌شود */}
        </button>
      </div>
    </div>
  );
}

export default function Irrigation() {
  const activeOrchard = useSelector((state) => state.orchard.activeOrchard);
  const navigate = useNavigate();

  // اگر باغ فعال انتخاب نشده → فقط پیام راهنما نشان بده
  if (!activeOrchard) {
    return (
      <div className="w-full bg-white rounded p-6 shadow">
        <div className="text-xl font-bold mb-4">آبیاری</div>

        <WarningBox
          title="باغی انتخاب نشده است"
          text="برای مشاهده و مدیریت برنامه‌های آبیاری، ابتدا باید یک باغ را به عنوان باغ فعال انتخاب کنی. بعد از انتخاب باغ، تمام اطلاعات آبیاری مربوط به همان باغ نمایش داده می‌شود."
          actionText="رفتن به صفحه انتخاب باغ"
          onAction={() => navigate("/orchard")}
        />
      </div>
    );
  }

  // ⚠️ تستی: این آمار بعداً باید از بک‌اند بیاید
  // ⚠️ اتصال به بک‌اند: دریافت خلاصه وضعیت آبیاری باغ فعال
  const stats = {
    activePumps: 2,
    runningSchedules: 1,
    pendingSchedules: 2,
    finishedToday: 3,
  };

  // ⚠️ تستی: این لیست بعداً باید از بک‌اند بیاید
  // ⚠️ اتصال به بک‌اند: دریافت لیست برنامه‌های آبیاری بر اساس باغ فعال
  const schedules = [
    {
      id: 1,
      title: "برنامه آبیاری صبح",
      pumpName: "پمپ شماره ۱",
      plotName: "قطعه ۲",
      status: "در حال اجرا",
      startAt: "۰۷:۳۰",
      endAt: "۰۸:۱۵",
      durationMin: 45,
      volumeM3: 12,
    },
    {
      id: 2,
      title: "آبیاری کرت‌های غربی",
      pumpName: "پمپ شماره ۲",
      plotName: "قطعه ۱",
      status: "در انتظار",
      startAt: "۱۲:۰۰",
      endAt: "۱۲:۴۰",
      durationMin: 40,
      volumeM3: 10,
    },
    {
      id: 3,
      title: "آبیاری عصر",
      pumpName: "پمپ شماره ۱",
      plotName: "قطعه ۳",
      status: "اتمام",
      startAt: "۱۶:۰۰",
      endAt: "۱۶:۳۰",
      durationMin: 30,
      volumeM3: 8,
    },
  ];

  return (
    <div className="w-full">
      {/* عنوان صفحه */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xl font-bold">آبیاری</div>
          <div className="text-sm text-gray-600 mt-1">
            {activeOrchard ? `باغ فعال: ${activeOrchard.name}` : "باغ فعال انتخاب نشده"}
          </div>
        </div>

        <button
          onClick={() => navigate("/irrigation/new")}
          className="px-4 py-2 rounded bg-green-900 text-white"
        >
          برنامه جدید
          {/* ⚠️ اتصال به بک‌اند: ساخت برنامه آبیاری جدید */}
        </button>
      </div>

      {/* باکس راهنما برای کاربر */}
      <div className="mb-4">
        <InfoBox
          title="راهنمای سریع"
          text="برای شروع، اول یک برنامه آبیاری بساز. سپس پمپ، قطعه و زمان‌بندی را انتخاب کن. بعد از فعال شدن برنامه، وضعیت آن در همین صفحه نمایش داده می‌شود."
        />
      </div>

      {/* کارت‌های وضعیت */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="پمپ‌های فعال"
          value={stats.activePumps}
          hint="پمپ‌هایی که در سیستم تعریف و آماده هستند"
        />
        <StatCard
          title="در حال اجرا"
          value={stats.runningSchedules}
          hint="برنامه‌هایی که همین الان فعال‌اند"
        />
        <StatCard
          title="در انتظار"
          value={stats.pendingSchedules}
          hint="برنامه‌هایی که در صف اجرا هستند"
        />
        <StatCard
          title="اتمام امروز"
          value={stats.finishedToday}
          hint="برنامه‌هایی که امروز تمام شده‌اند"
        />
      </div>

      {/* لیست برنامه‌ها */}
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold">برنامه‌های آبیاری</div>

        <div className="text-sm text-gray-600">
          {/* ⚠️ اتصال به بک‌اند: فیلتر وضعیت */}
          فیلتر: همه
        </div>
      </div>

      <div className="grid gap-4">
        {schedules.map((item) => (
  <ScheduleCard
    key={item.id}
    item={item}
    onDetails={() => navigate(`/irrigation/${item.id}`)}
  />
))}

      </div>
    </div>
  );
}

