import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";
import { mockLogin, mockLogout } from "../api/mock/mockAuth";
const AuthContext = createContext(null);
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("mussarah_user");
    const storedToken = localStorage.getItem("mussarah_token");

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // async function login(phone, password) {
  //   const res = await api.post('/login', { phone, password })
  //   const { token, user } = res.data

  //   localStorage.setItem('mussarah_token', token)
  //   localStorage.setItem('mussarah_user', JSON.stringify(user))
  //   setUser(user)

  //   return user
  // }
  async function login(username, password) {
    const res = USE_MOCK
      ? await mockLogin(username, password)
      : (await api.post("/login", { username, password })).data;

    const { token, user } = res;

    localStorage.setItem("mussarah_token", token);
    localStorage.setItem("mussarah_user", JSON.stringify(user));
    setUser(user);

    return user;
  }
  // async function logout() {
  //   try {
  //     await api.post("/logout");
  //   } catch (e) {
  //   }
  //   localStorage.removeItem("mussarah_token");
  //   localStorage.removeItem("mussarah_user");
  //   setUser(null);
  // }

  async function logout() {
    try {
      if (USE_MOCK) {
        await mockLogout();
      } else {
        await api.post("/logout");
      }
    } catch (e) {}
    localStorage.removeItem("mussarah_token");
    localStorage.removeItem("mussarah_user");
    setUser(null);
  }

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
    role: user?.role || null,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth لازم يُستخدم داخل AuthProvider");
  }
  return ctx;
}
