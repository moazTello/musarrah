import { QRCodeSVG } from "qrcode.react";
import { LETTERHEADS, LAYOUT, paginateMaterials } from "../utils/letterheads";
import { getDateParts } from "../utils/format";

export default function PrintableDocument({
  document,
  letterheadId = "external",
}) {
  const lh = LETTERHEADS[letterheadId] || LETTERHEADS.external;
  const pages = paginateMaterials(document.materials, letterheadId);
  return (
    <div className="printable" id="printable">
      {pages.map((pageMaterials, pageIndex) => {
        const startNo =
          pages.slice(0, pageIndex).reduce((s, p) => s + p.length, 0) + 1;
        const isLast = pageIndex === pages.length - 1;
        return (
          <div className="a4-page" key={pageIndex}>
            <img src={lh.image} className="a4-bg" alt="" />

            <div
              className="a4-mask"
              style={{
                top: `${lh.maskTop}mm`,
                height: `${lh.maskBottom - lh.maskTop}mm`,
              }}
            />

            <div
              className="a4-content"
              style={{
                top: `${lh.contentTop}mm`,
                bottom: `${LAYOUT.pageHeight - lh.contentBottom}mm`,
              }}
            >
              {pageIndex === 0 && <InfoBlock doc={document} />}

              {pageMaterials.length > 0 && (
                <>
                  <div className="pd-table-caption">
                    {pageIndex === 0 ? "المواد" : "المواد (تتمة)"}
                  </div>
                  <table className="pd-table">
                    <thead>
                      <tr>
                        <th style={{ width: "10mm" }}>#</th>
                        <th>اسم المادة</th>
                        <th style={{ width: "25mm" }}>الكمية</th>
                        <th style={{ width: "28mm" }}>الوحدة</th>
                        <th style={{ width: "30mm" }}>النوع</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageMaterials.map((mat, i) => (
                        <tr key={mat.id ?? i}>
                          <td>{startNo + i}</td>
                          <td>{mat.name}</td>
                          <td>{mat.quantity}</td>
                          <td>{mat.unit}</td>
                          <td>{mat.type}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              )}
              {isLast && <DateLine createdAt={document.created_at} />}
            </div>
            {pages.length > 1 && (
              <div className="a4-pagenum">
                صفحة {pageIndex + 1} من {pages.length}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
function DateLine({ createdAt }) {
  const { gregorian, hijri } = getDateParts(createdAt);
  return (
    <div className="pd-dateline">
      حرر في دمشق&nbsp;: {gregorian.day}
      <span className="sep">/</span>
      {gregorian.month}
      <span className="sep">/</span>
      {gregorian.year}م&nbsp;&nbsp; الموافق لـ: {hijri.day}
      <span className="sep">/</span>
      {hijri.month}
      <span className="sep">/</span>
      {hijri.year}هـ
    </div>
  );
}
function InfoBlock({ doc }) {
  return (
    <div>
      <h1 className="pd-title">استمارة توثيق مواد</h1>
      <div className="pd-info-row">
        <div className="pd-fields">
          <Field label="رقم الملكية" value={doc.property_number} ltr />
          <Field label="رقم الرخصة" value={doc.license_number} ltr />
          <Field label="نوع الرخصة" value={doc.license_type} />
          <Field label="مكاتب العمل" value={doc.work_location} />
          <Field label="تاريخ الرخصة" value={doc.license_date} ltr />
          <Field label="انتهاء الرخصة" value={doc.license_duration} ltr />
          <Field label="اسم السائق" value={doc.driver_name} />
          <Field label="الرقم الوطني" value={doc.national_id} ltr />
          <Field label="هاتف السائق" value={doc.driver_phone} ltr />
          <Field label="رقم المركبة" value={doc.vehicle_number} ltr />
        </div>
        <div className="pd-qr">
          <QRCodeSVG
            value={doc.qr_code || ""}
            size={100}
            level="M"
            fgColor="#000000"
          />
          <div className="pd-qr-caption">رمز التحقق</div>
        </div>
      </div>
    </div>
  );
}
function Field({ label, value, ltr = false }) {
  return (
    <div>
      <div className="pd-field-label">{label}</div>
      <div
        className="pd-field-value"
        dir={ltr ? "ltr" : "rtl"}
        style={ltr ? { textAlign: "right" } : undefined}
      >
        {value || "—"}
      </div>
    </div>
  );
}
