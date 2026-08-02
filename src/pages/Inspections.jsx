// import { useState } from "react";
// import { scanQr, completeInspection } from "../api/inspections";
// import { parseQrPayload } from "../utils/format";
// import InspectionResult from "../components/InspectionResult";
// import QrScanner from "../components/QrScanner";
// export default function Inspections() {
//   const [payload, setPayload] = useState("");
//   const [scanning, setScanning] = useState(false);
//   const [completing, setCompleting] = useState(false);
//   const [mode, setMode] = useState("manual");
//   // نتيجة المسح
//   const [inspection, setInspection] = useState(null);
//   const [document, setDocument] = useState(null);

//   // حالة التزوير / الخطأ
//   const [forgeryError, setForgeryError] = useState("");
//   const [doneMessage, setDoneMessage] = useState("");

//   async function handleScan() {
//     setForgeryError("");
//     setDoneMessage("");

//     // تحقق من صيغة الـ payload محلياً قبل السيرفر
//     const parsed = parseQrPayload(payload);
//     if (!parsed.valid) {
//       setForgeryError("صيغة الرمز غير صحيحة — تأكد من مسح رمز صادر عن النظام");
//       return;
//     }

//     setScanning(true);
//     try {
//       const data = await scanQr(parsed.uuid, parsed.signature);
//       // التوقيع صحيح → اعرض بيانات الوثيقة للمقارنة
//       setInspection(data.inspection);
//       setDocument(data.document);
//     } catch (err) {
//       // 422 = تزوير (توقيع غلط أو وثيقة غير موجودة)
//       if (err.response?.status === 422) {
//         setForgeryError(
//           err.response.data?.message || "الوثيقة مزوّرة — التوقيع غير صالح",
//         );
//       } else {
//         setForgeryError("صار خطأ بالاتصال، حاول مرة تانية");
//       }
//     } finally {
//       setScanning(false);
//     }
//   }

//   // الشرطي بيسجّل النتيجة النهائية
//   async function handleComplete(result) {
//     if (!inspection) return;
//     setCompleting(true);
//     try {
//       await completeInspection(inspection.id, result);
//       setDoneMessage(
//         result === "matched"
//           ? "تم تسجيل الفحص: الوثيقة مطابقة ✓"
//           : "تم تسجيل الفحص: الوثيقة غير مطابقة ✕",
//       );
//       resetScan();
//     } catch (err) {
//       setForgeryError("تعذّر تسجيل النتيجة، حاول مرة تانية");
//     } finally {
//       setCompleting(false);
//     }
//   }

//   // تفريغ الحالة لمسح جديد
//   function resetScan() {
//     setInspection(null);
//     setDocument(null);
//     setPayload("");
//   }
//   function handleCameraScan(decodedText) {
//     setPayload(decodedText);
//     setMode("manual");
//   }
//   return (
//     <div className="max-w-3xl">
//       <div className="mb-6">
//         <h1 className="text-2xl font-bold text-pineal-900">فحص الوثائق</h1>
//         <p className="text-charcoal-500 text-sm mt-1">
//           امسح رمز التحقق للكشف عن التزوير
//         </p>
//       </div>

//       {doneMessage && (
//         <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg px-4 py-3 mb-4 text-sm font-medium">
//           {doneMessage}
//         </div>
//       )}

//       {!document ? (
//         <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 p-4 sm:p-6">
//           {forgeryError && (
//             <div className="bg-red-50 border-2 border-red-300 rounded-lg px-4 py-4 mb-5 flex items-center gap-3">
//               <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white text-xl font-bold shrink-0">
//                 ✕
//               </div>
//               <div>
//                 <div className="font-bold text-red-900">تحذير</div>
//                 <div className="text-red-700 text-sm">{forgeryError}</div>
//               </div>
//             </div>
//           )}

