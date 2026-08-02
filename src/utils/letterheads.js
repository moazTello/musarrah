const BASE = import.meta.env.BASE_URL

export const LETTERHEADS = {
  external: {
    id: 'external',
    label: 'ترويسة خارجية',
    image: `${BASE}letterheads/letterhead-external.png`,
    contentTop: 50,  
    contentBottom: 268, 
    maskTop: 174,     
    maskBottom: 184,
  },
  internal: {
    id: 'internal',
    label: 'ترويسة مديريات داخلية',
    image: `${BASE}letterheads/letterhead-internal.png`,
    contentTop: 50,
    contentBottom: 272, 
    maskTop: 215,
    maskBottom: 233,
  },
}

export const LAYOUT = {
  pageWidth: 210,
  pageHeight: 297,
  sideMargin: 22,
  infoBlockHeight: 62,
  tableHeaderHeight: 9,
  rowHeight: 7,
  dateLineHeight: 16,
}

export function paginateMaterials(materials, letterheadId) {
  const lh = LETTERHEADS[letterheadId] || LETTERHEADS.external

  const usable =
    lh.contentBottom - lh.contentTop - LAYOUT.dateLineHeight

  const firstRows = Math.max(
    0,
    Math.floor((usable - LAYOUT.infoBlockHeight - LAYOUT.tableHeaderHeight) / LAYOUT.rowHeight)
  )
  const nextRows = Math.max(
    1,
    Math.floor((usable - LAYOUT.tableHeaderHeight) / LAYOUT.rowHeight)
  )

  const list = materials || []
  if (list.length === 0) return [[]]

  const pages = [list.slice(0, firstRows)]
  let i = firstRows
  while (i < list.length) {
    pages.push(list.slice(i, i + nextRows))
    i += nextRows
  }
  return pages
}