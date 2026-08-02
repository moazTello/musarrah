// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { listDocuments } from "../api/documents";
// import { formatDate } from "../utils/format";
// import Spinner from "../components/Spinner";

// export default function Documents() {
//   const [documents, setDocuments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const navigate = useNavigate();

//   useEffect(() => {
//     loadDocuments();
//   }, []);

//   async function loadDocuments() {
//     setLoading(true);
//     setError("");
//     try {
//       const data = await listDocuments();
//       setDocuments(data.documents || []);
//     } catch (err) {
//       setError("تعذّر تحميل الوثائق");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div>
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <h1 className="text-2xl font-bold text-pineal-900">الوثائق</h1>
//           <p className="text-charcoal-500 text-sm mt-1">
//             الاستمارات الموثّقة مع رموز التحقق
//           </p>
//         </div>
//         <button
//           onClick={() => navigate("/documents/new")}
//           className="bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 font-semibold px-5 py-3 rounded-lg transition"
//         >
//           + إنشاء وثيقة
//         </button>
//       </div>

//       {error && (
//         <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm">
//           {error}
//         </div>
//       )}

//       <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 overflow-hidden">
//         {loading ? (
//           <Spinner text="جارٍ تحميل الوثائق..." />
//         ) : documents.length === 0 ? (
//           <div className="text-center py-12 text-charcoal-400">
//             لا توجد وثائق بعد — ابدأ بإنشاء واحدة
//           </div>
//         ) : (
//           <table className="w-full text-right">
//             <thead className="bg-golden-wheat-50 border-b border-golden-wheat-200">
//               <tr className="text-charcoal-700 text-sm">
//                 <th className="px-6 py-4 font-semibold">رقم الترخيص</th>
//                 <th className="px-6 py-4 font-semibold">نوع الترخيص</th>
//                 <th className="px-6 py-4 font-semibold">السائق</th>
//                 <th className="px-6 py-4 font-semibold">الموقع</th>
//                 <th className="px-6 py-4 font-semibold">التاريخ</th>
//                 <th className="px-6 py-4 font-semibold">إجراءات</th>
//               </tr>
//             </thead>
//             <tbody>
//               {documents.map((doc) => (
//                 <tr
//                   key={doc.id}
//                   // onClick={() => navigate(`/documents/${doc.license_number}`)}
//                   onClick={() => navigate(`/documents/${doc.id}`)}
//                   className="border-b border-golden-wheat-100 last:border-0 hover:bg-golden-wheat-50 transition cursor-pointer"
//                 >
//                   <td
//                     className="px-6 py-4 text-pineal-900 font-medium"
//                     dir="ltr"
//                   >
//                     {doc.license_number}
//                   </td>
//                   <td className="px-6 py-4 text-charcoal-700">
//                     {doc.license_type}
//                   </td>
//                   <td className="px-6 py-4 text-charcoal-700">
//                     {doc.driver_name}
//                   </td>
//                   <td className="px-6 py-4 text-charcoal-700">
//                     {doc.work_location}
//                   </td>
//                   <td className="px-6 py-4 text-charcoal-500 text-sm">
//                     {formatDate(doc.created_at)}
//                   </td>
//                   <td className="px-6 py-4">
//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         navigate(`/documents/${doc.id}`);
//                       }}
//                       className="text-pineal-700 hover:bg-pineal-50 px-3 py-1 rounded-lg text-sm font-medium transition"
//                     >
//                       عرض
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { listDocuments } from "../api/documents";
import { formatDate } from "../utils/format";
import Spinner from "../components/Spinner";
import SearchBar from "../components/SearchBar";
export default function Documents() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadDocuments();
  }, []);

  async function loadDocuments() {
    setLoading(true);
    setError("");
    try {
      const data = await listDocuments();
      setDocuments(data.documents || []);
    } catch (err) {
      setError("تعذّر تحميل التصاريح");
    } finally {
      setLoading(false);
    }
  }
  const filtered = documents.filter((doc) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      (doc.license_number || "").toLowerCase().includes(q) ||
      (doc.driver_name || "").toLowerCase().includes(q) ||
      (doc.property_number || "").toLowerCase().includes(q)
    );
  });
  return (
    <div>
      {/* رأس الصفحة */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-pineal-900">التصاريح</h1>
          <p className="text-charcoal-500 text-sm mt-1">
            سجل تصاريح نقل المواد الصادرة
          </p>
        </div>
        <button
          onClick={() => navigate("/documents/new")}
          className="bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 font-semibold px-5 py-3 rounded-lg transition"
        >
          + إصدار تصريح
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm">
          {error}
        </div>
      )}

      {!loading && documents.length > 0 && (
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="ابحث برقم الرخصة أو اسم السائق..."
        />
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 overflow-hidden">
        {loading ? (
          <Spinner text="جارٍ تحميل التصاريح..." />
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-charcoal-400">
            {search
              ? "لا نتائج مطابقة للبحث"
              : "لا توجد تصاريح بعد — ابدأ بإصدار واحد"}
          </div>
        ) : (
          <>
            {/* كروت — موبايل */}
            <div className="md:hidden divide-y divide-golden-wheat-100">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => navigate(`/documents/${doc.id}`)}
                  className="p-4 cursor-pointer active:bg-golden-wheat-50"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-pineal-900 font-bold" dir="ltr">
                      {doc.license_number}
                    </span>
                    <span className="text-charcoal-500 text-xs">
                      {formatDate(doc.created_at)}
                    </span>
                  </div>
                  <div className="text-charcoal-700 text-sm mb-1">
                    {doc.license_type}
                  </div>
                  <div className="text-charcoal-500 text-sm">
                    {doc.driver_name} · {doc.work_location}
                  </div>
                </div>
              ))}
            </div>

            {/* جدول — ديسكتوب */}
            <table className="hidden md:table w-full text-right">
              <thead className="bg-golden-wheat-50 border-b border-golden-wheat-200">
                <tr className="text-charcoal-700 text-sm">
                  <th className="px-6 py-4 font-semibold">رقم الرخصة</th>
                  <th className="px-6 py-4 font-semibold">نوع الرخصة</th>
                  <th className="px-6 py-4 font-semibold">السائق</th>
                  <th className="px-6 py-4 font-semibold">رقم المركبة</th>
                  <th className="px-6 py-4 font-semibold">انتهاء الرخصة</th>
                  <th className="px-6 py-4 font-semibold">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => (
                  <tr
                    key={doc.id}
                    onClick={() => navigate(`/documents/${doc.id}`)}
                    className="border-b border-golden-wheat-100 last:border-0 hover:bg-golden-wheat-50 transition cursor-pointer"
                  >
                    <td
                      className="px-6 py-4 text-pineal-900 font-medium"
                      dir="ltr"
                    >
                      {doc.license_number}
                    </td>
                    <td className="px-6 py-4 text-charcoal-700">
                      {doc.license_type}
                    </td>
                    <td className="px-6 py-4 text-charcoal-700">
                      {doc.driver_name}
                    </td>
                    <td className="px-6 py-4 text-charcoal-700">
                      {doc.vehicle_number}
                    </td>
                    <td className="px-6 py-4 text-charcoal-500 text-sm">
                      {formatDate(doc.license_duration)}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/documents/${doc.id}`);
                        }}
                        className="text-pineal-700 hover:bg-pineal-50 px-3 py-1 rounded-lg text-sm font-medium transition"
                      >
                        عرض
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