//           <div className="flex gap-2 mb-5 bg-golden-wheat-50 p-1 rounded-lg">
//             <button
//               onClick={() => setMode("camera")}
//               className={`flex-1 py-3 rounded-md text-sm font-medium transition ${
//                 mode === "camera"
//                   ? "bg-pineal-700 text-golden-wheat-50"
//                   : "text-charcoal-600 hover:bg-golden-wheat-100"
//               }`}
//             >
//               مسح بالكاميرا
//             </button>
//             <button
//               onClick={() => setMode("manual")}
//               className={`flex-1 py-2 rounded-md text-sm font-medium transition ${
//                 mode === "manual"
//                   ? "bg-pineal-700 text-golden-wheat-50"
//                   : "text-charcoal-600 hover:bg-golden-wheat-100"
//               }`}
//             >
//               إدخال يدوي
//             </button>
//           </div>

//           {mode === "camera" && (
//             <div className="mb-5">
//               <QrScanner
//                 onScan={handleCameraScan}
//                 onError={(msg) => {
//                   setForgeryError(msg);
//                   setMode("manual");
//                 }}
//               />
//             </div>
//           )}

//           <label className="block text-sm font-semibold text-charcoal-700 mb-2">
//             محتوى الرمز
//           </label>
//           <textarea
//             value={payload}
//             onChange={(e) => setPayload(e.target.value)}
//             placeholder="DOCV1.xxxxx.xxxxx"
//             dir="ltr"
//             rows={3}
//             className="w-full px-4 py-3 rounded-lg border border-charcoal-200 focus:border-pineal-500 focus:ring-2 focus:ring-pineal-100 outline-none transition font-mono text-sm resize-none"
//           />

//           <button
//             onClick={handleScan}
//             disabled={scanning || !payload.trim()}
//             className="w-full mt-4 bg-pineal-700 hover:bg-pineal-900 active:bg-pineal-900 text-golden-wheat-50 font-bold py-4 rounded-xl text-lg transition disabled:opacity-60"
//           >
//             {scanning ? "جارٍ التحقق..." : "تحقق من الوثيقة"}
//           </button>

//           <p className="text-charcoal-400 text-xs mt-4 text-center leading-relaxed">
//             للتجربة: افتح أي وثيقة كموظف، وانسخ محتوى الـ QR من هناك
//           </p>
//         </div>
//       ) : (
//         <InspectionResult
//           document={document}
//           onComplete={handleComplete}
//           onReset={resetScan}
//           completing={completing}
//         />
//       )}
//     </div>
//   );
// }
import { useState } from 'react'
import { scanQr, completeInspection } from '../api/inspections'
import InspectionResult from '../components/InspectionResult'
import QrScanner from '../components/QrScanner'

