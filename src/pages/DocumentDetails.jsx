// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { QRCodeSVG } from "qrcode.react";
// import { getDocument } from "../api/documents";
// import { formatDate } from "../utils/format";
// import Spinner from "../components/Spinner";
// import PrintableDocument from "../components/PrintableDocument";
// import PrintModal from "../components/PrintModal";
// export default function DocumentDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [doc, setDoc] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [printOpen, setPrintOpen] = useState(false);
//   useEffect(() => {
//     loadDocument();
//   }, [id]);

//   async function loadDocument() {
//     setLoading(true);
//     setError("");
//     try {
//       const data = await getDocument(id);
//       setDoc(data.document);
//     } catch (err) {
//       setError("تعذّر تحميل الوثيقة");
//     } finally {
//       setLoading(false);
//     }
//   }

//   if (loading) return <Spinner text="جارٍ تحميل الوثيقة..." />;

//   if (error || !doc) {
//     return (
//       <div>
//         <button
//           onClick={() => navigate("/documents")}
//           className="text-charcoal-500 hover:text-pineal-700 text-sm mb-4 transition"
//         >
//           ← رجوع للوثائق
//         </button>
//         <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
//           {error || "الوثيقة غير موجودة"}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-4xl">
//       <div className="mb-6">
//         <button
//           onClick={() => navigate("/documents")}
//           className="text-charcoal-500 hover:text-pineal-700 text-sm mb-2 transition"
//         >
//           ← رجوع للوثائق
//         </button>
//         <div className="flex items-center justify-between">
//           <h1 className="text-2xl font-bold text-pineal-900">تفاصيل الوثيقة</h1>
//           <div className="flex gap-2">
//             <button
//               onClick={() => setPrintOpen(true)}
//               className="bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 px-4 py-2 rounded-lg text-sm font-semibold transition"
//             >
//               🖨️ طباعة
//             </button>
//             <button
//               onClick={() => navigate(`/documents/${doc.id}/edit`)}
//               className="text-pineal-700 hover:bg-pineal-50 border border-pineal-200 px-4 py-2 rounded-lg text-sm font-medium transition"
//             >
//               تعديل
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-3 gap-6">
//         <div className="col-span-2 bg-white rounded-2xl shadow-sm border border-golden-wheat-200 p-6">
//           <h2 className="text-lg font-semibold text-pineal-900 mb-4">
//             بيانات الاستمارة
//           </h2>
//           <div className="grid grid-cols-2 gap-x-6 gap-y-4">
//             <Info label="رقم الترخيص" value={doc.license_number} ltr />
//             <Info label="نوع الترخيص" value={doc.license_type} />
//             <Info label="رقم الملكية" value={doc.property_number} ltr />
//             <Info label="مدة الترخيص" value={doc.license_duration} ltr />
//             <Info label="اسم السائق" value={doc.driver_name} />
//             <Info label="رقم الهاتف" value={doc.driver_phone} ltr />
//             <Info label="رقم المركبة" value={doc.vehicle_number} ltr />
//             <Info label="موقع العمل" value={doc.work_location} />
//             <Info label="تاريخ الإنشاء" value={formatDate(doc.created_at)} />
//           </div>
//         </div>

//         <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 p-6 flex flex-col items-center justify-center text-center">
//           <h2 className="text-lg font-semibold text-pineal-900 mb-4">
//             رمز التحقق
//           </h2>
//           <div className="bg-white p-3 rounded-xl border border-golden-wheat-200">
//             <QRCodeSVG
//               value={doc.qr_payload || ""}
//               size={180}
//               level="M"
//               fgColor="#064239"
//             />
//           </div>
//           <p className="text-charcoal-400 text-xs mt-4 leading-relaxed">
//             ُيمسح هذا الرمز من قبل المدقق او المفتش
//             <br />
//             للتحقق من صحة الوثيقة
//           </p>
//         </div>
//       </div>

//       <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 p-6 mt-6">
//         <h2 className="text-lg font-semibold text-pineal-900 mb-4">
//           المواد ({doc.materials?.length || 0})
//         </h2>

