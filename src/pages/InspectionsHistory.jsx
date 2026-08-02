// import { useState, useEffect } from "react";
// import { listInspections } from "../api/inspections";
// import { formatDate } from "../utils/format";
// import Spinner from "../components/Spinner";

// // خريطة النتيجة → نص ولون
// const RESULT_MAP = {
//   matched: { label: "مطابقة", className: "bg-green-100 text-green-700" },
//   forged: { label: "غير مطابقة", className: "bg-red-100 text-red-700" },
// };

// const STATUS_MAP = {
//   open: { label: "مفتوح", className: "bg-amber-100 text-amber-700" },
//   completed: { label: "مكتمل", className: "bg-charcoal-100 text-charcoal-700" },
// };

// export default function InspectionsHistory() {
//   const [inspections, setInspections] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     loadInspections();
//   }, []);

//   async function loadInspections() {
//     setLoading(true);
//     setError("");
//     try {
//       const data = await listInspections();
//       setInspections(data.inspections || []);
//     } catch (err) {
//       setError("تعذّر تحميل سجل الفحوصات");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div>
//       <div className="mb-6">
//         <h1 className="text-2xl font-bold text-pineal-900">سجل الفحوصات</h1>
//         <p className="text-charcoal-500 text-sm mt-1">
//           كل عمليات التحقق السابقة ونتائجها
//         </p>
//       </div>

//       {error && (
//         <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm">
//           {error}
//         </div>
//       )}

//       <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 overflow-hidden">
//         {loading ? (
//           <Spinner text="جارٍ تحميل السجل..." />
//         ) : inspections.length === 0 ? (
//           <div className="text-center py-12 text-charcoal-400">
//             لا توجد فحوصات بعد
//           </div>
//         ) : (
//           <>
//             <div className="md:hidden divide-y divide-golden-wheat-100">
//               {inspections.map((ins) => {
//                 const result = RESULT_MAP[ins.result];
//                 const status = STATUS_MAP[ins.status] || STATUS_MAP.open;
//                 return (
//                   <div key={ins.id} className="p-4">
//                     <div className="flex items-center justify-between mb-3">
//                       <span className="text-pineal-900 font-bold">
//                         فحص #{ins.id}
//                       </span>
//                       <span className="text-charcoal-500 text-xs">
//                         {formatDate(ins.created_at)}
//                       </span>
//                     </div>

//                     <div className="text-xs text-charcoal-400 mb-1">
//                       معرّف الوثيقة
//                     </div>
//                     <div
//                       className="text-charcoal-700 text-sm mb-3"
//                       dir="ltr"
//                       style={{ textAlign: "right" }}
//                     >
//                       {ins.document_uuid}
//                     </div>

//                     <div className="flex gap-2">
//                       {result && (
//                         <span
//                           className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${result.className}`}
//                         >
//                           {result.label}
//                         </span>
//                       )}
//                       <span
//                         className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${status.className}`}
//                       >
//                         {status.label}
//                       </span>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//             <table className="hidden md:table w-full text-right">
//               <thead className="bg-golden-wheat-50 border-b border-golden-wheat-200">
//                 <tr className="text-charcoal-700 text-sm">
//                   <th className="px-6 py-4 font-semibold">رقم الفحص</th>
//                   <th className="px-6 py-4 font-semibold">معرّف الوثيقة</th>
//                   <th className="px-6 py-4 font-semibold">النتيجة</th>
//                   <th className="px-6 py-4 font-semibold">الحالة</th>
//                   <th className="px-6 py-4 font-semibold">التاريخ</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {inspections.map((ins) => {
//                   const result = RESULT_MAP[ins.result];
//                   const status = STATUS_MAP[ins.status] || STATUS_MAP.open;
//                   return (
//                     <tr
//                       key={ins.id}
//                       className="border-b border-golden-wheat-100 last:border-0 hover:bg-golden-wheat-50 transition"
//                     >
//                       <td className="px-6 py-4 text-pineal-900 font-medium">
//                         #{ins.id}
//                       </td>
//                       <td
//                         className="px-6 py-4 text-charcoal-700 text-sm"
//                         dir="ltr"
//                       >
//                         {ins.document_uuid}
//                       </td>
//                       <td className="px-6 py-4">
//                         {result ? (
//                           <span
//                             className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${result.className}`}
//                           >
//                             {result.label}
//                           </span>
//                         ) : (
//                           <span className="text-charcoal-300 text-sm">—</span>
//                         )}
//                       </td>
//                       <td className="px-6 py-4">
//                         <span
//                           className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${status.className}`}
//                         >
//                           {status.label}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 text-charcoal-500 text-sm">
//                         {formatDate(ins.created_at)}
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from 'react'
import { listInspections } from '../api/inspections'
import { formatDate } from '../utils/format'
import Spinner from '../components/Spinner'

