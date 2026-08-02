import { formatDate } from "../utils/format";

export default function InspectionResult({
  document,
  onComplete,
  onReset,
  completing,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-green-200 overflow-hidden">
      <div className="bg-green-50 border-b border-green-200 px-6 py-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white text-xl font-bold">
          ✓
        </div>
        <div>
          <div className="font-bold text-green-900">التوقيع صحيح</div>
          <div className="text-green-700 text-sm">
            قارن البيانات التالية مع الوثيقة الورقية
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mb-6">
          <Info label="رقم الرخصة" value={document.license_number} ltr />
          <Info label="نوع الرخصة" value={document.license_type} />
          <Info label="اسم السائق" value={document.driver_name} />
          <Info label="الرقم الوطني" value={document.national_id} ltr />
          <Info label="هاتف السائق" value={document.driver_phone} ltr />
          <Info label="رقم المركبة" value={document.vehicle_number} ltr />
          <Info label="مكاتب العمل" value={document.work_location} />
          <Info
            label="انتهاء الرخصة"
            value={formatDate(document.license_duration)}
            ltr
          />
        </div>

        {document.materials && document.materials.length > 0 && (
          <div className="mb-6">
            <div className="text-sm font-semibold text-charcoal-700 mb-2">
              المواد ({document.materials.length})
            </div>
            <div className="bg-golden-wheat-50 rounded-lg p-3 space-y-2">
              {document.materials.map((mat) => (
                <div
                  key={mat.id}
                  className="flex justify-between text-sm border-b border-golden-wheat-200 last:border-0 pb-2 last:pb-0"
                >
                  <span className="text-pineal-900 font-medium">
                    {mat.name}
                  </span>
                  <span className="text-charcoal-700">
                    {mat.quantity} {mat.unit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-golden-wheat-100 pt-5">
          <div className="text-sm font-semibold text-charcoal-700 mb-3">
            بعد مقارنة البيانات، سجّل النتيجة:
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onComplete("matched")}
              disabled={completing}
              className="flex-1 bg-green-500 hover:bg-green-700 active:bg-green-700 text-white font-bold py-4 rounded-xl text-lg transition disabled:opacity-60"
            >
              ✓ مطابقة
            </button>
            <button
              onClick={() => onComplete("forged")}
              disabled={completing}
              className="flex-1 bg-umber-500 hover:bg-umber-700 active:bg-umber-700 text-white font-bold py-4 rounded-xl text-lg transition disabled:opacity-60"
            >
              ✕ غير مطابقة
            </button>
            <button
              onClick={onReset}
              disabled={completing}
              className="sm:px-6 bg-golden-wheat-100 hover:bg-golden-wheat-200 text-charcoal-700 font-medium py-3 rounded-xl transition"
            >
              مسح جديد
            </button>
          </div>
        </div>
      </div>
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
        style={ltr ? { textAlign: "right" } : {}}
      >
        {value || "—"}
      </div>
    </div>
  );
}
