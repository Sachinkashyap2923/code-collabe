import { createContext, useContext, useState } from "react";
import { currentUser } from "../data/mockData";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800));
    setUser({ ...currentUser, email });
    setLoading(false);
    return true;
  };

  const signup = async (formData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setUser({ ...currentUser, ...formData, id: 1, avatar: formData.name?.slice(0, 2).toUpperCase() });
    setLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (data) => {
    setUser((prev) => ({ ...prev, ...data }));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
