// import { useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { createDocument, getDocument, updateDocument } from "../api/documents";
// import MaterialsEditor from "../components/MaterialsEditor";
// import Spinner from "../components/Spinner";

// const EMPTY_FORM = {
//   property_number: "",
//   license_number: "",
//   license_type: "",
//   license_duration: "",
//   driver_name: "",
//   vehicle_number: "",
//   driver_phone: "",
//   work_location: "",
//   national_id: "",
// };

// export default function DocumentForm() {
//   const { id } = useParams();
//   const isEdit = !!id;
//   const navigate = useNavigate();

//   const [form, setForm] = useState(EMPTY_FORM);
//   const [materials, setMaterials] = useState([]);
//   const [error, setError] = useState("");
//   const [saving, setSaving] = useState(false);
//   const [loading, setLoading] = useState(isEdit);

//   useEffect(() => {
//     if (!isEdit) return;

//     async function load() {
//       try {
//         const data = await getDocument(id);
//         const d = data.document;
//         setForm({
//           property_number: d.property_number || "",
//           license_number: d.license_number || "",
//           license_type: d.license_type || "",
//           license_duration: d.license_duration || "",
//           driver_name: d.driver_name || "",
//           vehicle_number: d.vehicle_number || "",
//           driver_phone: d.driver_phone || "",
//           work_location: d.work_location || "",
//           national_id: d.national_id || "",
//         });
//         setMaterials(d.materials || []);
//       } catch (err) {
//         setError("تعذّر تحميل الوثيقة");
//       } finally {
//         setLoading(false);
//       }
//     }
//     load();
//   }, [id, isEdit]);

//   function updateField(field, value) {
//     setForm((prev) => ({ ...prev, [field]: value }));
//   }

//   async function handleSave() {
//     setError("");

//     if (!form.license_number || !form.license_type || !form.driver_name) {
//       setError("رقم الترخيص ونوعه واسم السائق حقول مطلوبة");
//       return;
//     }

//     const invalidMaterial = materials.some((m) => !m.name || !m.quantity);
//     if (invalidMaterial) {
//       setError("كل مادة لازم يكون إلها اسم وكمية على الأقل");
//       return;
//     }

//     setSaving(true);
//     try {
//       const payload = { ...form, materials };
//       let data;
//       if (isEdit) {
//         data = await updateDocument(id, payload);
//       } else {
//         data = await createDocument(payload);
//       }
//       const docId = isEdit ? id : data.document.id;
//       navigate(`/documents/${docId}`, { replace: true });
//     } catch (err) {
//       if (err.response?.status === 422) {
//         setError(err.response.data?.message || "بيانات غير صالحة");
//       } else {
//         setError("صار خطأ أثناء الحفظ، حاول مرة تانية");
//       }
//     } finally {
//       setSaving(false);
//     }
//   }

//   if (loading) return <Spinner text="جارٍ تحميل الوثيقة..." />;

//   return (
//     <div className="max-w-3xl">
//       <div className="mb-6">
//         <button
//           onClick={() => navigate("/documents")}
//           className="text-charcoal-500 hover:text-pineal-700 text-sm mb-2 transition"
//         >
//           ← رجوع للوثائق
//         </button>
//         <h1 className="text-2xl font-bold text-pineal-900">
//           {isEdit ? "تعديل الوثيقة" : "إنشاء وثيقة جديدة"}
//         </h1>
//       </div>

//       {error && (
//         <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm">
//           {error}
//         </div>
//       )}

//       <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 p-6 space-y-5">
//         <div className="grid grid-cols-2 gap-4">
//           <Field
//             label="رقم الترخيص"
//             value={form.license_number}
//             onChange={(v) => updateField("license_number", v)}
//             dir="ltr"
//           />
//           <Field
//             label="نوع الترخيص"
//             value={form.license_type}
//             onChange={(v) => updateField("license_type", v)}
//             placeholder="نقل، إنشاء..."
//           />
//           <Field
//             label="رقم الملكية"
//             value={form.property_number}
//             onChange={(v) => updateField("property_number", v)}
//             dir="ltr"
//           />
//           <Field
//             label="مدة الترخيص"
//             type="date"
//             value={form.license_duration}
//             onChange={(v) => updateField("license_duration", v)}
//             dir="ltr"
//           />
//           <Field
//             label="الرقم الوطني"
//             // type="number"
//             value={form.national_id}
//             onChange={(v) => updateField("national_id", v)}
//             dir="ltr"
//           />
//         </div>

