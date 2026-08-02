import { mockUsers } from "./mockData";

function delay(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function mockLogin(username, password) {
  await delay()

  const user = mockUsers.find(
    (u) => u.username === username && u.password === password
  )

  if (!user) {
    const error = new Error('Invalid credentials')
    error.response = { status: 422, data: { message: 'بيانات الدخول غير صحيحة' } }
    throw error
  }

  const { password: _, ...safeUser } = user

  return {
    token: `mock-token-${user.id}-${Date.now()}`,
    user: safeUser,
  }
}

export async function mockLogout() {
  await delay(200);
  return { message: "تم تسجيل الخروج" };
}
