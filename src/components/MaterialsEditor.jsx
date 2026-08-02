const EMPTY_MATERIAL = { name: "", quantity: "", unit: "", type: "" };

export default function MaterialsEditor({ materials, onChange }) {
  function addRow() {
    onChange([...materials, { ...EMPTY_MATERIAL }]);
  }

  function updateRow(index, field, value) {
    const updated = materials.map((m, i) =>
      i === index ? { ...m, [field]: value } : m,
    );
    onChange(updated);
  }

  function removeRow(index) {
    onChange(materials.filter((_, i) => i !== index));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm font-semibold text-charcoal-700">
          المواد
        </label>
        <button
          type="button"
          onClick={addRow}
          className="text-pineal-700 hover:bg-pineal-50 text-sm font-medium px-3 py-1 rounded-lg transition"
        >
          + إضافة مادة
        </button>
      </div>

      {materials.length === 0 ? (
        <div className="text-center py-6 text-charcoal-400 text-sm bg-golden-wheat-50 rounded-lg border border-dashed border-golden-wheat-300">
          لا توجد مواد — اضغط "إضافة مادة"
        </div>
      ) : (
        <div className="space-y-2">
          {materials.map((mat, index) => (
            <div
              key={index}
              className="grid grid-cols-12 gap-2 items-center bg-golden-wheat-50 p-2 rounded-lg"
            >
              <input
                placeholder="الاسم"
                value={mat.name}
                onChange={(e) => updateRow(index, "name", e.target.value)}
                className="col-span-4 px-3 py-2 rounded-md border border-charcoal-200 focus:border-pineal-500 outline-none text-sm bg-white"
              />
              <input
                placeholder="الكمية"
                value={mat.quantity}
                onChange={(e) => updateRow(index, "quantity", e.target.value)}
                className="col-span-2 px-3 py-2 rounded-md border border-charcoal-200 focus:border-pineal-500 outline-none text-sm bg-white"
              />
              <input
                placeholder="الوحدة"
                value={mat.unit}
                onChange={(e) => updateRow(index, "unit", e.target.value)}
                className="col-span-2 px-3 py-2 rounded-md border border-charcoal-200 focus:border-pineal-500 outline-none text-sm bg-white"
              />
              <input
                placeholder="النوع"
                value={mat.type}
                onChange={(e) => updateRow(index, "type", e.target.value)}
                className="col-span-3 px-3 py-2 rounded-md border border-charcoal-200 focus:border-pineal-500 outline-none text-sm bg-white"
              />
              <button
                type="button"
                onClick={() => removeRow(index)}
                className="col-span-1 text-umber-500 hover:bg-umber-50 rounded-md py-2 transition text-lg"
                title="حذف"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
