import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(
    () => JSON.parse(localStorage.getItem("admin")) || null
  );

  const login = (userData) => {
    setAdmin(userData);
    localStorage.setItem("admin", JSON.stringify(userData));
  };

  const logout = () => {
    setAdmin(null);
    localStorage.removeItem("admin");
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export  function useAuth() {
  return useContext(AuthContext);
}