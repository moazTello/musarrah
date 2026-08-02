import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

export function printDocument() {
  window.print()
}

export async function exportPdf(filename = 'document.pdf') {
  const container = document.getElementById('printable')
  if (!container) throw new Error('ما لقيت منطقة الطباعة')

  const pages = container.querySelectorAll('.a4-page')
  if (pages.length === 0) throw new Error('ما في صفحات للتصدير')

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  for (let i = 0; i < pages.length; i++) {
    const canvas = await html2canvas(pages[i], {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
    })

    const imgData = canvas.toDataURL('image/jpeg', 0.95)

    if (i > 0) pdf.addPage()
    pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297)
  }

  pdf.save(filename)
}