//         {!doc.materials || doc.materials.length === 0 ? (
//           <p className="text-charcoal-400 text-sm">لا توجد مواد مسجّلة</p>
//         ) : (
//           <table className="w-full text-right">
//             <thead className="bg-golden-wheat-50 border-b border-golden-wheat-200">
//               <tr className="text-charcoal-700 text-sm">
//                 <th className="px-4 py-3 font-semibold">الاسم</th>
//                 <th className="px-4 py-3 font-semibold">الكمية</th>
//                 <th className="px-4 py-3 font-semibold">الوحدة</th>
//                 <th className="px-4 py-3 font-semibold">النوع</th>
//               </tr>
//             </thead>
//             <tbody>
//               {doc.materials.map((mat) => (
//                 <tr
//                   key={mat.id}
//                   className="border-b border-golden-wheat-100 last:border-0"
//                 >
//                   <td className="px-4 py-3 text-pineal-900 font-medium">
//                     {mat.name}
//                   </td>
//                   <td className="px-4 py-3 text-charcoal-700">
//                     {mat.quantity}
//                   </td>
//                   <td className="px-4 py-3 text-charcoal-700">{mat.unit}</td>
//                   <td className="px-4 py-3 text-charcoal-700">{mat.type}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//       <PrintModal
//         isOpen={printOpen}
//         onClose={() => setPrintOpen(false)}
//         document={doc}
//       />
//       {/* <div className="mt-8 bg-charcoal-100 p-4 rounded-xl overflow-auto">
//         <PrintableDocument document={doc} letterheadId="external" />
//       </div> */}
//     </div>
//   );
// }

