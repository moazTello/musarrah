import { mockUsers } from './mockData'

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

let users = mockUsers.map((u) => {
  const { password, ...rest } = u
  return rest
})
let nextId = users.length + 1

export async function mockListUsers() {
  await delay()
  return { users }
}

export async function mockGetUser(id) {
  await delay()
  const user = users.find((u) => u.id === Number(id))
  if (!user) {
    const e = new Error('Not found')
    e.response = { status: 404 }
    throw e
  }
  return { user }
}

export async function mockCreateUser(data) {
  await delay()

  if (data.role === 'admin') {
    const e = new Error('Cannot create admin')
    e.response = {
      status: 422,
      data: { message: 'لا يمكن إنشاء مستخدم بصلاحية مدير' },
    }
    throw e
  }

  const newUser = {
    id: nextId++,
    first_name: data.first_name,
    middle_name: data.middle_name || '',
    last_name: data.last_name,
    full_name: `${data.first_name} ${data.last_name}`,
    phone: data.phone,
    role: data.role,
  }
  users.push(newUser)
  return { user: newUser }
}

export async function mockUpdateUser(id, data) {
  await delay()
  const idx = users.findIndex((u) => u.id === Number(id))
  if (idx === -1) {
    const e = new Error('Not found')
    e.response = { status: 404 }
    throw e
  }
  users[idx] = { ...users[idx], ...data }
  if (data.first_name || data.last_name) {
    users[idx].full_name = `${users[idx].first_name} ${users[idx].last_name}`
  }
  return { user: users[idx] }
}

export async function mockDeleteUser(id) {
  await delay()
  users = users.filter((u) => u.id !== Number(id))
  return { message: 'تم الحذف' }
}