// import { mockInspections } from './mockData'
// import { mockDocuments } from './mockData'

// function delay(ms = 400) {
//   return new Promise((resolve) => setTimeout(resolve, ms))
// }

// let inspections = [...mockInspections]
// let nextInspectionId = inspections.length + 1

// // نمسك نسخة من الوثائق حتى نتحقق من التوقيع (بالباك الحقيقي هالمنطق بالسيرفر)
// const documents = mockDocuments

// // مسح QR: نتحقق من UUID والتوقيع
// export async function mockScanQr(uuid, signature) {
//   await delay()

//   // دوّر عن الوثيقة بالـ uuid
//   const doc = documents.find((d) => d.uuid === uuid)

//   // ما في وثيقة بهالـ uuid → مزوّرة (رمز مخترع)
//   if (!doc) {
//     const e = new Error('Document not found')
//     e.response = {
//       status: 422,
//       data: { message: 'الوثيقة غير موجودة — الرمز غير صالح' },
//     }
//     throw e
//   }

//   const realSignature = doc.qr_payload.split('.')[2]

//   if (signature !== realSignature) {
//     const e = new Error('Invalid signature')
//     e.response = {
//       status: 422,
//       data: { message: 'توقيع غير صالح — الوثيقة قد تكون مزوّرة' },
//     }
//     throw e
//   }

//   const inspection = {
//     id: nextInspectionId++,
//     document_uuid: uuid,
//     result: null,
//     status: 'open',
//     created_at: new Date().toISOString(),
//   }
//   inspections.unshift(inspection)

//   return { inspection, document: doc }
// }

// export async function mockListInspections() {
//   await delay()
//   return { inspections }
// }

// export async function mockGetInspection(id) {
//   await delay()
//   const inspection = inspections.find((i) => i.id === Number(id))
//   if (!inspection) {
//     const e = new Error('Not found')
//     e.response = { status: 404 }
//     throw e
//   }
//   const document = documents.find((d) => d.uuid === inspection.document_uuid)
//   return { inspection, document }
// }

// export async function mockCompleteInspection(id, result) {
//   await delay()
//   const idx = inspections.findIndex((i) => i.id === Number(id))
//   if (idx === -1) {
//     const e = new Error('Not found')
//     e.response = { status: 404 }
//     throw e
//   }
//   inspections[idx] = {
//     ...inspections[idx],
//     result,
//     status: 'completed',
//   }
//   return { inspection: inspections[idx] }
// }
import { mockDocuments } from './mockData'

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

let inspections = []
let nextInspectionId = 1

const documents = mockDocuments

/**
 * مسح QR: المفتّش يبعت النص المشفّر كامل.
 * الباك بيفك التشفير ويلاقي التصريح. هون منحاكيها:
 * منقارن النص المشفّر بالـ qr_code المخزّن. إذا طابق → صحيح.
 */
export async function mockScanQr(encryptedCode) {
  await delay()

  const code = (encryptedCode || '').trim()

  // دوّر عن تصريح الـ qr_code تبعو بيطابق النص المُرسل
  const doc = documents.find((d) => d.qr_code === code)

  // ما في تطابق → فشل فك التشفير → مزوّر
  if (!doc) {
    const e = new Error('Invalid code')
    e.response = {
      status: 422,
      data: { message: 'الرمز غير صالح — قد يكون التصريح مزوّراً' },
    }
    throw e
  }

  // نجح → افتح جولة تفتيش وأرجع التصريح للمقارنة
  const inspection = {
    id: nextInspectionId++,
    document_id: doc.id,
    status: 'open',
    result: null,
    started_at: new Date().toISOString(),
    finished_at: null,
    created_at: new Date().toISOString(),
  }
  inspections.unshift(inspection)

  return { inspection, document: doc }
}

export async function mockListInspections() {
  await delay()
  // نرفق رقم رخصة التصريح لكل جولة (للعرض بالسجل)
  const withDoc = inspections.map((ins) => {
    const doc = documents.find((d) => d.id === ins.document_id)
    return {
      ...ins,
      license_number: doc?.license_number || '—',
      driver_name: doc?.driver_name || '—',
    }
  })
  return { inspections: withDoc }
}

export async function mockGetInspection(id) {
  await delay()
  const inspection = inspections.find((i) => i.id === Number(id))
  if (!inspection) {
    const e = new Error('Not found')
    e.response = { status: 404 }
    throw e
  }
  const document = documents.find((d) => d.id === inspection.document_id)
  return { inspection, document }
}

export async function mockCompleteInspection(id, result) {
  await delay()
  const idx = inspections.findIndex((i) => i.id === Number(id))
  if (idx === -1) {
    const e = new Error('Not found')
    e.response = { status: 404 }
    throw e
  }
  inspections[idx] = {
    ...inspections[idx],
    result,
    status: 'completed',
    finished_at: new Date().toISOString(),
  }
  return { inspection: inspections[idx] }
}