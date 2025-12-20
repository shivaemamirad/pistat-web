import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import IrrigationProgramForm from "../modules/irrigation/components/IrrigationProgramForm";

export default function IrrigationNew() {
  const navigate = useNavigate();
  const activeOrchard = useSelector((state) => state.orchard.activeOrchard);

  // ⚠️ تستی: بعداً از بک‌اند می‌آید
  // ⚠️ اتصال به بک‌اند: دریافت پمپ‌ها بر اساس باغ فعال
  const pumps = useMemo(
    () => [
      { id: "p1", name: "پمپ شماره ۱" },
      { id: "p2", name: "پمپ شماره ۲" },
    ],
    []
  );

  // ⚠️ تستی: بعداً از بک‌اند می‌آید
  // ⚠️ اتصال به بک‌اند: دریافت قطعه‌ها بر اساس باغ فعال
  const plots = useMemo(
    () => [
      { id: "pl1", name: "قطعه ۱" },
      { id: "pl2", name: "قطعه ۲" },
      { id: "pl3", name: "قطعه ۳" },
    ],
    []
  );

  function handleSubmit(payload) {
    // ⚠️ اتصال به بک‌اند: اینجا باید درخواست ساخت برنامه آبیاری ارسال شود
    console.log("CREATE IRRIGATION SCHEDULE (TEST):", payload);

    // ✅ فعلاً بعد از ثبت تستی برگرد به لیست
    navigate("/irrigation");
  }

  function handleCancel() {
    navigate("/irrigation");
  }

  return (
    <IrrigationProgramForm
      mode="create"
      activeOrchard={activeOrchard}
      pumps={pumps}
      plots={plots}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
    />
  );
}
