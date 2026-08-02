import api from './axios'
import {
  mockListUsers,
  mockGetUser,
  mockCreateUser,
  mockUpdateUser,
  mockDeleteUser,
} from './mock/mockUsers'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export async function listUsers() {
  if (USE_MOCK) return mockListUsers()
  const res = await api.get('/admin/users')
  return res.data
}

export async function getUser(id) {
  if (USE_MOCK) return mockGetUser(id)
  const res = await api.get(`/admin/users/${id}`)
  return res.data
}

export async function createUser(data) {
  if (USE_MOCK) return mockCreateUser(data)
  const res = await api.post('/admin/users', data)
  return res.data
}

export async function updateUser(id, data) {
  if (USE_MOCK) return mockUpdateUser(id, data)
  const res = await api.put(`/admin/users/${id}`, data)
  return res.data
}

export async function deleteUser(id) {
  if (USE_MOCK) return mockDeleteUser(id)
  const res = await api.delete(`/admin/users/${id}`)
  return res.data
}