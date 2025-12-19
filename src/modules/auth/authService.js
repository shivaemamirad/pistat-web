export async function loginRequest(data) {
  // موقت و تستی: چون بک‌اند هنوز API نداده
  return {
    token: "TEST_TOKEN",
    user: { id: 1, name: "کاربر تستی" },
  };
}
