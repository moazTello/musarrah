import { useState, useEffect } from "react";

const EMPTY_FORM = {
  first_name: "",
  middle_name: "",
  last_name: "",
  phone: "",
  password: "",
  role: "employee",
};

export default function UserFormModal({ isOpen, onClose, onSubmit, editUser }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const isEdit = !!editUser;

  useEffect(() => {
    if (editUser) {
      setForm({
        first_name: editUser.first_name || "",
        middle_name: editUser.middle_name || "",
        last_name: editUser.last_name || "",
        phone: editUser.phone || "",
        password: "",
        role: editUser.role || "employee",
        user_name: editUser.user_name || "",
        // national_id:""
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError("");
  }, [editUser, isOpen]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSave() {
    setError("");

    if (!form.first_name || !form.last_name || !form.phone) {
      setError("الاسم الأول والأخير ورقم الهاتف مطلوبين");
      return;
    }
    if (!isEdit && !form.password) {
      setError("كلمة المرور مطلوبة عند الإنشاء");
      return;
    }

    setSaving(true);
    try {
      const payload = { ...form };
      if (isEdit && !payload.password) {
        delete payload.password;
      }

      await onSubmit(payload);
      onClose();
    } catch (err) {
      if (err.response?.status === 422) {
        setError(err.response.data?.message || "بيانات غير صالحة");
      } else {
        setError("صار خطأ، حاول مرة تانية");
      }
    } finally {
      setSaving(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-charcoal-900/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-pineal-900 mb-5">
          {isEdit ? "تعديل مستخدم" : "إضافة مستخدم"}
        </h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-2 mb-4 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Field
              label="الاسم الأول"
              value={form.first_name}
              onChange={(v) => updateField("first_name", v)}
            />
            <Field
              label="الاسم الأخير"
              value={form.last_name}
              onChange={(v) => updateField("last_name", v)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field
              label="الاسم الأوسط (اختياري)"
              value={form.middle_name}
              onChange={(v) => updateField("middle_name", v)}
            />
            <Field
              label="رقم الهاتف"
              value={form.phone}
              onChange={(v) => updateField("phone", v)}
              dir="ltr"
              placeholder="09xxxxxxxx"
              type="number"
            />
          </div>

          <Field
            label="اسم المستخدم ( يطلب عند تسجيل الدخول )"
            value={form.user_name}
            onChange={(v) => updateField("user_name", v)}
          />

          {/* <Field
            label="الرقم الوطني"
            value={form.national_id}
            onChange={(v) => updateField("national_id", v)}
            dir="ltr"
            placeholder="01040102375"
            type="number"
          /> */}
          <Field
            label={
              isEdit ? "كلمة مرور جديدة (اتركها فارغة للإبقاء)" : "كلمة المرور"
            }
            type="password"
            value={form.password}
            onChange={(v) => updateField("password", v)}
          />

          <div>
            <label className="block text-sm font-medium text-charcoal-700 mb-2">
              الدور
            </label>
            <select
              value={form.role}
              onChange={(e) => updateField("role", e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-charcoal-200 focus:border-pineal-500 focus:ring-2 focus:ring-pineal-100 outline-none transition bg-white"
            >
              <option value="employee">موظف</option>
              <option value="officer">مدقق او مفتش او ماسح نقو شي اسم</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 font-semibold py-3 rounded-lg transition disabled:opacity-60"
          >
            {saving ? "جارٍ الحفظ..." : "حفظ"}
          </button>
          <button
            onClick={onClose}
            disabled={saving}
            className="px-6 bg-golden-wheat-100 hover:bg-golden-wheat-200 text-charcoal-700 font-medium py-3 rounded-lg transition"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  dir = "rtl",
  placeholder = "",
}) {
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
  );
}
