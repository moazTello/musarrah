// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { getHomeRoute } from "../utils/roles";

// export default function Login() {
// const [username, setUsername] = useState('')
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const { login } = useAuth();
//   const navigate = useNavigate();

//   async function handleSubmit() {
//     setError("");

//     if (!username || !password) {
//       setError("رجاءً أدخل رقم الهاتف وكلمة المرور");
//       return;
//     }

//     setLoading(true);
//     try {
//       const user = await login(username, password);
//       navigate(getHomeRoute(user.role), { replace: true });
//     } catch (err) {
//       if (err.response?.status === 422) {
//         setError("رقم الهاتف أو كلمة المرور غير صحيحة");
//       } else {
//         setError("صار خطأ بالاتصال بالسيرفر، حاول مرة تانية");
//       }
//     } finally {
//       setLoading(false);
//     }
//   }

//   function handleKeyDown(e) {
//     if (e.key === "Enter") handleSubmit();
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-golden-wheat-100 px-4">
//       <div className="w-full max-w-md">
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-pineal-700 mb-2">مُصرَّح</h1>
//           <p className="text-charcoal-500">نظام توثيق الوثائق الحكومية</p>
//         </div>
//         <div className="bg-white rounded-2xl shadow-xl p-8 border border-golden-wheat-200">
//           <h2 className="text-xl font-semibold text-pineal-900 mb-6 text-center">
//             تسجيل الدخول
//           </h2>
//           {error && (
//             <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm text-center">
//               {error}
//             </div>
//           )}
//           <div className="mb-4">
//             <label className="block text-sm font-medium text-charcoal-700 mb-2">
//               اسم المستخدم
//             </label>
//             <input
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               onKeyDown={handleKeyDown}
//               placeholder="اسم المستخدم"
//               className="w-full px-4 py-3 rounded-lg border border-charcoal-200 focus:border-pineal-500 focus:ring-2 focus:ring-pineal-100 outline-none transition"
//             />
//           </div>
//           <div className="mb-6">
//             <label className="block text-sm font-medium text-charcoal-700 mb-2">
//               كلمة المرور
//             </label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               onKeyDown={handleKeyDown}
//               placeholder="••••••••"
//               className="w-full px-4 py-3 rounded-lg border border-charcoal-200 focus:border-pineal-500 focus:ring-2 focus:ring-pineal-100 outline-none transition"
//             />
//           </div>
//           <button
//             onClick={handleSubmit}
//             disabled={loading}
//             className="w-full bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 font-semibold py-3 rounded-lg transition disabled:opacity-60 disabled:cursor-not-allowed"
//           >
//             {loading ? "جارٍ الدخول..." : "دخول"}
//           </button>
//         </div>
//         <p className="text-center text-charcoal-300 text-sm mt-6">
//           © 2026 محافظة دمشق
//         </p>
//       </div>
//     </div>
//   );
// }
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getHomeRoute } from '../utils/roles'
import { ASSETS } from '../utils/assets'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit() {
    setError('')
    if (!username || !password) {
      setError('رجاءً أدخل اسم المستخدم وكلمة المرور')
      return
    }

    setLoading(true)
    try {
      const user = await login(username, password)
      navigate(getHomeRoute(user.role), { replace: true })
    } catch (err) {
      if (err.response?.status === 422) {
        setError('اسم المستخدم أو كلمة المرور غير صحيحة')
      } else {
        setError('صار خطأ بالاتصال بالسيرفر، حاول مرة تانية')
      }
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="min-h-screen flex">
      {/* العمود اليسار — الفورم */}
      <div className="flex-1 flex items-center justify-center bg-golden-wheat-100 px-6 py-12">
        <div className="w-full max-w-sm">
          <h1 className="text-4xl font-bold text-pineal-700 mb-2">تسجيل الدخول</h1>
          <p className="text-charcoal-500 mb-8">أدخل بيانات حسابك الرسمي.</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm">
              {error}
            </div>
          )}

          {/* اسم المستخدم */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-charcoal-700 mb-2">
              اسم المستخدم
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="اسم المستخدم"
              className="w-full px-4 py-3 rounded-lg border border-charcoal-200 focus:border-pineal-500 focus:ring-2 focus:ring-pineal-100 outline-none transition bg-white"
            />
          </div>

          {/* كلمة المرور */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-charcoal-700 mb-2">
              كلمة المرور
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="كلمة المرور"
              className="w-full px-4 py-3 rounded-lg border border-charcoal-200 focus:border-pineal-500 focus:ring-2 focus:ring-pineal-100 outline-none transition bg-white"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 font-semibold py-3 rounded-lg transition disabled:opacity-60"
          >
            {loading ? 'جارٍ الدخول...' : 'تسجيل الدخول'}
          </button>

          <p className="text-charcoal-400 text-xs mt-6 leading-relaxed">
            الدخول مقصور على موظفي المحافظة المخوّلين. أي محاولة وصول تُسجّل.
          </p>
        </div>
      </div>

      {/* العمود اليمين — العلامة (يختفي على الموبايل) */}
      <div className="hidden lg:flex flex-1 bg-pineal-900 text-golden-wheat-50 relative overflow-hidden items-center">
        {/* النقشة */}
        <div
          className="absolute inset-0 opacity-10 bg-repeat"
          style={{ backgroundImage: `url(${ASSETS.pattern})`, backgroundSize: '340px' }}
        />

        <div className="relative px-16 max-w-xl">
          {/* اللوغو والاسم */}
          <div className="flex items-center gap-3 mb-8">
            <img src={ASSETS.logo} alt="" className="w-12 h-12 object-contain" />
            <div>
              <div className="text-2xl font-bold">مُصرَّح</div>
              <div className="text-golden-wheat-300 text-xs">محافظة دمشق</div>
            </div>
          </div>

          <h2 className="text-4xl font-bold mb-4 leading-tight">
            منظومة التصاريح والتفتيش
          </h2>
          <p className="text-golden-wheat-200 leading-relaxed mb-8">
            إصدار تصاريح نقل المواد وتوثيق جولات التفتيش الميداني، والتحقّق
            من صحة الوثائق عبر رمز مشفّر لا يقبل التزوير.
          </p>

          {/* نقاط المميزات */}
          <ul className="space-y-3">
            {[
              'كل تصريح يحمل رمزاً مشفّراً',
              'جولات التفتيش موثّقة باسم المفتّش ووقتها',
              'صلاحيات مفصولة: إصدار، تفتيش، إدارة',
            ].map((point) => (
              <li key={point} className="flex items-center gap-3 text-golden-wheat-100">
                <span className="text-golden-wheat-400">◆</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}