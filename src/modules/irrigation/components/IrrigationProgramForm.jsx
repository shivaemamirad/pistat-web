import { useMemo, useState } from "react";
import Field from "./Field";
import Select from "./Select";

export default function IrrigationProgramForm({
  mode, // "create" | "edit"
  activeOrchard,
  pumps,
  plots,
  initialValues,
  onSubmit,
  onCancel,
}) {
  const safeInitial = useMemo(
    () => ({
      title: initialValues?.title ?? "",
      pumpId: initialValues?.pumpId ?? "",
      plotId: initialValues?.plotId ?? "",
      startAt: initialValues?.startAt ?? "",
      durationMin:
        initialValues?.durationMin !== undefined
          ? String(initialValues.durationMin)
          : "",
    }),
    [initialValues]
  );

  const [title, setTitle] = useState(safeInitial.title);
  const [pumpId, setPumpId] = useState(safeInitial.pumpId);
  const [plotId, setPlotId] = useState(safeInitial.plotId);
  const [startAt, setStartAt] = useState(safeInitial.startAt);
  const [durationMin, setDurationMin] = useState(safeInitial.durationMin);

  const canSubmit = title && pumpId && plotId && startAt && durationMin;

  function handleSubmit() {
    const payload = {
      orchardId: activeOrchard?.id,
      title,
      pumpId,
      plotId,
      startAt,
      durationMin: Number(durationMin),
    };

    onSubmit?.(payload);
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xl font-bold">
            {mode === "edit" ? "ویرایش برنامه آبیاری" : "برنامه جدید آبیاری"}
          </div>

          <div className="text-sm text-gray-600 mt-1">
            {activeOrchard
              ? `باغ فعال: ${activeOrchard.name}`
              : "باغ فعال انتخاب نشده"}
          </div>
        </div>

        <button
          onClick={onCancel}
          className="px-3 py-2 rounded bg-white border"
        >
          برگشت
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-4">
        <div className="font-semibold text-blue-900">راهنمای برنامه</div>
        <div className="text-sm text-blue-900 mt-2 leading-6">
          عنوان برنامه را وارد کن، سپس پمپ و قطعه را انتخاب کن، بعد زمان شروع و مدت
          را مشخص کن. در مرحله اتصال به بک‌اند، همین اطلاعات به سرور ارسال می‌شود.
        </div>
      </div>

      <div className="grid gap-4">
        <Field label="عنوان برنامه" hint="یک نام کوتاه برای شناسایی برنامه">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded p-2"
            placeholder="مثلاً آبیاری صبح قطعه ۲"
          />
        </Field>

        <Field label="انتخاب پمپ" hint="پمپی که این برنامه با آن اجرا می‌شود">
          <Select
            value={pumpId}
            onChange={setPumpId}
            placeholder="پمپ را انتخاب کن"
            options={pumps.map((p) => ({ value: p.id, label: p.name }))}
          />
        </Field>

        <Field label="انتخاب قطعه" hint="قطعه‌ای که آبیاری روی آن انجام می‌شود">
          <Select
            value={plotId}
            onChange={setPlotId}
            placeholder="قطعه را انتخاب کن"
            options={plots.map((p) => ({ value: p.id, label: p.name }))}
          />
        </Field>

        <Field label="زمان شروع" hint="ساعت شروع برنامه را وارد کن">
          <input
            value={startAt}
            onChange={(e) => setStartAt(e.target.value)}
            className="w-full border rounded p-2"
            placeholder="مثلاً 07:30"
          />
        </Field>

        <Field label="مدت زمان (دقیقه)" hint="چند دقیقه آبیاری انجام شود">
          <input
            value={durationMin}
            onChange={(e) => setDurationMin(e.target.value)}
            className="w-full border rounded p-2"
            placeholder="مثلاً 45"
          />
        </Field>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={`px-4 py-2 rounded text-white ${
              canSubmit ? "bg-green-900" : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            {mode === "edit" ? "ذخیره تغییرات" : "ثبت برنامه"}
          </button>

          {!canSubmit ? (
            <div className="text-sm text-gray-600">
              برای فعال شدن دکمه ثبت، همه فیلدها را کامل کن.
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
