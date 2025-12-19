export async function getMeRequest() {
  // ⚠️ تستی: چون بک‌اند هنوز API نداده
  // بعداً اینجا به سرور وصل می‌شود
  return {
    id: 1,
    name: "کاربر تستی",
    role: "admin",
  };

  // نسخه نهایی بعداً:
  // return (await axiosClient.get("/me")).data;
}
