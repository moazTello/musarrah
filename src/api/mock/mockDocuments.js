import { mockDocuments } from './mockData'

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

let documents = [...mockDocuments]
let nextDocId = documents.length + 1
let nextMaterialId = 100

function makeQrPayload(uuid) {
  const sig = 'sig-' + Math.random().toString(36).slice(2, 10)
  return `DOCV1.${uuid}.${sig}`
}

export async function mockListDocuments() {
  await delay()
  return { documents }
}

export async function mockGetDocument(id) {
  await delay()
  const doc = documents.find((d) => d.id === Number(id))
  if (!doc) {
    const e = new Error('Not found')
    e.response = { status: 404 }
    throw e
  }
  return { document: doc }
}

export async function mockCreateDocument(data) {
  await delay()
  const uuid = 'doc-uuid-' + String(nextDocId).padStart(4, '0')

  const materials = (data.materials || []).map((m) => ({
    id: nextMaterialId++,
    ...m,
  }))

  const newDoc = {
    id: nextDocId++,
    uuid,
    property_number: data.property_number,
    license_number: data.license_number,
    license_type: data.license_type,
    license_duration: data.license_duration,
    driver_name: data.driver_name,
    vehicle_number: data.vehicle_number,
    driver_phone: data.driver_phone,
    work_location: data.work_location,
    qr_payload: makeQrPayload(uuid),
    created_at: new Date().toISOString(),
    materials,
  }
  documents.unshift(newDoc) 
  return { document: newDoc }
}

export async function mockUpdateDocument(id, data) {
  await delay()
  const idx = documents.findIndex((d) => d.id === Number(id))
  if (idx === -1) {
    const e = new Error('Not found')
    e.response = { status: 404 }
    throw e
  }
  documents[idx] = { ...documents[idx], ...data }
  return { document: documents[idx] }
}