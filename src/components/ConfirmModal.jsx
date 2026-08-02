export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  loading,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-charcoal-900/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold text-pineal-900 mb-2">
          {title || "تأكيد"}
        </h2>
        <p className="text-charcoal-500 mb-6">{message || "هل أنت متأكد؟"}</p>

        <div className="flex gap-3">
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 bg-umber-500 hover:bg-umber-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "جارٍ الحذف..." : "حذف"}
          </button>
          <button
            onClick={onClose}
            disabled={loading}
            className="px-6 bg-golden-wheat-100 hover:bg-golden-wheat-200 text-charcoal-700 font-medium py-3 rounded-lg transition"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}