//         <div className="border-t border-golden-wheat-100 pt-5">
//           <div className="grid grid-cols-2 gap-4">
//             <Field
//               label="اسم السائق"
//               value={form.driver_name}
//               onChange={(v) => updateField("driver_name", v)}
//             />
//             <Field
//               label="رقم الهاتف"
//               value={form.driver_phone}
//               onChange={(v) => updateField("driver_phone", v)}
//               dir="ltr"
//               placeholder="09xxxxxxxx"
//               type="number"
//             />
//             <Field
//               label="رقم المركبة"
//               value={form.vehicle_number}
//               onChange={(v) => updateField("vehicle_number", v)}
//               dir="ltr"
//             />
//             <Field
//               label="موقع العمل"
//               value={form.work_location}
//               onChange={(v) => updateField("work_location", v)}
//             />
//           </div>
//         </div>

//         <div className="border-t border-golden-wheat-100 pt-5">
//           <MaterialsEditor materials={materials} onChange={setMaterials} />
//         </div>

//         <div className="flex gap-3 pt-2">
//           <button
//             onClick={handleSave}
//             disabled={saving}
//             className="bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 font-semibold px-8 py-3 rounded-lg transition disabled:opacity-60"
//           >
//             {saving
//               ? "جارٍ الحفظ..."
//               : isEdit
//                 ? "حفظ التعديلات"
//                 : "حفظ وتوليد الرمز"}
//           </button>
//           <button
//             onClick={() => navigate("/documents")}
//             disabled={saving}
//             className="px-6 bg-golden-wheat-100 hover:bg-golden-wheat-200 text-charcoal-700 font-medium py-3 rounded-lg transition"
//           >
//             إلغاء
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Field({
//   label,
//   value,
//   onChange,
//   type = "text",
//   dir = "rtl",
//   placeholder = "",
// }) {
//   return (
//     <div>
//       <label className="block text-sm font-medium text-charcoal-700 mb-2">
//         {label}
//       </label>
//       <input
//         type={type}
//         value={value}
//         dir={dir}
//         placeholder={placeholder}
//         onChange={(e) => onChange(e.target.value)}
//         className="w-full px-4 py-3 rounded-lg border border-charcoal-200 focus:border-pineal-500 focus:ring-2 focus:ring-pineal-100 outline-none transition"
//       />
//     </div>
//   );
// }
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createDocument, getDocument, updateDocument } from '../api/documents'
import MaterialsEditor from '../components/MaterialsEditor'
import Spinner from '../components/Spinner'

const EMPTY_FORM = {
  property_number: '',
  license_number: '',
  license_type: '',
  license_date: '',
  license_duration: '',
  driver_name: '',
  national_id: '',
  driver_phone: '',
  vehicle_number: '',
  work_location: '',
}

export default function DocumentForm() {
  const { id } = useParams()
  const isEdit = !!id
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY_FORM)
  const [materials, setMaterials] = useState([])
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(isEdit)

  useEffect(() => {
    if (!isEdit) return

    async function load() {
      try {
        const data = await getDocument(id)
        const d = data.document
        setForm({
          property_number: d.property_number || '',
          license_number: d.license_number || '',
          license_type: d.license_type || '',
          license_date: d.license_date || '',
          license_duration: d.license_duration || '',
          driver_name: d.driver_name || '',
          national_id: d.national_id || '',
          driver_phone: d.driver_phone || '',
          vehicle_number: d.vehicle_number || '',
          work_location: d.work_location || '',
        })
        setMaterials(d.materials || [])
      } catch (err) {
        setError('تعذّر تحميل التصريح')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id, isEdit])

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSave() {
    setError('')

    // الحقول المطلوبة
    if (!form.license_number || !form.license_type || !form.driver_name) {
      setError('رقم الرخصة ونوعها واسم السائق حقول مطلوبة')
      return
    }

    // الرقم الوطني — 11 رقم بالضبط (إذا انكتب)
    if (form.national_id && !/^\d{11}$/.test(form.national_id)) {
      setError('الرقم الوطني يجب أن يكون 11 رقماً')
      return
    }

    // كل مادة لازم اسم وكمية
    const invalidMaterial = materials.some((m) => !m.name || !m.quantity)
    if (invalidMaterial) {
      setError('كل مادة لازم يكون إلها اسم وكمية على الأقل')
      return
    }

    setSaving(true)
    try {
      const payload = { ...form, materials }
      let data
      if (isEdit) {
        data = await updateDocument(id, payload)
      } else {
        data = await createDocument(payload)
      }
      const docId = isEdit ? id : data.document.id
      navigate(`/documents/${docId}`, { replace: true })
    } catch (err) {
      if (err.response?.status === 422) {
        setError(err.response.data?.message || 'بيانات غير صالحة')
      } else {
        setError('صار خطأ أثناء الحفظ، حاول مرة تانية')
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Spinner text="جارٍ تحميل التصريح..." />

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <button
          onClick={() => navigate('/documents')}
          className="text-charcoal-500 hover:text-pineal-700 text-sm mb-2 transition"
        >
          ← رجوع للتصاريح
        </button>
        <h1 className="text-2xl font-bold text-pineal-900">
          {isEdit ? 'تعديل التصريح' : 'إصدار تصريح جديد'}
        </h1>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 p-6 space-y-5">
        {/* بيانات الرخصة */}
        <div>
          <h2 className="text-sm font-bold text-pineal-900 mb-3">بيانات الرخصة</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field
              label="رقم الملكية"
              value={form.property_number}
              onChange={(v) => updateField('property_number', v)}
              dir="ltr"
            />
            <Field
              label="رقم الرخصة"
              value={form.license_number}
              onChange={(v) => updateField('license_number', v)}
              dir="ltr"
            />
            <Field
              label="نوع الرخصة"
              value={form.license_type}
              onChange={(v) => updateField('license_type', v)}
              placeholder="نقل مواد، بناء..."
            />
            <Field
              label="مكاتب العمل"
              value={form.work_location}
              onChange={(v) => updateField('work_location', v)}
            />
            <Field
              label="تاريخ الرخصة"
              type="date"
              value={form.license_date}
              onChange={(v) => updateField('license_date', v)}
              dir="ltr"
            />
            <Field
              label="انتهاء الرخصة"
              type="date"
              value={form.license_duration}
              onChange={(v) => updateField('license_duration', v)}
              dir="ltr"
            />
          </div>
        </div>

        {/* السائق والمركبة */}
        <div className="border-t border-golden-wheat-100 pt-5">
          <h2 className="text-sm font-bold text-pineal-900 mb-3">السائق والمركبة</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field
              label="اسم السائق"
              value={form.driver_name}
              onChange={(v) => updateField('driver_name', v)}
            />
            <div>
              <Field
                label="الرقم الوطني"
                value={form.national_id}
                onChange={(v) => updateField('national_id', v)}
                dir="ltr"
                placeholder="11 رقم"
              />
              {form.national_id && form.national_id.length !== 11 && (
                <p className="text-amber-700 text-xs mt-1">
                  {form.national_id.length} / 11 رقم
                </p>
              )}
            </div>
            <Field
              label="هاتف السائق"
              value={form.driver_phone}
              onChange={(v) => updateField('driver_phone', v)}
              dir="ltr"
              placeholder="09xxxxxxxx"
            />
            <Field
              label="رقم المركبة"
              value={form.vehicle_number}
              onChange={(v) => updateField('vehicle_number', v)}
            />
          </div>
        </div>

        {/* المواد المنقولة */}
        <div className="border-t border-golden-wheat-100 pt-5">
          <MaterialsEditor materials={materials} onChange={setMaterials} />
        </div>

        {/* الأزرار */}
        <div className="flex gap-3 pt-2">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 font-semibold px-8 py-3 rounded-lg transition disabled:opacity-60"
          >
            {saving
              ? 'جارٍ الحفظ...'
              : isEdit
                ? 'حفظ التعديلات'
                : 'إصدار التصريح'}
          </button>
          <button
            onClick={() => navigate('/documents')}
            disabled={saving}
            className="px-6 bg-golden-wheat-100 hover:bg-golden-wheat-200 text-charcoal-700 font-medium py-3 rounded-lg transition"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, type = 'text', dir = 'rtl', placeholder = '' }) {
  return (
    <div>
      <label className="block text-sm font-medium text-charcoal-700 mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        dir={dir}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-lg border border-charcoal-200 focus:border-pineal-500 focus:ring-2 focus:ring-pineal-100 outline-none transition"
      />
    </div>
  )
}