// function Info({ label, value, ltr = false }) {
//   return (
//     <div>
//       <div className="text-xs text-charcoal-400 mb-1">{label}</div>
//       <div
//         className="text-pineal-900 font-medium"
//         dir={ltr ? "ltr" : "rtl"}
//         style={ltr ? { textAlign: "right" } : {}}
//       >
//         {value || "—"}
//       </div>
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { getDocument } from "../api/documents";
import { formatDate } from "../utils/format";
import { useAuth } from "../context/AuthContext";
import { PERMISSIONS, hasPermission } from "../utils/roles";
import Spinner from "../components/Spinner";
import PrintModal from "../components/PrintModal";
export default function DocumentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { role } = useAuth();

  const [doc, setDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [printOpen, setPrintOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  // هل يحق لهذا المستخدم يشوف معلومة الفحص؟ (الأدمن فقط)
  const canSeeInspection = hasPermission(
    role,
    PERMISSIONS.VIEW_INSPECTION_INFO,
  );

  useEffect(() => {
    loadDocument();
  }, [id]);

  async function loadDocument() {
    setLoading(true);
    setError("");
    try {
      const data = await getDocument(id);
      setDoc(data.document);
    } catch (err) {
      setError("تعذّر تحميل التصريح");
    } finally {
      setLoading(false);
    }
  }
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(doc.qr_code || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("تعذّر النسخ");
    }
  }
  if (loading) return <Spinner text="جارٍ تحميل التصريح..." />;

  if (error || !doc) {
    return (
      <div>
        <button
          onClick={() => navigate("/documents")}
          className="text-charcoal-500 hover:text-pineal-700 text-sm mb-4 transition"
        >
          ← رجوع للتصاريح
        </button>
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
          {error || "التصريح غير موجود"}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      {/* رأس الصفحة */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/documents")}
          className="text-charcoal-500 hover:text-pineal-700 text-sm mb-2 transition"
        >
          ← رجوع للتصاريح
        </button>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-pineal-900">تفاصيل التصريح</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setPrintOpen(true)}
              className="bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 px-4 py-2 rounded-lg text-sm font-semibold transition"
            >
              🖨️ طباعة
            </button>
            <button
              onClick={() => navigate(`/documents/${doc.id}/edit`)}
              className="text-pineal-700 hover:bg-pineal-50 border border-pineal-200 px-4 py-2 rounded-lg text-sm font-medium transition"
            >
              تعديل
            </button>
          </div>
        </div>
      </div>

      {/* معلومة الفحص — للأدمن فقط */}
      {canSeeInspection && doc.inspection && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6">
          <div className="text-sm text-blue-900">
            <span className="font-semibold">تمّ فحص هذا التصريح</span>
            {" — "}
            المفتّش:{" "}
            <span className="font-medium">{doc.inspection.inspector_name}</span>
            {" · "}
            بتاريخ: {formatDate(doc.inspection.finished_at)}
            {" · "}
            النتيجة:{" "}
            <span
              className={
                doc.inspection.result === "matched"
                  ? "text-green-700 font-medium"
                  : "text-red-700 font-medium"
              }
            >
              {doc.inspection.result === "matched" ? "مطابق" : "مخالف"}
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        {/* البيانات */}
        <div className="col-span-2 bg-white rounded-2xl shadow-sm border border-golden-wheat-200 p-6">
          <h2 className="text-lg font-semibold text-pineal-900 mb-4">
            بيانات التصريح
          </h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <Info label="رقم الملكية" value={doc.property_number} ltr />
            <Info label="رقم الرخصة" value={doc.license_number} ltr />
            <Info label="نوع الرخصة" value={doc.license_type} />
            <Info label="مكاتب العمل" value={doc.work_location} />
            <Info label="تاريخ الرخصة" value={formatDate(doc.license_date)} />
            <Info
              label="انتهاء الرخصة"
              value={formatDate(doc.license_duration)}
            />
            <Info label="اسم السائق" value={doc.driver_name} />
            <Info label="الرقم الوطني" value={doc.national_id} ltr />
            <Info label="هاتف السائق" value={doc.driver_phone} ltr />
            <Info label="رقم المركبة" value={doc.vehicle_number} />
            <Info label="تاريخ الإصدار" value={formatDate(doc.created_at)} />
          </div>
        </div>

        {/* الـ QR */}
        <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 p-6 flex flex-col items-center justify-center text-center">
          <h2 className="text-lg font-semibold text-pineal-900 mb-4">
            رمز التحقق
          </h2>
          <div className="bg-white p-3 rounded-xl border border-golden-wheat-200">
            <QRCodeSVG
              value={doc.qr_code || ""}
              size={180}
              level="M"
              fgColor="#064239"
            />
          </div>
          <button
            onClick={copyCode}
            className="mt-4 text-sm bg-golden-wheat-100 hover:bg-golden-wheat-200 text-charcoal-700 font-medium px-4 py-2 rounded-lg transition w-full"
          >
            {copied ? "✓ تم النسخ" : "⧉ نسخ الرمز"}
          </button>
          <p className="text-charcoal-400 text-xs mt-3 leading-relaxed">
            يُمسح هذا الرمز من قبل المفتّش
            <br />
            للتحقق من صحة التصريح
          </p>
        </div>
      </div>

      {/* المواد */}
      <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 p-6 mt-6">
        <h2 className="text-lg font-semibold text-pineal-900 mb-4">
          المواد المنقولة ({doc.materials?.length || 0})
        </h2>

        {!doc.materials || doc.materials.length === 0 ? (
          <p className="text-charcoal-400 text-sm">لا توجد مواد مسجّلة</p>
        ) : (
          <table className="w-full text-right">
            <thead className="bg-golden-wheat-50 border-b border-golden-wheat-200">
              <tr className="text-charcoal-700 text-sm">
                <th className="px-4 py-3 font-semibold">المادة</th>
                <th className="px-4 py-3 font-semibold">النوع</th>
                <th className="px-4 py-3 font-semibold">الكمية</th>
                <th className="px-4 py-3 font-semibold">الوحدة</th>
              </tr>
            </thead>
            <tbody>
              {doc.materials.map((mat) => (
                <tr
                  key={mat.id}
                  className="border-b border-golden-wheat-100 last:border-0"
                >
                  <td className="px-4 py-3 text-pineal-900 font-medium">
                    {mat.name}
                  </td>
                  <td className="px-4 py-3 text-charcoal-700">{mat.type}</td>
                  <td className="px-4 py-3 text-charcoal-700">
                    {mat.quantity}
                  </td>
                  <td className="px-4 py-3 text-charcoal-700">{mat.unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <PrintModal
        isOpen={printOpen}
        onClose={() => setPrintOpen(false)}
        document={doc}
      />
    </div>
  );
}

function Info({ label, value, ltr = false }) {
  return (
    <div>
      <div className="text-xs text-charcoal-400 mb-1">{label}</div>
      <div
        className="text-pineal-900 font-medium"
        dir={ltr ? "ltr" : "rtl"}
        style={ltr ? { textAlign: "right" } : undefined}
      >
        {value || "—"}
      </div>
    </div>
  );
}
