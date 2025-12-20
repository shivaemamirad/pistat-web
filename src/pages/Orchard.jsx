import { useDispatch, useSelector } from "react-redux";
import { setActiveOrchard } from "../modules/orchard/orchardSlice";

export default function Orchard() {
  const dispatch = useDispatch();
  const activeOrchard = useSelector((state) => state.orchard.activeOrchard);

  // ⚠️ تستی: این لیست بعداً باید از بک‌اند بیاید
  // ⚠️ اتصال به بک‌اند: اینجا باید API لیست باغ‌ها صدا زده شود
  const orchards = [
    { id: 1, name: "باغ سیب شمالی", area: 12.5, crop: "سیب" },
    { id: 2, name: "باغ انگور جنوبی", area: 8.2, crop: "انگور" },
    { id: 3, name: "باغ گردو غربی", area: 5.1, crop: "گردو" },
  ];

  function handleSelect(orchard) {
    dispatch(setActiveOrchard(orchard));
  }

  return (
    <div className="w-full bg-white rounded p-4 shadow">
      <div className="text-lg font-bold mb-4">باغ من</div>

      <div className="text-sm text-gray-700 mb-4">
        {activeOrchard ? (
          <span>
            باغ فعال: <b>{activeOrchard.name}</b>
          </span>
        ) : (
          <span>باغ فعال انتخاب نشده است.</span>
        )}
      </div>

      <div className="space-y-3">
        {orchards.map((o) => (
          <div
            key={o.id}
            className="border rounded p-3 flex items-center justify-between"
          >
            <div>
              <div className="font-semibold">{o.name}</div>
              <div className="text-sm text-gray-600">
                محصول: {o.crop} — مساحت: {o.area} هکتار
              </div>
            </div>

            <button
              onClick={() => handleSelect(o)}
              className="px-3 py-2 rounded bg-green-900 text-white"
            >
              انتخاب
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
