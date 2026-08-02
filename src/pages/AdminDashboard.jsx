import { useState, useEffect } from "react";
import { listUsers, createUser, updateUser, deleteUser } from "../api/users";
// import { ROLE_LABELS } from '../utils/navigation'
import Spinner from "../components/Spinner";
import UserFormModal from "../components/UserFormModal";
import ConfirmModal from "../components/ConfirmModal";
import { ROLE_LABELS } from "../utils/roles";
import SearchBar from "../components/SearchBar";
export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");
  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setLoading(true);
    setError("");
    try {
      const data = await listUsers();
      setUsers(data.users || []);
    } catch (err) {
      setError("تعذّر تحميل المستخدمين");
    } finally {
      setLoading(false);
    }
  }

  function openAdd() {
    setEditUser(null);
    setFormOpen(true);
  }

  function openEdit(user) {
    setEditUser(user);
    setFormOpen(true);
  }

  async function handleSubmit(payload) {
    if (editUser) {
      await updateUser(editUser.id, payload);
    } else {
      await createUser(payload);
    }
    await loadUsers();
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteUser(deleteTarget.id);
      setDeleteTarget(null);
      await loadUsers();
    } catch (err) {
      setError("تعذّر حذف المستخدم");
    } finally {
      setDeleting(false);
    }
  }
  const filtered = users.filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const name = (
      u.full_name || `${u.first_name} ${u.last_name}`
    ).toLowerCase();
    return (
      name.includes(q) ||
      (u.phone || "").includes(q) ||
      (u.username || "").toLowerCase().includes(q)
    );
  });
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-pineal-900">
            إدارة المستخدمين
          </h1>
          <p className="text-charcoal-500 text-sm mt-1">
            إضافة وتعديل الموظفين والمفتشين
          </p>
        </div>
        <button
          onClick={openAdd}
          className="bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 font-semibold px-5 py-3 rounded-lg transition"
        >
          + إضافة مستخدم
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm">
          {error}
        </div>
      )}
      {!loading && users.length > 0 && (
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="ابحث بالاسم أو اسم المستخدم..."
        />
      )}

      {/* الجدول */}
      <div className="bg-white rounded-2xl shadow-sm border border-golden-wheat-200 overflow-hidden">
        {loading ? (
          <Spinner text="جارٍ تحميل المستخدمين..." />
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-charcoal-400">
            {search ? "لا نتائج مطابقة للبحث" : "لا يوجد مستخدمون بعد"}
          </div>
        ) : (
          <table className="w-full text-right">
            <thead className="bg-golden-wheat-50 border-b border-golden-wheat-200">
              <tr className="text-charcoal-700 text-sm">
                <th className="px-6 py-4 font-semibold">الاسم</th>
                <th className="px-6 py-4 font-semibold">رقم الهاتف</th>
                <th className="px-6 py-4 font-semibold">الدور</th>
                <th className="px-6 py-4 font-semibold">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-golden-wheat-100 last:border-0 hover:bg-golden-wheat-50 transition"
                >
                  <td className="px-6 py-4 text-pineal-900 font-medium">
                    {user.full_name || `${user.first_name} ${user.last_name}`}
                  </td>
                  <td className="px-6 py-4 text-charcoal-700" dir="ltr">
                    {user.phone}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block bg-pineal-100 text-pineal-700 text-xs font-medium px-3 py-1 rounded-full">
                      {ROLE_LABELS[user.role] || user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEdit(user)}
                        className="text-pineal-700 hover:bg-pineal-50 px-3 py-1 rounded-lg text-sm font-medium transition"
                      >
                        تعديل
                      </button>
                      <button
                        onClick={() => setDeleteTarget(user)}
                        className="text-umber-500 hover:bg-umber-50 px-3 py-1 rounded-lg text-sm font-medium transition"
                      >
                        حذف
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <UserFormModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        editUser={editUser}
      />

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="حذف مستخدم"
        message={`هل تريد حذف "${deleteTarget?.full_name || ""}"؟ لا يمكن التراجع.`}
      />
    </div>
  );
}
