export function formatDate(dateStr) {
  if (!dateStr) return '—'
  try {
    const d = new Date(dateStr)
    return d.toLocaleDateString('ar-SY', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
  } catch {
    return dateStr
  }
}
export function parseQrPayload(payload) {
  if (!payload || typeof payload !== 'string') {
    return { valid: false }
  }

  const parts = payload.trim().split('.')

  if (parts.length !== 3 || parts[0] !== 'DOCV1') {
    return { valid: false }
  }

  return {
    valid: true,
    uuid: parts[1],
    signature: parts[2],
  }
}

export function getDateParts(dateStr) {
  const d = dateStr ? new Date(dateStr) : new Date()

  const gregorian = {
    day: String(d.getDate()).padStart(2, '0'),
    month: String(d.getMonth() + 1).padStart(2, '0'),
    year: String(d.getFullYear()),
  }

  let hijri = { day: '', month: '', year: '' }
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-nu-latn', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).formatToParts(d)
    const get = (t) => parts.find((p) => p.type === t)?.value || ''
    hijri = {
      day: get('day'),
      month: get('month'),
      year: get('year').replace(/\D/g, ''),
    }
  } catch {
  }

  return { gregorian, hijri }
}