const RESULT_MAP = {
  matched: { label: 'مطابق', className: 'bg-green-100 text-green-700' },
  forged: { label: 'مخالف', className: 'bg-red-100 text-red-700' },
}

const STATUS_MAP = {
  open: { label: 'مفتوحة', className: 'bg-amber-100 text-amber-700' },
  completed: { label: 'مكتملة', className: 'bg-charcoal-100 text-charcoal-700' },
}
const RESULT_TABS = [
  { value: 'all', label: 'كل النتائج' },
  { value: 'matched', label: 'مطابق' },
  { value: 'forged', label: 'مخالف' },
]
export default function InspectionsHistory() {
  const [inspections, setInspections] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
const [filter, setFilter] = useState('all')
  useEffect(() => {
    loadInspections()
  }, [])

  async function loadInspections() {
    setLoading(true)
    setError('')
    try {
      const data = await listInspections()
      setInspections(data.inspections || [])
    } catch (err) {
      setError('تعذّر تحميل سجل الجولات')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-pineal-900">جولات التفتيش</h1>
        <p className="text-charcoal-500 text-sm mt-1">
          سجل عمليات التحقق الميداني من التصاريح
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 overflow-hidden">
        {loading ? (
          <Spinner text="جارٍ تحميل السجل..." />
        ) : inspections.length === 0 ? (
          <div className="text-center py-12 text-charcoal-400">
            لا توجد جولات بعد
          </div>
        ) : (
          <>
            {/* كروت — موبايل */}
            <div className="md:hidden divide-y divide-golden-wheat-100">
              {inspections.map((ins) => {
                const result = RESULT_MAP[ins.result]
                const status = STATUS_MAP[ins.status] || STATUS_MAP.open
                return (
                  <div key={ins.id} className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-pineal-900 font-bold" dir="ltr">
                        {ins.license_number}
                      </span>
                      <span className="text-charcoal-500 text-xs">
                        {formatDate(ins.created_at)}
                      </span>
                    </div>
                    <div className="text-charcoal-500 text-sm mb-3">
                      {ins.driver_name}
                    </div>
                    <div className="flex gap-2">
                      {result && (
                        <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${result.className}`}>
                          {result.label}
                        </span>
                      )}
                      <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${status.className}`}>
                        {status.label}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* جدول — ديسكتوب */}
            <table className="hidden md:table w-full text-right">
              <thead className="bg-golden-wheat-50 border-b border-golden-wheat-200">
                <tr className="text-charcoal-700 text-sm">
                  <th className="px-6 py-4 font-semibold">رقم الرخصة</th>
                  <th className="px-6 py-4 font-semibold">السائق</th>
                  <th className="px-6 py-4 font-semibold">النتيجة</th>
                  <th className="px-6 py-4 font-semibold">الحالة</th>
                  <th className="px-6 py-4 font-semibold">التاريخ</th>
                </tr>
              </thead>
              <tbody>
                {inspections.map((ins) => {
                  const result = RESULT_MAP[ins.result]
                  const status = STATUS_MAP[ins.status] || STATUS_MAP.open
                  return (
                    <tr
                      key={ins.id}
                      className="border-b border-golden-wheat-100 last:border-0 hover:bg-golden-wheat-50 transition"
                    >
                      <td className="px-6 py-4 text-pineal-900 font-medium" dir="ltr">
                        {ins.license_number}
                      </td>
                      <td className="px-6 py-4 text-charcoal-700">
                        {ins.driver_name}
                      </td>
                      <td className="px-6 py-4">
                        {result ? (
                          <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${result.className}`}>
                            {result.label}
                          </span>
                        ) : (
                          <span className="text-charcoal-300 text-sm">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${status.className}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-charcoal-500 text-sm">
                        {formatDate(ins.created_at)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  )
}