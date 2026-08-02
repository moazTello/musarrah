import api from './axios'
import {
  mockScanQr,
  mockListInspections,
  mockGetInspection,
  mockCompleteInspection,
} from './mock/mockInspections'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

// export async function scanQr(uuid, signature) {
//   if (USE_MOCK) return mockScanQr(uuid, signature)
//   const res = await api.post('/inspections', { uuid, signature })
//   return res.data
// }
export async function scanQr(encryptedCode) {
  if (USE_MOCK) return mockScanQr(encryptedCode)
const res = await api.post('/inspections/scan', { qr_code: encryptedCode })
  return res.data
}
export async function listInspections() {
  if (USE_MOCK) return mockListInspections()
  const res = await api.get('/inspections')
  return res.data
}

export async function getInspection(id) {
  if (USE_MOCK) return mockGetInspection(id)
  const res = await api.get(`/inspections/${id}`)
  return res.data
}

// export async function completeInspection(id, result) {
//   if (USE_MOCK) return mockCompleteInspection(id, result)
//   // const res = await api.post(`/inspections/${id}/complete`, { result })
//   const res = await api.post(`/inspections/${id}/finish`, { result })
//   // const res = await api.post(`/inspections/${id}/scan`, { result })
//   return res.data
// }
export async function completeInspection(id, result) {
  if (USE_MOCK) return mockCompleteInspection(id, result)
  const res = await api.patch(`/inspections/${id}/finish`, { result })
  return res.data
}