export default function Inspections() {
  const [code, setCode] = useState('')            // النص المشفّر
  const [mode, setMode] = useState('manual')      // 'camera' أو 'manual'
  const [scanning, setScanning] = useState(false)
  const [completing, setCompleting] = useState(false)

  const [inspection, setInspection] = useState(null)
  const [document, setDocument] = useState(null)

  const [forgeryError, setForgeryError] = useState('')
  const [doneMessage, setDoneMessage] = useState('')

  async function handleScan() {
    setForgeryError('')
    setDoneMessage('')

    if (!code.trim()) {
      setForgeryError('الصق الرمز المشفّر أو امسحه بالكاميرا')
      return
    }

    setScanning(true)
    try {
      // نبعت النص المشفّر كامل — الباك بيفكّه ويتحقق
      const data = await scanQr(code.trim())
      setInspection(data.inspection)
      setDocument(data.document)
    } catch (err) {
      if (err.response?.status === 422) {
        setForgeryError(err.response.data?.message || 'الرمز غير صالح — قد يكون التصريح مزوّراً')
      } else {
        setForgeryError('صار خطأ بالاتصال، حاول مرة تانية')
      }
    } finally {
      setScanning(false)
    }
  }

  // لما الكاميرا تمسح رمز
  function handleCameraScan(decodedText) {
    setCode(decodedText)
    setMode('manual')
  }

  async function handleComplete(result) {
    if (!inspection) return
    setCompleting(true)
    try {
      await completeInspection(inspection.id, result)
      setDoneMessage(
        result === 'matched'
          ? 'تم تسجيل الجولة: التصريح مطابق ✓'
          : 'تم تسجيل الجولة: التصريح مخالف ✕'
      )
      resetScan()
    } catch (err) {
      setForgeryError('تعذّر تسجيل النتيجة، حاول مرة تانية')
    } finally {
      setCompleting(false)
    }
  }

  function resetScan() {
    setInspection(null)
    setDocument(null)
    setCode('')
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-pineal-900">مسح تصريح</h1>
        <p className="text-charcoal-500 text-sm mt-1">
          امسح الرمز من الوثيقة أو الصقه: نفكّه ونطابقه مع السجل فوراً
        </p>
      </div>

      {doneMessage && (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg px-4 py-3 mb-4 text-sm font-medium">
          {doneMessage}
        </div>
      )}

      {!document ? (
        <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 p-4 sm:p-6">
          {forgeryError && (
            <div className="bg-red-50 border-2 border-red-300 rounded-lg px-4 py-4 mb-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white text-xl font-bold shrink-0">
                ✕
              </div>
              <div>
                <div className="font-bold text-red-900">تحذير</div>
                <div className="text-red-700 text-sm">{forgeryError}</div>
              </div>
            </div>
          )}

          {/* أزرار التبديل */}
          <div className="flex gap-2 mb-5 bg-golden-wheat-50 p-1 rounded-lg">
            <button
              onClick={() => setMode('camera')}
              className={`flex-1 py-3 rounded-md text-sm font-medium transition ${
                mode === 'camera'
                  ? 'bg-pineal-700 text-golden-wheat-50'
                  : 'text-charcoal-600 hover:bg-golden-wheat-100'
              }`}
            >
              مسح بالكاميرا
            </button>
            <button
              onClick={() => setMode('manual')}
              className={`flex-1 py-3 rounded-md text-sm font-medium transition ${
                mode === 'manual'
                  ? 'bg-pineal-700 text-golden-wheat-50'
                  : 'text-charcoal-600 hover:bg-golden-wheat-100'
              }`}
            >
              إدخال يدوي
            </button>
          </div>

          {/* الكاميرا */}
          {mode === 'camera' && (
            <div className="mb-5">
              <QrScanner
                onScan={handleCameraScan}
                onError={(msg) => {
                  setForgeryError(msg)
                  setMode('manual')
                }}
              />
            </div>
          )}

          {/* الإدخال اليدوي */}
          <label className="block text-sm font-semibold text-charcoal-700 mb-2">
            الرمز المشفّر
          </label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="الصق الرمز المشفّر هنا..."
            dir="ltr"
            rows={4}
            className="w-full px-4 py-3 rounded-lg border border-charcoal-200 focus:border-pineal-500 focus:ring-2 focus:ring-pineal-100 outline-none transition font-mono text-sm resize-none"
          />

          <button
            onClick={handleScan}
            disabled={scanning || !code.trim()}
            className="w-full mt-4 bg-pineal-700 hover:bg-pineal-900 active:bg-pineal-900 text-golden-wheat-50 font-bold py-4 rounded-xl text-lg transition disabled:opacity-60"
          >
            {scanning ? 'جارٍ التحقق...' : 'ابدأ التفتيش'}
          </button>

          <p className="text-charcoal-400 text-xs mt-4 text-center leading-relaxed">
            للتجربة: افتح أي تصريح كموظف وانسخ الرمز من صفحة التفاصيل
          </p>
        </div>
      ) : (
        <InspectionResult
          document={document}
          onComplete={handleComplete}
          onReset={resetScan}
          completing={completing}
        />
      )}
    </div>
  )
}