import api from './axios'
import {
  mockListDocuments,
  mockGetDocument,
  mockCreateDocument,
  mockUpdateDocument,
} from './mock/mockDocuments'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export async function listDocuments() {
  if (USE_MOCK) return mockListDocuments()
  const res = await api.get('/documents')
  return res.data
}

export async function getDocument(id) {
  if (USE_MOCK) return mockGetDocument(id)
  const res = await api.get(`/documents/${id}`)
  return res.data
}

export async function createDocument(data) {
  if (USE_MOCK) return mockCreateDocument(data)
  const res = await api.post('/documents', data)
  return res.data
}

export async function updateDocument(id, data) {
  if (USE_MOCK) return mockUpdateDocument(id, data)
  const res = await api.put(`/documents/${id}`, data)
  return res.data
}